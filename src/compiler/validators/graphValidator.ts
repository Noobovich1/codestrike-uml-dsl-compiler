import type {
  CompilerDiagnostic,
  DiagramIR,
  ValidatorFn,
  LogicFact,
  SymbolEntry,
} from '../core/ast';
import { query } from '../logic/logicEngine';
import { any, all, pipe, filter } from '../fp/combinators';

const SEMANTIC_ERROR = 'error';
const SEMANTIC_WARNING = 'warning';

export const graphValidator: ValidatorFn = (input): readonly CompilerDiagnostic[] => {
  const { diagramIR, symbolTable, logicFacts } = input;
  const { diagramType, edges, nodes } = diagramIR;

  const declaredNames = new Set(
    symbolTable.map((s) => s.name),
  );

  const diagnostics: CompilerDiagnostic[] = [];

  // --- Post-pass undeclared endpoints (supports forward references) ---
  for (const edge of edges) {
    for (const endpoint of [edge.from, edge.to]) {
      if (!declaredNames.has(endpoint)) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: SEMANTIC_ERROR,
          line: edge.sourceLine,
          column: edge.sourceColumn,
          message: `Undeclared endpoint '${endpoint}' in transition from '${edge.from}' to '${edge.to}'.`,
        });
      }
    }
  }

  // --- Rule 4: Branch condition check (flowchart) ---
  if (diagramType === 'flowchart') {
    const branchConds = logicFacts.filter((f) => f.predicate === 'branchCond');
    for (const bc of branchConds) {
      const cond = bc.args[0];
      const condLine = bc.line ?? 0;
      const condCol = bc.column ?? 0;
      const condNode = nodes.find((n) => n.id === cond);
      if (!condNode || condNode.kind !== 'decide') {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: SEMANTIC_ERROR,
          line: condLine,
          column: condCol,
          message: `Branch condition '${cond}' is not declared as a 'decide' node.`,
        });
      }
    }
  }

  // --- Rule 5: Reachability & isolation (cycle-safe LP) ---
  if (diagramType === 'statechart' || diagramType === 'state') {
    const initialStates = logicFacts.filter((f) => f.predicate === 'initial');
    if (initialStates.length > 0) {
      const edgesForPath = logicFacts.filter((f) => f.predicate === 'edge');
      const edgesSet = new Set(
        edgesForPath.map((f) => `${f.args[0]}->${f.args[1]}`),
      );

      const reachable = new Set<string>();
      for (const init of initialStates) {
        reachable.add(init.args[0]);
      }

      let changed = true;
      while (changed) {
        changed = false;
        for (const edge of edgesForPath) {
          const [from, to] = edge.args;
          if (reachable.has(from) && !reachable.has(to)) {
            reachable.add(to);
            changed = true;
          }
        }
      }

      const stateNodes = nodes.filter((n) => n.kind === 'state' || n.kind === 'initial-state' || n.kind === 'final');
      for (const node of stateNodes) {
        if (!reachable.has(node.id)) {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: SEMANTIC_WARNING,
            line: node.sourceLine,
            column: node.sourceColumn,
            message: `State '${node.id}' is unreachable from an initial state.`,
          });
        }
      }
    } else {
      // Fall back to connected() if no initial state declared
      const allNodes = new Set(nodes.map((n) => n.id));
      const connected = new Set<string>();
      for (const edge of edges) {
        connected.add(edge.from);
        connected.add(edge.to);
      }
      for (const id of allNodes) {
        if (!connected.has(id)) {
          const node = nodes.find((n) => n.id === id)!;
          diagnostics.push({
            type: 'SEMANTIC',
            severity: SEMANTIC_WARNING,
            line: node.sourceLine,
            column: node.sourceColumn,
            message: `State '${id}' is isolated (no incoming or outgoing edges).`,
          });
        }
      }
    }
  }

  if (diagramType === 'flowchart') {
    const groupIds = new Set(diagramIR.groups.map((g) => g.id));
    const leafNodes = nodes.filter((n) => {
      if (n.kind === 'group' || groupIds.has(n.id)) return false;
      return true;
    });
    for (const node of leafNodes) {
      const hasEdge = edges.some((e) => e.from === node.id || e.to === node.id);
      if (!hasEdge) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: SEMANTIC_WARNING,
          line: node.sourceLine,
          column: node.sourceColumn,
          message: `Flowchart node '${node.id}' is isolated (no incoming or outgoing edges).`,
        });
      }
    }
  }

  return diagnostics;
};
