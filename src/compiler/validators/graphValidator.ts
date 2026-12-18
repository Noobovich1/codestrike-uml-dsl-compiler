import type {
  CompilerDiagnostic,
  IRGroup,
  IRNode,
  LogicFact,
  SymbolEntry,
  ValidatorFn,
} from '../core/ast';
import { all, any, filter, map, pipe } from '../fp/combinators';
import {
  atom,
  createKnowledgeBase,
  query,
  rule,
  type HornRule,
  type KnowledgeBase,
} from '../logic/logicEngine';

const SEMANTIC_ERROR = 'error' as const;
const SEMANTIC_WARNING = 'warning' as const;

/**
 * Right-recursive, cycle-safe Horn rules for state reachability and graph connectivity.
 */
export const GRAPH_REACHABILITY_RULES: readonly HornRule[] = [
  rule(atom('path', ['?X', '?Y']), [atom('edge', ['?X', '?Y'])]),
  rule(atom('path', ['?X', '?Y']), [
    atom('edge', ['?X', '?Z']),
    atom('path', ['?Z', '?Y']),
  ]),
  rule(atom('reachable', ['?X']), [atom('initial', ['?X'])]),
  rule(atom('reachable', ['?Y']), [
    atom('initial', ['?X']),
    atom('path', ['?X', '?Y']),
  ]),
  rule(atom('reachable', ['?Sub']), [
    atom('reachable', ['?Parent']),
    atom('contains', ['?Parent', '?Sub']),
  ]),
  rule(atom('reachable', ['?Parent']), [
    atom('contains', ['?Parent', '?Sub']),
    atom('reachable', ['?Sub']),
  ]),
  rule(atom('connected', ['?X']), [atom('edge', ['?X', '_'])]),
  rule(atom('connected', ['?X']), [atom('edge', ['_', '?X'])]),
];

/**
 * Cycle-safe tabled closure for `reachable` when `logicEngine.query`
 * is running against the Phase 0 stub, or as a deterministic evaluator
 * over `initial`, `edge`, and `contains` facts.
 */
function computeCycleSafeReachable(kb: KnowledgeBase): ReadonlySet<string> {
  const fromEngine = query(kb, [atom('reachable', ['?X'])]);
  if (fromEngine.length > 0) {
    return new Set(
      fromEngine
        .map((sub) => sub['?X'])
        .filter((x): x is string => typeof x === 'string' && x.length > 0),
    );
  }

  const initialNodes = pipe(
    kb.facts,
    filter((f) => f.predicate === 'initial' && f.args.length >= 1),
    map((f) => f.args[0]),
  );
  const edgeFacts = filter<LogicFact>(
    (f) => f.predicate === 'edge' && f.args.length >= 2,
  )(kb.facts);
  const containsFacts = filter<LogicFact>(
    (f) => f.predicate === 'contains' && f.args.length >= 2 && f.args[0] !== 'global',
  )(kb.facts);

  const visited = new Set<string>();

  const exploreFrom = (start: string): void => {
    const stack: string[] = [start];
    while (stack.length > 0) {
      const current = stack.pop()!;
      if (visited.has(current)) continue;
      visited.add(current);

      for (const e of edgeFacts) {
        if (e.args[0] === current && !visited.has(e.args[1])) {
          stack.push(e.args[1]);
        }
      }
      for (const c of containsFacts) {
        // Parent -> Sub containment propagation
        if (c.args[0] === current && !visited.has(c.args[1])) {
          stack.push(c.args[1]);
        }
        // Sub -> Parent containment propagation
        if (c.args[1] === current && !visited.has(c.args[0])) {
          stack.push(c.args[0]);
        }
      }
    }
  };

  for (const init of initialNodes) {
    exploreFrom(init);
  }

  return visited;
}

function computeCycleSafeConnected(kb: KnowledgeBase): ReadonlySet<string> {
  const fromEngine = query(kb, [atom('connected', ['?X'])]);
  if (fromEngine.length > 0) {
    return new Set(
      fromEngine
        .map((sub) => sub['?X'])
        .filter((x): x is string => typeof x === 'string' && x.length > 0),
    );
  }

  const connected = new Set<string>();
  const edgeFacts = filter<LogicFact>(
    (f) => f.predicate === 'edge' && f.args.length >= 2,
  )(kb.facts);
  const containsFacts = filter<LogicFact>(
    (f) => f.predicate === 'contains' && f.args.length >= 2 && f.args[0] !== 'global',
  )(kb.facts);

  for (const e of edgeFacts) {
    connected.add(e.args[0]);
    connected.add(e.args[1]);
  }

  // Propagate parent connectivity down to contained sub-nodes (e.g. history inside composite)
  let changed = true;
  while (changed) {
    changed = false;
    for (const c of containsFacts) {
      if (connected.has(c.args[0]) && !connected.has(c.args[1])) {
        connected.add(c.args[1]);
        changed = true;
      }
    }
  }

  return connected;
}

function validateUndeclaredEndpoints(
  edges: readonly {
    readonly from: string;
    readonly to: string;
    readonly kind: string;
    readonly sourceLine: number;
    readonly sourceColumn: number;
  }[],
  declaredNames: ReadonlySet<string>,
): readonly CompilerDiagnostic[] {
  const diagnostics: CompilerDiagnostic[] = [];
  for (const edge of edges) {
    const endpointsToCheck = edge.kind === 'note-link' ? [edge.to] : [edge.from, edge.to];
    for (const endpoint of endpointsToCheck) {
      if (!declaredNames.has(endpoint)) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: SEMANTIC_ERROR,
          line: edge.sourceLine,
          column: edge.sourceColumn,
          message: `Undeclared endpoint '${endpoint}' in ${edge.kind === 'note-link' ? 'note target' : `transition from '${edge.from}' to '${edge.to}'`}.`,
        });
      }
    }
  }
  return diagnostics;
}

function validateFlowchartBranchConditions(
  logicFacts: readonly LogicFact[],
  nodes: readonly IRNode[],
): readonly CompilerDiagnostic[] {
  const nodeFacts = filter<LogicFact>(
    (f) => f.predicate === 'node' && f.args.length >= 2,
  )(logicFacts);
  const branchConds = filter<LogicFact>(
    (f) => f.predicate === 'branchCond' && f.args.length >= 1,
  )(logicFacts);

  const isDecideNode = (id: string): boolean => {
    const hasDecideFact = any<LogicFact>(
      (f) => f.args[0] === id && f.args[1] === 'decide',
    )(nodeFacts);
    const hasDecideIR = any<IRNode>(
      (n) => n.id === id && n.kind === 'decide',
    )(nodes);
    return hasDecideFact || hasDecideIR;
  };

  if (all<LogicFact>((bc) => isDecideNode(bc.args[0]))(branchConds)) {
    return [];
  }

  return pipe(
    branchConds,
    filter((bc) => !isDecideNode(bc.args[0])),
    map((bc): CompilerDiagnostic => ({
      type: 'SEMANTIC',
      severity: SEMANTIC_ERROR,
      line: bc.line ?? 1,
      column: bc.column ?? 1,
      message: `Branch condition '${bc.args[0]}' must be a declared 'decide' node.`,
    })),
  );
}

function validateReachabilityAndIsolation(
  diagramType: 'state' | 'flowchart',
  nodes: readonly IRNode[],
  groups: readonly IRGroup[],
  logicFacts: readonly LogicFact[],
): readonly CompilerDiagnostic[] {
  const kb = createKnowledgeBase(logicFacts, GRAPH_REACHABILITY_RULES);

  if (diagramType === 'state') {
    const stateNodes = nodes.filter((node) => node.kind !== 'note');
    const hasInitial = any<LogicFact>((f) => f.predicate === 'initial')(logicFacts);
    if (hasInitial) {
      const reachable = computeCycleSafeReachable(kb);
      return pipe(
        stateNodes,
        filter((node) => !reachable.has(node.id)),
        map((node): CompilerDiagnostic => ({
          type: 'SEMANTIC',
          severity: SEMANTIC_WARNING,
          line: node.sourceLine,
          column: node.sourceColumn,
          message: `State '${node.id}' is unreachable from an initial state.`,
        })),
      );
    }

    const connected = computeCycleSafeConnected(kb);
    return pipe(
      stateNodes,
      filter((node) => !connected.has(node.id)),
      map((node): CompilerDiagnostic => ({
        type: 'SEMANTIC',
        severity: SEMANTIC_WARNING,
        line: node.sourceLine,
        column: node.sourceColumn,
        message: `State '${node.id}' is isolated (no incoming or outgoing edges).`,
      })),
    );
  }

  // Flowchart: check isolation strictly on leaf FlowNodes (never flag group containers)
  const groupIds = new Set(groups.map((g) => g.id));
  const connected = computeCycleSafeConnected(kb);

  return pipe(
    nodes,
    filter((node) => node.kind !== 'group' && !groupIds.has(node.id)),
    filter((node) => !connected.has(node.id)),
    map((node): CompilerDiagnostic => ({
      type: 'SEMANTIC',
      severity: SEMANTIC_WARNING,
      line: node.sourceLine,
      column: node.sourceColumn,
      message: `Flowchart node '${node.id}' is isolated (no incoming or outgoing edges).`,
    })),
  );
}

function validateDuplicateSymbols(
  symbolTable: readonly SymbolEntry[],
): readonly CompilerDiagnostic[] {
  const seen = new Set<string>();
  const diagnostics: CompilerDiagnostic[] = [];
  for (const sym of symbolTable) {
    if (seen.has(sym.name)) {
      diagnostics.push({
        type: 'SEMANTIC',
        severity: SEMANTIC_ERROR,
        line: sym.line,
        column: sym.column,
        message: `Duplicate declaration: '${sym.name}' is already defined.`,
      });
    } else {
      seen.add(sym.name);
    }
  }
  return diagnostics;
}

export const graphValidator: ValidatorFn = (input): readonly CompilerDiagnostic[] => {
  const { diagramIR, symbolTable, logicFacts } = input;
  const { diagramType, edges, nodes, groups } = diagramIR;

  if (diagramType !== 'state' && diagramType !== 'flowchart') {
    return [];
  }

  const declaredNames = new Set(symbolTable.map((s) => s.name));

  const duplicateDiagnostics = validateDuplicateSymbols(symbolTable);
  const endpointDiagnostics = validateUndeclaredEndpoints(edges, declaredNames);
  const branchDiagnostics =
    diagramType === 'flowchart'
      ? validateFlowchartBranchConditions(logicFacts, nodes)
      : [];
  const reachabilityDiagnostics = validateReachabilityAndIsolation(
    diagramType,
    nodes,
    groups,
    logicFacts,
  );

  return [
    ...duplicateDiagnostics,
    ...endpointDiagnostics,
    ...branchDiagnostics,
    ...reachabilityDiagnostics,
  ];
};
