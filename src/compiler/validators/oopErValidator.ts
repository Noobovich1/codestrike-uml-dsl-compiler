import type {
  CompilerDiagnostic,
  LogicFact,
  ValidatorFn,
  ValidatorInput,
} from '../core/ast';
import {
  SymbolTable,
  duplicateSymbolsToDiagnostics,
} from '../core/SymbolTable';
import { uniqueBy } from '../fp/combinators';
import {
  type HornRule,
  atom,
  createKnowledgeBase,
  fact,
  query,
  rule,
} from '../logic/logicEngine';

const INTERFACE_CONTRACT_RULES: readonly HornRule[] = [
  // classAncestor(C, P) :- extends(C, P), typeKind(C, K1), isClassKind(K1), typeKind(P, K2), isClassKind(K2).
  rule(atom('classAncestor', ['?C', '?P']), [
    atom('extends', ['?C', '?P']),
    atom('typeKind', ['?C', '?K1']),
    atom('isClassKind', ['?K1']),
    atom('typeKind', ['?P', '?K2']),
    atom('isClassKind', ['?K2']),
  ]),
  // classAncestor(C, A) :- extends(C, P), typeKind(C, K1), isClassKind(K1), typeKind(P, K2), isClassKind(K2), classAncestor(P, A).
  rule(atom('classAncestor', ['?C', '?A']), [
    atom('extends', ['?C', '?P']),
    atom('typeKind', ['?C', '?K1']),
    atom('isClassKind', ['?K1']),
    atom('typeKind', ['?P', '?K2']),
    atom('isClassKind', ['?K2']),
    atom('classAncestor', ['?P', '?A']),
  ]),
  // ifaceAncestor(I, P) :- extends(I, P), typeKind(I, 'interface'), typeKind(P, 'interface').
  rule(atom('ifaceAncestor', ['?I', '?P']), [
    atom('extends', ['?I', '?P']),
    atom('typeKind', ['?I', 'interface']),
    atom('typeKind', ['?P', 'interface']),
  ]),
  // ifaceAncestor(I, A) :- extends(I, P), typeKind(I, 'interface'), typeKind(P, 'interface'), ifaceAncestor(P, A).
  rule(atom('ifaceAncestor', ['?I', '?A']), [
    atom('extends', ['?I', '?P']),
    atom('typeKind', ['?I', 'interface']),
    atom('typeKind', ['?P', 'interface']),
    atom('ifaceAncestor', ['?P', '?A']),
  ]),
  // directOrSuperIface(C, I) :- implements(C, I), typeKind(I, 'interface').
  rule(atom('directOrSuperIface', ['?C', '?I']), [
    atom('implements', ['?C', '?I']),
    atom('typeKind', ['?I', 'interface']),
  ]),
  // directOrSuperIface(C, I) :- classAncestor(C, P), implements(P, I), typeKind(I, 'interface').
  rule(atom('directOrSuperIface', ['?C', '?I']), [
    atom('classAncestor', ['?C', '?P']),
    atom('implements', ['?P', '?I']),
    atom('typeKind', ['?I', 'interface']),
  ]),
  // requiresInterface(C, I) :- directOrSuperIface(C, I).
  rule(atom('requiresInterface', ['?C', '?I']), [
    atom('directOrSuperIface', ['?C', '?I']),
  ]),
  // requiresInterface(C, SuperI) :- directOrSuperIface(C, I), ifaceAncestor(I, SuperI).
  rule(atom('requiresInterface', ['?C', '?SuperI']), [
    atom('directOrSuperIface', ['?C', '?I']),
    atom('ifaceAncestor', ['?I', '?SuperI']),
  ]),
  // providesMethod(C, Sig) :- declaresMethod(C, Sig).
  rule(atom('providesMethod', ['?C', '?Sig']), [
    atom('declaresMethod', ['?C', '?Sig']),
  ]),
  // providesMethod(C, Sig) :- classAncestor(C, P), declaresMethod(P, Sig).
  rule(atom('providesMethod', ['?C', '?Sig']), [
    atom('classAncestor', ['?C', '?P']),
    atom('declaresMethod', ['?P', '?Sig']),
  ]),
  // requiresMethod(I, Sig) :- typeKind(I, 'interface'), declaresMethod(I, Sig).
  rule(atom('requiresMethod', ['?I', '?Sig']), [
    atom('typeKind', ['?I', 'interface']),
    atom('declaresMethod', ['?I', '?Sig']),
  ]),
];

const FOREIGN_KEY_RULES: readonly HornRule[] = [
  // validFkTarget(E, Attr) :- entity(E), entityAttr(E, Attr, _), primaryKey(E, Attr).
  rule(atom('validFkTarget', ['?E', '?Attr']), [
    atom('entity', ['?E']),
    atom('entityAttr', ['?E', '?Attr', '_']),
    atom('primaryKey', ['?E', '?Attr']),
  ]),
  // validFkTarget(E, Attr) :- entity(E), entityAttr(E, Attr, _), uniqueKey(E, Attr).
  rule(atom('validFkTarget', ['?E', '?Attr']), [
    atom('entity', ['?E']),
    atom('entityAttr', ['?E', '?Attr', '_']),
    atom('uniqueKey', ['?E', '?Attr']),
  ]),
];

const INHERITANCE_CYCLE_RULES: readonly HornRule[] = [
  // ancestor(X, Y) :- extends(X, Y).
  rule(atom('ancestor', ['?X', '?Y']), [atom('extends', ['?X', '?Y'])]),
  // ancestor(X, Y) :- extends(X, Z), ancestor(Z, Y).
  rule(atom('ancestor', ['?X', '?Y']), [
    atom('extends', ['?X', '?Z']),
    atom('ancestor', ['?Z', '?Y']),
  ]),
];

interface SourceLocation {
  readonly line: number;
  readonly column: number;
}

function resolveTypeLocation(
  typeName: string,
  input: ValidatorInput,
): SourceLocation {
  const factMatch = input.logicFacts.find(
    (f) =>
      (f.predicate === 'concreteClass' ||
        f.predicate === 'abstractClass' ||
        f.predicate === 'interface' ||
        f.predicate === 'enum' ||
        f.predicate === 'typeKind') &&
      f.args[0] === typeName,
  );
  if (factMatch?.line !== undefined && factMatch.column !== undefined) {
    return { line: factMatch.line, column: factMatch.column };
  }

  const nodeMatch = input.diagramIR.nodes.find((n) => n.id === typeName);
  if (nodeMatch) {
    return { line: nodeMatch.sourceLine, column: nodeMatch.sourceColumn };
  }

  const symbolMatch = input.symbolTable.find((s) => s.name === typeName);
  if (symbolMatch) {
    return { line: symbolMatch.line, column: symbolMatch.column };
  }

  return { line: 1, column: 1 };
}

function dedupeAndSortDiagnostics(
  diagnostics: readonly CompilerDiagnostic[],
): readonly CompilerDiagnostic[] {
  return uniqueBy<CompilerDiagnostic, string>(
    (d) => `${d.type}|${d.severity}|${d.line}|${d.column}|${d.message}`,
  )(diagnostics)
    .slice()
    .sort((a, b) => a.line - b.line || a.column - b.column);
}

/**
 * Semantic Rule 1 — Transitive Interface Contract Verification (`class` diagrams).
 *
 * Uses LP `createKnowledgeBase` + `query` to verify that every `concreteClass`
 * provides (directly or via `classAncestor`) every method required by its
 * directly or transitively implemented/inherited interfaces. `abstractClass`
 * declarations are exempted.
 */
export function validateInterfaceContracts(
  input: ValidatorInput,
): readonly CompilerDiagnostic[] {
  if (input.diagramIR.diagramType !== 'class') {
    return [];
  }

  const kbFacts: readonly LogicFact[] = [
    ...input.logicFacts,
    fact('isClassKind', ['class']),
    fact('isClassKind', ['abstract']),
  ];
  const kb = createKnowledgeBase(kbFacts, INTERFACE_CONTRACT_RULES);

  const requiredContracts = query(kb, [
    atom('concreteClass', ['?C']),
    atom('requiresInterface', ['?C', '?I']),
    atom('requiresMethod', ['?I', '?Sig']),
  ]);

  const seenMissing = new Set<string>();
  const diagnostics: CompilerDiagnostic[] = [];

  for (const binding of requiredContracts) {
    const className = binding['?C'];
    const ifaceName = binding['?I'];
    const methodSig = binding['?Sig'];
    if (!className || !ifaceName || !methodSig) {
      continue;
    }

    const contractKey = `${className}::${ifaceName}::${methodSig}`;
    if (seenMissing.has(contractKey)) {
      continue;
    }

    const satisfied = query(kb, [
      atom('providesMethod', [className, methodSig]),
    ]);
    if (satisfied.length === 0) {
      seenMissing.add(contractKey);
      const loc = resolveTypeLocation(className, input);
      diagnostics.push({
        type: 'SEMANTIC',
        severity: 'error',
        line: loc.line,
        column: loc.column,
        message: `Interface Contract Error: Concrete class '${className}' does not implement required method '${methodSig}' from interface '${ifaceName}'.`,
      });
    }
  }

  return dedupeAndSortDiagnostics(diagnostics);
}

/**
 * Semantic Rule 2 — Foreign Key Target Resolution (`er` diagrams).
 *
 * Uses LP `createKnowledgeBase` + `query` to verify that every `fkRef`
 * (including forward references) resolves to a declared target entity, a
 * declared target attribute on that entity, and a target attribute marked with
 * `primary` or `unique`. Also checks that `erRelation` endpoints are declared.
 */
export function validateForeignKeys(
  input: ValidatorInput,
): readonly CompilerDiagnostic[] {
  if (input.diagramIR.diagramType !== 'er') {
    return [];
  }

  const kb = createKnowledgeBase(input.logicFacts, FOREIGN_KEY_RULES);
  const diagnostics: CompilerDiagnostic[] = [];

  for (const f of input.logicFacts) {
    if (f.predicate === 'fkRef' && f.args.length >= 4) {
      const [srcEntity, srcAttr, tgtEntity, tgtAttr] = f.args;
      const line = f.line ?? 1;
      const column = f.column ?? 1;

      if (query(kb, [atom('entity', [tgtEntity])]).length === 0) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Foreign Key Error: Attribute '${srcEntity}.${srcAttr}' references undeclared target entity '${tgtEntity}'.`,
        });
      } else if (
        query(kb, [atom('entityAttr', [tgtEntity, tgtAttr, '_'])]).length === 0
      ) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Foreign Key Error: Attribute '${srcEntity}.${srcAttr}' references missing attribute '${tgtEntity}.${tgtAttr}'.`,
        });
      } else if (
        query(kb, [atom('validFkTarget', [tgtEntity, tgtAttr])]).length === 0
      ) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Foreign Key Error: Target attribute '${tgtEntity}.${tgtAttr}' referenced by '${srcEntity}.${srcAttr}' must have a 'primary' or 'unique' constraint.`,
        });
      }
    } else if (f.predicate === 'erRelation' && f.args.length >= 3) {
      const [left, , right] = f.args;
      const line = f.line ?? 1;
      const column = f.column ?? 1;
      const endpoints = left === right ? [left] : [left, right];

      for (const endpoint of endpoints) {
        if (query(kb, [atom('entity', [endpoint])]).length === 0) {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Undeclared Entity: '${endpoint}' referenced in ER relationship has not been declared.`,
          });
        }
      }
    }
  }

  return dedupeAndSortDiagnostics(diagnostics);
}

/**
 * Semantic Rule 3 — Inheritance Cycle & Kind Check (`class` diagrams).
 *
 * Uses cycle-safe LP `query` for `ancestor(?X, ?X)` to detect self and
 * multi-step inheritance cycles (deduplicated by `(line, column)`), and checks
 * undeclared targets and kind compatibility across `extends`, `implements`,
 * and `classRelation`.
 */
export function validateInheritanceCyclesAndKinds(
  input: ValidatorInput,
): readonly CompilerDiagnostic[] {
  if (input.diagramIR.diagramType !== 'class') {
    return [];
  }

  const typeKindMap = new Map<string, string>();
  for (const f of input.logicFacts) {
    if (f.predicate === 'typeKind' && f.args.length >= 2) {
      const [name, kind] = f.args;
      if (!typeKindMap.has(name)) {
        typeKindMap.set(name, kind);
      }
    }
  }

  const diagnostics: CompilerDiagnostic[] = [];
  const extendsFacts: LogicFact[] = [];

  for (const f of input.logicFacts) {
    if (f.predicate === 'extends' && f.args.length >= 2) {
      extendsFacts.push(f);
      const [child, parent] = f.args;
      const line = f.line ?? 1;
      const column = f.column ?? 1;
      const childKind = typeKindMap.get(child);
      const parentKind = typeKindMap.get(parent);

      if (!childKind) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Undeclared Type: '${child}' in 'extends' relationship has not been declared.`,
        });
      }
      if (!parentKind && parent !== child) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Undeclared Type: '${parent}' in 'extends' relationship has not been declared.`,
        });
      }

      if (childKind && parentKind) {
        if (
          (childKind === 'class' || childKind === 'abstract') &&
          (parentKind === 'interface' || parentKind === 'enum')
        ) {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Invalid Inheritance: ${childKind === 'abstract' ? 'Abstract class' : 'Class'} '${child}' cannot extend ${parentKind} '${parent}'.`,
          });
        } else if (childKind === 'interface' && parentKind !== 'interface') {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Invalid Inheritance: Interface '${child}' cannot extend ${parentKind} '${parent}'.`,
          });
        } else if (childKind === 'enum') {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Invalid Inheritance: Enum '${child}' cannot extend '${parent}'.`,
          });
        }
      }
    } else if (f.predicate === 'implements' && f.args.length >= 2) {
      const [cls, iface] = f.args;
      const line = f.line ?? 1;
      const column = f.column ?? 1;
      const clsKind = typeKindMap.get(cls);
      const ifaceKind = typeKindMap.get(iface);

      if (!clsKind) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Undeclared Type: '${cls}' in 'implements' relationship has not been declared.`,
        });
      }
      if (!ifaceKind && iface !== cls) {
        diagnostics.push({
          type: 'SEMANTIC',
          severity: 'error',
          line,
          column,
          message: `Undeclared Type: '${iface}' in 'implements' relationship has not been declared.`,
        });
      }

      if (clsKind && ifaceKind) {
        if (clsKind === 'interface' || clsKind === 'enum') {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Invalid Implementation: ${clsKind === 'interface' ? 'Interface' : 'Enum'} '${cls}' cannot implement '${iface}'.`,
          });
        }
        if (ifaceKind !== 'interface') {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Invalid Implementation: '${cls}' cannot implement non-interface ${ifaceKind} '${iface}'.`,
          });
        }
      }
    } else if (f.predicate === 'classRelation' && f.args.length >= 3) {
      const [left, relOp, right] = f.args;
      const line = f.line ?? 1;
      const column = f.column ?? 1;
      const endpoints = left === right ? [left] : [left, right];

      for (const endpoint of endpoints) {
        if (!typeKindMap.has(endpoint)) {
          diagnostics.push({
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Undeclared Type: '${endpoint}' referenced in '${relOp}' relationship has not been declared.`,
          });
        }
      }
    }
  }

  const cycleKb = createKnowledgeBase(
    input.logicFacts,
    INHERITANCE_CYCLE_RULES,
  );
  const cycleBindings = query(cycleKb, [atom('ancestor', ['?X', '?X'])]);
  const cyclicTypes = new Set<string>(
    cycleBindings
      .map((binding) => binding['?X'])
      .filter((name): name is string => Boolean(name)),
  );

  const rawCycleDiagnostics: CompilerDiagnostic[] = [];
  for (const cyclicType of cyclicTypes) {
    const edgeFact =
      extendsFacts.find(
        (f) => f.args[0] === cyclicType && cyclicTypes.has(f.args[1]),
      ) ?? extendsFacts.find((f) => f.args[0] === cyclicType);

    const loc =
      edgeFact?.line !== undefined && edgeFact.column !== undefined
        ? { line: edgeFact.line, column: edgeFact.column }
        : resolveTypeLocation(cyclicType, input);

    rawCycleDiagnostics.push({
      type: 'SEMANTIC',
      severity: 'error',
      line: loc.line,
      column: loc.column,
      message: `Inheritance Cycle Error: Type '${cyclicType}' participates in a cyclic inheritance hierarchy.`,
    });
  }

  const dedupedCycleDiagnostics = uniqueBy<CompilerDiagnostic, string>(
    (d) => `${d.line}:${d.column}`,
  )(rawCycleDiagnostics);

  return dedupeAndSortDiagnostics([
    ...diagnostics,
    ...dedupedCycleDiagnostics,
  ]);
}

/**
 * Combined Semantic Validator for OOP Class and ER diagrams (Rules 1, 2, 3)
 * plus duplicate symbol verification.
 */
export const validateOopEr: ValidatorFn = (
  input: ValidatorInput,
): readonly CompilerDiagnostic[] => {
  const { diagramType } = input.diagramIR;
  if (diagramType !== 'class' && diagramType !== 'er') {
    return [];
  }

  const { duplicates } = SymbolTable.fromEntries(input.symbolTable);
  const duplicateDiagnostics = duplicateSymbolsToDiagnostics(duplicates);

  const ruleDiagnostics =
    diagramType === 'class'
      ? [
          ...validateInterfaceContracts(input),
          ...validateInheritanceCyclesAndKinds(input),
        ]
      : validateForeignKeys(input);

  return dedupeAndSortDiagnostics([
    ...duplicateDiagnostics,
    ...ruleDiagnostics,
  ]);
};
