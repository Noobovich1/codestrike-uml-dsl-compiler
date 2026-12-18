import { describe, expect, it } from 'vitest';
import { CharStream, CommonTokenStream } from 'antlr4ng';
import { DiagramDSLLexer } from '../src/generated/DiagramDSLLexer';
import { DiagramDSLParser } from '../src/generated/DiagramDSLParser';
import {
  EMPTY_HANDLER_OUTPUT,
  type CompilerDiagnostic,
  type DiagramIR,
  type DiagramKind,
  type HandlerContext,
  type HandlerOutput,
  type ValidatorInput,
} from '../src/compiler/core/ast';
import {
  LexicalErrorListener,
  SyntaxErrorListener,
  createErrorListeners,
} from '../src/compiler/core/SyntaxErrorListener';
import {
  SymbolTable,
  createSymbolTable,
  duplicateSymbolsToDiagnostics,
} from '../src/compiler/core/SymbolTable';
import {
  all,
  any,
  checkDomain,
  compose,
  curry,
  filter,
  find,
  flatMap,
  hasBlockingSyntaxErrors,
  identity,
  map,
  pipe,
  reduce,
  uniqueBy,
  whenNoSyntaxErrors,
} from '../src/compiler/fp/combinators';
import {
  applySubstitution,
  atom,
  createKnowledgeBase,
  fact,
  isLogicVariable,
  query,
  resolveTerm,
  rule,
  unifyAtoms,
  unifyTerms,
} from '../src/compiler/logic/logicEngine';
import {
  formatTypeRef,
  handleClassStatement,
  normalizeMethodSignature,
} from '../src/compiler/handlers/classHandler';
import { handleErStatement } from '../src/compiler/handlers/erHandler';
import { mergeHandlerOutputs } from '../src/compiler/handlers/sequenceHandler';
import {
  validateForeignKeys,
  validateInheritanceCyclesAndKinds,
  validateInterfaceContracts,
  validateOopEr,
} from '../src/compiler/validators/oopErValidator';
import {
  CLASS_ER_ERROR_EXAMPLES,
  CLASS_ER_EXAMPLES,
  CLASS_ER_VALID_EXAMPLES,
} from '../src/examples/classErExamples';
import {
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
} from '../src/examples/sequenceExamples';
import { compileDSL } from '../src/compiler/core/compiler';

function parseWithListeners(source: string): {
  readonly lexicalDiagnostics: readonly CompilerDiagnostic[];
  readonly syntaxDiagnostics: readonly CompilerDiagnostic[];
  readonly parser: DiagramDSLParser;
  readonly tree: ReturnType<DiagramDSLParser['program']>;
} {
  const { lexicalListener, syntaxListener } = createErrorListeners();
  const inputStream = CharStream.fromString(source);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(lexicalListener);

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(syntaxListener);

  const tree = parser.program();
  return {
    lexicalDiagnostics: lexicalListener.diagnostics,
    syntaxDiagnostics: syntaxListener.diagnostics,
    parser,
    tree,
  };
}

function createHandlerContext(diagramType: DiagramKind): HandlerContext {
  return {
    diagramType,
    currentScope: 'global',
    handleTransition: () => EMPTY_HANDLER_OUTPUT,
    handleNote: () => EMPTY_HANDLER_OUTPUT,
  };
}

function compileClassOrErStage(
  source: string,
  diagramType: 'class' | 'er',
): {
  readonly lexicalDiagnostics: readonly CompilerDiagnostic[];
  readonly syntaxDiagnostics: readonly CompilerDiagnostic[];
  readonly handlerOutput: HandlerOutput;
  readonly table: SymbolTable;
  readonly diagramIR: DiagramIR;
  readonly semanticDiagnostics: readonly CompilerDiagnostic[];
} {
  const { lexicalDiagnostics, syntaxDiagnostics, tree } = parseWithListeners(source);
  const ctx = createHandlerContext(diagramType);

  const handlerOutput = mergeHandlerOutputs(
    tree.statement().map((stmt) => {
      const classStmt = stmt.classStatement();
      if (classStmt) {
        return handleClassStatement(ctx, classStmt);
      }
      const erStmt = stmt.erStatement();
      if (erStmt) {
        return handleErStatement(ctx, erStmt);
      }
      return EMPTY_HANDLER_OUTPUT;
    }),
  );

  const { table } = SymbolTable.fromEntries(handlerOutput.symbols);
  const diagramIR: DiagramIR = {
    diagramType,
    title: 'Test Diagram',
    direction: 'TB',
    theme: 'default',
    nodes: handlerOutput.nodes,
    edges: handlerOutput.edges,
    groups: handlerOutput.groups,
  };

  const semanticDiagnostics = validateOopEr({
    diagramIR,
    symbolTable: handlerOutput.symbols,
    logicFacts: handlerOutput.facts,
  });

  return {
    lexicalDiagnostics,
    syntaxDiagnostics,
    handlerOutput,
    table,
    diagramIR,
    semanticDiagnostics,
  };
}

describe('logicEngine (M3)', () => {
  it('supports variable predicates, term resolution, and unification with ?Var and _', () => {
    expect(isLogicVariable('?X')).toBe(true);
    expect(isLogicVariable('_')).toBe(true);
    expect(isLogicVariable('Customer')).toBe(false);

    expect(resolveTerm('?A', { '?A': '?B', '?B': 'Order' })).toBe('Order');
    // Handles cyclic substitutions safely without infinite loops.
    expect(resolveTerm('?A', { '?A': '?B', '?B': '?A' })).toBe('?A');

    expect(unifyTerms('?X', 'Customer', {})).toEqual({ '?X': 'Customer' });
    expect(unifyTerms('Customer', '?X', {})).toEqual({ '?X': 'Customer' });
    expect(unifyTerms('_', 'Anything', {})).toEqual({});
    expect(unifyTerms('Order', '_', { '?K': '1' })).toEqual({ '?K': '1' });
    expect(unifyTerms('Order', 'Customer', {})).toBeNull();

    const atomSubst = unifyAtoms(
      atom('extends', ['?Child', '_']),
      atom('extends', ['Invoice', 'BaseDoc']),
      {},
    );
    expect(atomSubst).toEqual({ '?Child': 'Invoice' });
    expect(
      applySubstitution(atom('extends', ['?Child', '?Missing']), atomSubst ?? {}),
    ).toEqual({
      predicate: 'extends',
      args: ['Invoice', '?Missing'],
    });
  });

  it('performs SLD backtracking over conjunctions and standardizes rule variables apart', () => {
    const kb = createKnowledgeBase(
      [
        fact('extends', ['C', 'B']),
        fact('extends', ['B', 'A']),
        fact('declaresMethod', ['A', 'save():void']),
        fact('declaresMethod', ['B', 'validate():boolean']),
      ],
      [
        rule(atom('ancestor', ['?X', '?Y']), [atom('extends', ['?X', '?Y'])]),
        rule(atom('ancestor', ['?X', '?Y']), [
          atom('extends', ['?X', '?Z']),
          atom('ancestor', ['?Z', '?Y']),
        ]),
        rule(atom('inheritsMethod', ['?C', '?Sig']), [
          atom('ancestor', ['?C', '?P']),
          atom('declaresMethod', ['?P', '?Sig']),
        ]),
      ],
    );

    const methods = query(kb, [atom('inheritsMethod', ['C', '?Sig'])]);
    expect(methods.map((s) => s['?Sig']).sort()).toEqual([
      'save():void',
      'validate():boolean',
    ]);
    expect(query(kb, [])).toEqual([{}]);
  });

  it('terminates cleanly and returns complete answers on self, 2-cycle, and 3-cycle graphs', () => {
    const transitiveRules = [
      rule(atom('ancestor', ['?X', '?Y']), [atom('extends', ['?X', '?Y'])]),
      rule(atom('ancestor', ['?X', '?Y']), [
        atom('extends', ['?X', '?Z']),
        atom('ancestor', ['?Z', '?Y']),
      ]),
    ];

    // Self-cycle: A extends A
    const selfKb = createKnowledgeBase(
      [fact('extends', ['A', 'A'])],
      transitiveRules,
    );
    expect(query(selfKb, [atom('ancestor', ['?X', '?X'])])).toEqual([
      { '?X': 'A' },
    ]);

    // 2-cycle: A <-> B
    const twoCycleKb = createKnowledgeBase(
      [fact('extends', ['A', 'B']), fact('extends', ['B', 'A'])],
      transitiveRules,
    );
    expect(
      query(twoCycleKb, [atom('ancestor', ['?X', '?X'])])
        .map((s) => s['?X'])
        .sort(),
    ).toEqual(['A', 'B']);

    // 3-cycle: A -> B -> C -> A
    const threeCycleKb = createKnowledgeBase(
      [
        fact('extends', ['A', 'B']),
        fact('extends', ['B', 'C']),
        fact('extends', ['C', 'A']),
      ],
      transitiveRules,
    );
    expect(
      query(threeCycleKb, [atom('ancestor', ['?X', '?X'])])
        .map((s) => s['?X'])
        .sort(),
    ).toEqual(['A', 'B', 'C']);
  });

  it('terminates and achieves completeness on a K6 complete cyclic graph', () => {
    const nodes = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];
    const facts = nodes.flatMap((u) =>
      nodes.filter((v) => u !== v).map((v) => fact('edge', [u, v])),
    );
    const kb = createKnowledgeBase(facts, [
      rule(atom('reach', ['?X', '?Y']), [atom('edge', ['?X', '?Y'])]),
      rule(atom('reach', ['?X', '?Y']), [
        atom('edge', ['?X', '?Z']),
        atom('reach', ['?Z', '?Y']),
      ]),
    ]);

    const selfCycles = query(kb, [atom('reach', ['?X', '?X'])]);
    expect(selfCycles.map((s) => s['?X']).sort()).toEqual(nodes);

    const allPairs = query(kb, [atom('reach', ['?X', '?Y'])]);
    expect(allPairs).toHaveLength(36);
  });

  it('handles right-recursive, left-recursive, and mutual-recursion (Idle -> Paid -> Idle) cleanly', () => {
    // Left recursion: path(X, Y) :- path(X, Z), step(Z, Y).
    const leftRecKb = createKnowledgeBase(
      [
        fact('step', ['S0', 'S1']),
        fact('step', ['S1', 'S2']),
        fact('step', ['S2', 'S0']),
      ],
      [
        rule(atom('path', ['?X', '?Y']), [atom('step', ['?X', '?Y'])]),
        rule(atom('path', ['?X', '?Y']), [
          atom('path', ['?X', '?Z']),
          atom('step', ['?Z', '?Y']),
        ]),
      ],
    );
    expect(
      query(leftRecKb, [atom('path', ['S0', '?Target'])])
        .map((s) => s['?Target'])
        .sort(),
    ).toEqual(['S0', 'S1', 'S2']);

    // Mutual recursion over cyclic state transitions: Idle -> Paid -> Idle
    const mutualKb = createKnowledgeBase(
      [fact('transition', ['Idle', 'Paid']), fact('transition', ['Paid', 'Idle'])],
      [
        rule(atom('evenReach', ['?X', '?Y']), [
          atom('transition', ['?X', '?Z']),
          atom('oddReach', ['?Z', '?Y']),
        ]),
        rule(atom('oddReach', ['?X', '?Y']), [atom('transition', ['?X', '?Y'])]),
        rule(atom('oddReach', ['?X', '?Y']), [
          atom('transition', ['?X', '?Z']),
          atom('evenReach', ['?Z', '?Y']),
        ]),
      ],
    );

    expect(
      query(mutualKb, [atom('evenReach', ['Idle', '?State'])])
        .map((s) => s['?State'])
        .sort(),
    ).toEqual(['Idle']);
    expect(
      query(mutualKb, [atom('oddReach', ['Idle', '?State'])])
        .map((s) => s['?State'])
        .sort(),
    ).toEqual(['Paid']);
  });
});

describe('FP combinators (M3)', () => {
  it('supports pipe across 1 to 6 unary stages', () => {
    const inc = (n: number): number => n + 1;
    const dbl = (n: number): number => n * 2;
    const sq = (n: number): number => n * n;
    const sub3 = (n: number): number => n - 3;
    const toText = (n: number): string => `val:${n}`;
    const len = (s: string): number => s.length;

    expect(pipe(5, inc)).toBe(6);
    expect(pipe(5, inc, dbl)).toBe(12);
    expect(pipe(2, inc, dbl, sq)).toBe(36);
    expect(pipe(2, inc, dbl, sq, sub3)).toBe(33);
    expect(pipe(2, inc, dbl, sq, sub3, toText)).toBe('val:33');
    expect(pipe(2, inc, dbl, sq, sub3, toText, len)).toBe(6);
  });

  it('provides compose, curry, identity, and immutable collection helpers', () => {
    const add = (a: number, b: number): number => a + b;
    const add10 = curry(add)(10);
    const doubleThenAdd10 = compose(add10, (x: number) => x * 2);

    expect(identity({ ok: true })).toEqual({ ok: true });
    expect(doubleThenAdd10(4)).toBe(18);

    const nums = [1, 2, 3, 4] as const;
    expect(map((x: number) => x * 2)(nums)).toEqual([2, 4, 6, 8]);
    expect(filter((x: number) => x % 2 === 0)(nums)).toEqual([2, 4]);
    expect(reduce((acc: number, x: number) => acc + x, 0)(nums)).toBe(10);
    expect(any((x: number) => x > 3)(nums)).toBe(true);
    expect(all((x: number) => x > 0)(nums)).toBe(true);
    expect(all((x: number) => x > 2)(nums)).toBe(false);
    expect(flatMap((x: number) => [x, -x])([1, 2])).toEqual([1, -1, 2, -2]);
    expect(find((x: number) => x === 3)(nums)).toBe(3);
    expect(find((x: number) => x === 99)(nums)).toBeUndefined();

    const items = [
      { id: 'a', v: 1 },
      { id: 'b', v: 2 },
      { id: 'a', v: 3 },
    ] as const;
    expect(uniqueBy((item: (typeof items)[number]) => item.id)(items)).toEqual([
      { id: 'a', v: 1 },
      { id: 'b', v: 2 },
    ]);
  });

  it('implements hasBlockingSyntaxErrors, whenNoSyntaxErrors, and checkDomain', () => {
    const warningOnly: readonly CompilerDiagnostic[] = [
      { type: 'SYNTAX', severity: 'warning', line: 1, column: 1, message: 'warn' },
      { type: 'SEMANTIC', severity: 'error', line: 2, column: 1, message: 'sem' },
    ];
    const lexicalErr: readonly CompilerDiagnostic[] = [
      { type: 'LEXICAL', severity: 'error', line: 1, column: 5, message: 'bad char' },
    ];
    const syntaxErr: readonly CompilerDiagnostic[] = [
      { type: 'SYNTAX', severity: 'error', line: 3, column: 1, message: 'parse error' },
    ];

    expect(hasBlockingSyntaxErrors(warningOnly)).toBe(false);
    expect(hasBlockingSyntaxErrors(lexicalErr)).toBe(true);
    expect(hasBlockingSyntaxErrors(syntaxErr)).toBe(true);

    const step = whenNoSyntaxErrors(
      (s: { readonly diagnostics: readonly CompilerDiagnostic[]; readonly count: number }) => ({
        ...s,
        count: s.count + 1,
      }),
    );

    expect(step({ diagnostics: warningOnly, count: 0 }).count).toBe(1);
    expect(step({ diagnostics: lexicalErr, count: 0 }).count).toBe(0);
    expect(step({ diagnostics: syntaxErr, count: 0 }).count).toBe(0);

    const classOnly = checkDomain(['class']);
    expect(classOnly('class', 'interface', 2, 3)).toEqual([]);
    expect(classOnly('er', 'interface', 2, 3)).toEqual([
      {
        type: 'SEMANTIC',
        severity: 'error',
        line: 2,
        column: 3,
        message: "Domain Error: 'interface' cannot be used inside a 'er' diagram.",
      },
    ]);
  });
});

describe('SymbolTable & SyntaxErrorListener (M3)', () => {
  it('maintains immutability and isolates container members from global symbols', () => {
    const t0 = createSymbolTable();
    const r1 = t0.defineGlobal({
      name: 'Customer',
      kind: 'entity',
      scope: 'global',
      line: 2,
      column: 3,
    });
    const r2 = r1.table.defineGlobal({
      name: 'Order',
      kind: 'entity',
      scope: 'global',
      line: 6,
      column: 3,
    });
    const r3 = r2.table.define({
      name: 'id',
      kind: 'attribute',
      scope: 'Customer',
      line: 3,
      column: 5,
    });
    const r4 = r3.table.define({
      name: 'id',
      kind: 'attribute',
      scope: 'Order',
      line: 7,
      column: 5,
    });

    expect(t0.toArray()).toHaveLength(0);
    expect(r1.table.toArray()).toHaveLength(1);
    expect(r4.duplicate).toBeUndefined();
    expect(r4.table.lookupGlobal('Customer')?.line).toBe(2);
    expect(r4.table.lookupMember('Customer', 'id')?.line).toBe(3);
    expect(r4.table.lookupMember('Entity::Order', 'id')?.line).toBe(7);
    expect(r4.table.lookup('id', 'Customer')?.line).toBe(3);
    expect(r4.table.lookup('Customer', 'Order')?.name).toBe('Customer');
    expect(r4.table.getMembers('Order')).toHaveLength(1);
  });

  it('detects global and member duplicates and formats duplicate diagnostics', () => {
    const { table, duplicates } = SymbolTable.fromEntries([
      { name: 'User', kind: 'class', scope: 'global', line: 2, column: 3 },
      { name: 'id', kind: 'field', scope: 'User', line: 3, column: 5 },
      { name: 'id', kind: 'field', scope: 'User', line: 4, column: 5 },
      { name: 'User', kind: 'class', scope: 'global', line: 6, column: 3 },
    ]);

    expect(table.toArray()).toHaveLength(2);
    expect(duplicates).toHaveLength(2);

    const diags = duplicateSymbolsToDiagnostics(duplicates);
    expect(diags).toEqual([
      {
        type: 'SEMANTIC',
        severity: 'error',
        line: 4,
        column: 5,
        message: "Duplicate symbol 'id' in scope 'User' (first declared at line 3, column 5).",
      },
      {
        type: 'SEMANTIC',
        severity: 'error',
        line: 6,
        column: 3,
        message: "Duplicate symbol 'User' in scope 'global' (first declared at line 2, column 3).",
      },
    ]);
  });

  it('captures LEXICAL and SYNTAX diagnostics with exact 1-based line, column, and endColumn', () => {
    const lexListener = new LexicalErrorListener();
    expect(lexListener.kind).toBe('LEXICAL');
    const synListener = new SyntaxErrorListener('SYNTAX');
    expect(synListener.kind).toBe('SYNTAX');

    const lexResult = parseWithListeners('classdiagram "BadChar"\n  class User @\nend');
    expect(lexResult.lexicalDiagnostics.length).toBeGreaterThanOrEqual(1);
    expect(lexResult.lexicalDiagnostics[0]).toMatchObject({
      type: 'LEXICAL',
      severity: 'error',
      line: 2,
      column: 14,
      endColumn: 15,
    });

    const synResult = parseWithListeners('classdiagram "BadSyntax"\n  class\nend');
    expect(synResult.syntaxDiagnostics.length).toBeGreaterThanOrEqual(1);
    expect(synResult.syntaxDiagnostics[0]).toMatchObject({
      type: 'SYNTAX',
      severity: 'error',
      line: 3,
      column: 1,
      endColumn: 4,
    });
  });
});

describe('classHandler & erHandler (M3)', () => {
  it('formats typeRefs and normalizes method signatures parameter-name-insensitively', () => {
    expect(formatTypeRef(null)).toBe('');
    expect(
      normalizeMethodSignature(
        'transfer',
        [
          { name: 'fromId', typeRef: 'string' },
          { name: 'items', typeRef: 'List< OrderItem >' },
        ],
        undefined,
      ),
    ).toBe('transfer(string,List<OrderItem>):void');

    expect(
      normalizeMethodSignature(
        'transfer',
        [
          { name: 'source', typeRef: 'string' },
          { name: 'lines', typeRef: 'List<OrderItem>' },
        ],
        'boolean',
      ),
    ).toBe('transfer(string,List<OrderItem>):boolean');

    const source = [
      'classdiagram "Types"',
      '  class Sample',
      '    - price: decimal(10, 2)',
      '    + matrix: Map<string, List<int>>[]',
      '    + ping(): void',
      '  end',
    ].join('\n');

    const { diagramIR, handlerOutput } = compileClassOrErStage(source, 'class');
    expect(handlerOutput.diagnostics).toEqual([]);
    const sample = diagramIR.nodes[0];
    expect(sample.members).toHaveLength(3);
    expect(sample.members?.[0].typeRef).toBe('decimal(10, 2)');
    expect(sample.members?.[1].typeRef).toBe('Map<string, List<int>>[]');
  });

  it('handles packageDecl, abstract/generic classes, interfaces, enums, classRelation, and ClassErShapes metadata', () => {
    const source = [
      'classdiagram "Shop"',
      '  package Billing',
      '    interface Payable',
      '      + pay(amount: decimal(10, 2)): boolean',
      '    end',
      '    abstract class BaseAccount<T> implements Payable',
      '      # id: string',
      '      ~ balance: decimal(10, 2) = 0.00',
      '      - getSecret(): string',
      '    end',
      '    class Invoice<K, V> extends BaseAccount',
      '      + pay(total: decimal(10, 2)): boolean',
      '    end',
      '    enum Currency: USD, EUR, VND',
      '    Invoice "1" contains "1..*" BaseAccount : "tracks"',
      '    Invoice depends Currency : "uses"',
      '  end',
    ].join('\n');

    const { lexicalDiagnostics, syntaxDiagnostics, handlerOutput, diagramIR, table } =
      compileClassOrErStage(source, 'class');

    expect(lexicalDiagnostics).toEqual([]);
    expect(syntaxDiagnostics).toEqual([]);
    expect(handlerOutput.diagnostics).toEqual([]);

    expect(diagramIR.groups).toHaveLength(1);
    expect(diagramIR.groups[0]).toMatchObject({
      id: 'Billing',
      label: 'Billing',
      kind: 'package',
      childIds: ['Payable', 'BaseAccount', 'Invoice', 'Currency'],
    });

    const payable = diagramIR.nodes.find((n) => n.id === 'Payable');
    expect(payable).toMatchObject({
      kind: 'interface',
      parentId: 'Billing',
      stereotype: 'interface',
    });
    expect(payable?.metadata).toMatchObject({
      stereotype: 'interface',
      members: payable?.members,
    });

    const baseAccount = diagramIR.nodes.find((n) => n.id === 'BaseAccount');
    expect(baseAccount).toMatchObject({
      kind: 'abstract',
      parentId: 'Billing',
      stereotype: 'abstract',
      generic: 'T',
    });
    expect(baseAccount?.metadata).toMatchObject({
      isAbstract: true,
      stereotype: 'abstract',
      generic: 'T',
      implements: ['Payable'],
    });
    expect(baseAccount?.members?.map((m) => m.visibility)).toEqual([
      'protected',
      'package',
      'private',
    ]);

    const invoice = diagramIR.nodes.find((n) => n.id === 'Invoice');
    expect(invoice).toMatchObject({
      kind: 'class',
      generic: 'K, V',
    });
    expect(invoice?.metadata).toMatchObject({
      generic: 'K, V',
      extends: 'BaseAccount',
    });

    const currency = diagramIR.nodes.find((n) => n.id === 'Currency');
    expect(currency).toMatchObject({
      kind: 'enum',
      stereotype: 'enumeration',
      enumValues: ['USD', 'EUR', 'VND'],
    });
    expect(currency?.metadata).toMatchObject({
      stereotype: 'enumeration',
      enumValues: ['USD', 'EUR', 'VND'],
    });

    expect(diagramIR.edges.some((e) => e.kind === 'implements' && e.dashed)).toBe(true);
    expect(diagramIR.edges.some((e) => e.kind === 'extends' && !e.dashed)).toBe(true);
    expect(
      diagramIR.edges.some(
        (e) =>
          e.kind === 'contains' &&
          e.fromMultiplicity === '1' &&
          e.toMultiplicity === '1..*' &&
          e.label === 'tracks',
      ),
    ).toBe(true);
    expect(diagramIR.edges.some((e) => e.kind === 'depends' && e.dashed)).toBe(true);

    expect(table.lookupGlobal('Billing')?.kind).toBe('package');
    expect(table.lookupGlobal('Invoice')?.scope).toBe('Billing');
    expect(table.lookupMember('Currency', 'USD')?.kind).toBe('enum_value');
  });

  it('handles entityDecl constraints, comments, fkTarget, metadata mirroring, and erRelation cardinalities', () => {
    const source = [
      'erdiagram "Catalog"',
      '  entity User "App User"',
      '    id: int primary auto',
      '    email: varchar(120) unique required "Primary email"',
      '    status: varchar(20) default "active"',
      '  end',
      '  entity Profile',
      '    id: int primary',
      '    user_id: int unique ref User.id',
      '  end',
      '  entity Role',
      '    id: int primary',
      '  end',
      '  User 1-1 Profile : "has"',
      '  User 1-N Profile',
      '  User 1-0..N Role',
      '  User N-M Role : "assigned"',
    ].join('\n');

    const { lexicalDiagnostics, syntaxDiagnostics, handlerOutput, diagramIR } =
      compileClassOrErStage(source, 'er');

    expect(lexicalDiagnostics).toEqual([]);
    expect(syntaxDiagnostics).toEqual([]);
    expect(handlerOutput.diagnostics).toEqual([]);

    const user = diagramIR.nodes.find((n) => n.id === 'User');
    expect(user).toMatchObject({
      id: 'User',
      label: 'User',
      kind: 'entity',
    });
    expect(user?.metadata).toMatchObject({
      alias: 'App User',
      attributes: user?.attributes,
    });
    expect(user?.attributes?.[1]).toMatchObject({
      name: 'email',
      typeRef: 'varchar(120)',
      constraints: ['unique', 'required'],
      comment: 'Primary email',
    });
    expect(user?.attributes?.[2]).toMatchObject({
      name: 'status',
      constraints: ['default'],
    });

    const profile = diagramIR.nodes.find((n) => n.id === 'Profile');
    expect(profile?.attributes?.[1]).toMatchObject({
      name: 'user_id',
      constraints: ['unique', 'ref'],
      fkTarget: { entity: 'User', attribute: 'id' },
    });

    expect(
      diagramIR.edges.map((e) => [e.kind, e.fromMultiplicity, e.toMultiplicity]),
    ).toEqual([
      ['1-1', '1', '1'],
      ['1-N', '1', 'N'],
      ['1-0..N', '1', '0..N'],
      ['N-M', 'N', 'M'],
    ]);
  });

  it('emits checkDomain SEMANTIC errors when class/er statements appear in the wrong diagram type', () => {
    const classSource = 'classdiagram "Wrong"\n  class Foo\n  end';
    const { tree: classTree } = parseWithListeners(classSource);
    const wrongErCtx = createHandlerContext('er');
    const classInEr = mergeHandlerOutputs(
      classTree.statement().map((s) => {
        const cs = s.classStatement();
        return cs ? handleClassStatement(wrongErCtx, cs) : EMPTY_HANDLER_OUTPUT;
      }),
    );
    expect(classInEr.diagnostics).toHaveLength(1);
    expect(classInEr.diagnostics[0].message).toContain("inside a 'er' diagram");

    const erSource = 'erdiagram "Wrong"\n  entity Bar\n  end';
    const { tree: erTree } = parseWithListeners(erSource);
    const wrongClassCtx = createHandlerContext('class');
    const erInClass = mergeHandlerOutputs(
      erTree.statement().map((s) => {
        const es = s.erStatement();
        return es ? handleErStatement(wrongClassCtx, es) : EMPTY_HANDLER_OUTPUT;
      }),
    );
    expect(erInClass.diagnostics).toHaveLength(1);
    expect(erInClass.diagnostics[0].message).toContain("inside a 'class' diagram");
  });
});

describe('oopErValidator — Rules 1, 2, 3 (M3)', () => {
  it('returns empty diagnostics for non-class/er diagrams', () => {
    const input: ValidatorInput = {
      diagramIR: {
        diagramType: 'sequence',
        title: 'Seq',
        direction: 'TB',
        theme: 'default',
        nodes: [],
        edges: [],
        groups: [],
      },
      symbolTable: [],
      logicFacts: [],
    };
    expect(validateOopEr(input)).toEqual([]);
  });

  it('Rule 1: enforces transitive interface contracts, exempts abstract classes, and ignores parameter names', () => {
    const validSource = [
      'classdiagram "Rule1Valid"',
      '  interface BaseIface',
      '    + save(recordId: string): boolean',
      '  end',
      '  interface ChildIface extends BaseIface',
      '    + audit(reviewer: string): void',
      '  end',
      '  abstract class AbstractRepo implements ChildIface',
      '    + save(id: string): boolean',
      '  end',
      '  class UserRepo extends AbstractRepo',
      '    + audit(auditor: string): void',
      '  end',
    ].join('\n');

    const validRes = compileClassOrErStage(validSource, 'class');
    expect(validRes.lexicalDiagnostics).toEqual([]);
    expect(validRes.syntaxDiagnostics).toEqual([]);
    expect(validRes.semanticDiagnostics).toEqual([]);

    const missingSource = [
      'classdiagram "Rule1Invalid"',
      '  interface BaseIface',
      '    + save(recordId: string): boolean',
      '  end',
      '  interface ChildIface extends BaseIface',
      '    + audit(): void',
      '  end',
      '  abstract class AbstractRepo implements ChildIface',
      '    + audit(): void',
      '  end',
      '  class BrokenRepo extends AbstractRepo',
      '    - name: string',
      '  end',
    ].join('\n');

    const { semanticDiagnostics } = compileClassOrErStage(missingSource, 'class');
    expect(semanticDiagnostics).toHaveLength(1);
    expect(semanticDiagnostics[0].message).toContain('BrokenRepo');
    expect(semanticDiagnostics[0].message).toContain('save(string):boolean');
    expect(semanticDiagnostics[0].message).not.toContain('AbstractRepo');
  });

  it('Rule 2: supports forward-ref & unique FKs, and rejects undeclared targets, missing attrs, non-key attrs, and undeclared erRelation endpoints', () => {
    const validForwardFk = [
      'erdiagram "Rule2Valid"',
      '  entity Child',
      '    id: int primary',
      '    parent_code: varchar(20) ref Parent.code',
      '  end',
      '  entity Parent',
      '    id: int primary',
      '    code: varchar(20) unique',
      '  end',
      '  Parent 1-N Child',
    ].join('\n');

    expect(compileClassOrErStage(validForwardFk, 'er').semanticDiagnostics).toEqual([]);

    const brokenEr = [
      'erdiagram "Rule2Errors"',
      '  entity Customer',
      '    id: int primary',
      '    email: varchar(120) required',
      '  end',
      '  entity Order',
      '    id: int primary',
      '    a: int ref Ghost.id',
      '    b: int ref Customer.missingCol',
      '    c: varchar(120) ref Customer.email',
      '  end',
      '  Order 1-N MissingEndpoint',
    ].join('\n');

    const { semanticDiagnostics } = compileClassOrErStage(brokenEr, 'er');
    expect(semanticDiagnostics).toHaveLength(4);
    expect(semanticDiagnostics.map((d) => d.message)).toEqual([
      expect.stringContaining("undeclared target entity 'Ghost'"),
      expect.stringContaining("missing attribute 'Customer.missingCol'"),
      expect.stringContaining("must have a 'primary' or 'unique' constraint"),
      expect.stringContaining("'MissingEndpoint'"),
    ]);
  });

  it('Rule 3: detects and deduplicates self/multi-step cycles and rejects invalid extends/implements kinds and undeclared targets', () => {
    // Self-cycle
    const selfCycle = [
      'classdiagram "SelfCycle"',
      '  class Loop extends Loop',
      '  end',
    ].join('\n');
    const selfRes = compileClassOrErStage(selfCycle, 'class');
    expect(selfRes.semanticDiagnostics).toHaveLength(1);
    expect(selfRes.semanticDiagnostics[0].message).toContain("Type 'Loop'");

    // Multi-step cycle deduplicated by (line, column)
    const multiCycle = [
      'classdiagram "MultiCycle"',
      '  class A extends B',
      '  end',
      '  class B extends C',
      '  end',
      '  class C extends A',
      '  end',
    ].join('\n');
    const multiRes = compileClassOrErStage(multiCycle, 'class');
    expect(multiRes.semanticDiagnostics).toHaveLength(3);
    expect(
      new Set(multiRes.semanticDiagnostics.map((d) => `${d.line}:${d.column}`)).size,
    ).toBe(3);

    // Invalid kinds & undeclared targets
    const invalidKinds = [
      'classdiagram "InvalidKinds"',
      '  interface I1',
      '  end',
      '  enum Status: OPEN, CLOSED',
      '  class C1 extends I1',
      '  end',
      '  class C2 extends Status',
      '  end',
      '  interface I2 extends C1',
      '  end',
      '  class C3 implements Status',
      '  end',
      '  I1 implements I2',
      '  C1 associates MissingTarget',
    ].join('\n');

    const invalidRes = compileClassOrErStage(invalidKinds, 'class');
    expect(invalidRes.lexicalDiagnostics).toEqual([]);
    expect(invalidRes.syntaxDiagnostics).toEqual([]);
    const messages = invalidRes.semanticDiagnostics.map((d) => d.message);
    expect(messages.some((m) => m.includes("cannot extend interface 'I1'"))).toBe(true);
    expect(messages.some((m) => m.includes("cannot extend enum 'Status'"))).toBe(true);
    expect(messages.some((m) => m.includes("Interface 'I2' cannot extend class 'C1'"))).toBe(true);
    expect(messages.some((m) => m.includes("cannot implement non-interface enum 'Status'"))).toBe(true);
    expect(messages.some((m) => m.includes("Interface 'I1' cannot implement 'I2'"))).toBe(true);
    expect(messages.some((m) => m.includes("'MissingTarget'"))).toBe(true);

    // Direct call to modular helper ensures non-class diagram returns []
    const dummyInput: ValidatorInput = {
      diagramIR: {
        diagramType: 'er',
        title: 'ER',
        direction: 'TB',
        theme: 'default',
        nodes: [],
        edges: [],
        groups: [],
      },
      symbolTable: [],
      logicFacts: [],
    };
    expect(validateInterfaceContracts(dummyInput)).toEqual([]);
    expect(validateInheritanceCyclesAndKinds(dummyInput)).toEqual([]);
    expect(validateForeignKeys({
      ...dummyInput,
      diagramIR: { ...dummyInput.diagramIR, diagramType: 'class' },
    })).toEqual([]);
  });
});

describe('classErExamples contract & end-to-end validation (M3)', () => {
  it('exposes valid (>= 2) and error (>= 6) examples matching ExampleCase contract', () => {
    expect(CLASS_ER_VALID_EXAMPLES.length).toBeGreaterThanOrEqual(2);
    expect(CLASS_ER_ERROR_EXAMPLES.length).toBeGreaterThanOrEqual(6);
    expect(CLASS_ER_EXAMPLES).toEqual([
      ...CLASS_ER_VALID_EXAMPLES,
      ...CLASS_ER_ERROR_EXAMPLES,
    ]);

    const ids = new Set(CLASS_ER_EXAMPLES.map((e) => e.id));
    expect(ids.size).toBe(CLASS_ER_EXAMPLES.length);

    for (const ex of CLASS_ER_EXAMPLES) {
      expect(['class', 'er']).toContain(ex.diagramType);
      expect(ex.title.length).toBeGreaterThan(0);
      expect(ex.description.length).toBeGreaterThan(0);
      expect(ex.code.trim().length).toBeGreaterThan(0);
    }
  });

  it('compiles all CLASS_ER_VALID_EXAMPLES with 0 lexical, syntax, handler, and semantic errors', () => {
    for (const ex of CLASS_ER_VALID_EXAMPLES) {
      const result = compileClassOrErStage(
        ex.code,
        ex.diagramType as 'class' | 'er',
      );
      expect(result.lexicalDiagnostics, `${ex.id} lexical`).toEqual([]);
      expect(result.syntaxDiagnostics, `${ex.id} syntax`).toEqual([]);
      expect(result.handlerOutput.diagnostics, `${ex.id} handler`).toEqual([]);
      expect(result.semanticDiagnostics, `${ex.id} semantic`).toEqual([]);
    }
  });

  it('compiles all CLASS_ER_ERROR_EXAMPLES with 0 lexical/syntax errors and expected semantic errors', () => {
    for (const ex of CLASS_ER_ERROR_EXAMPLES) {
      const result = compileClassOrErStage(
        ex.code,
        ex.diagramType as 'class' | 'er',
      );
      expect(result.lexicalDiagnostics, `${ex.id} lexical`).toEqual([]);
      expect(result.syntaxDiagnostics, `${ex.id} syntax`).toEqual([]);
      expect(result.handlerOutput.diagnostics, `${ex.id} handler`).toEqual([]);
      expect(
        result.semanticDiagnostics.length,
        `${ex.id} should report semantic diagnostics`,
      ).toBeGreaterThanOrEqual(1);
      expect(
        result.semanticDiagnostics.every(
          (d) => d.type === 'SEMANTIC' && d.severity === 'error',
        ),
      ).toBe(true);
    }
  });
});

describe('compileDSL FP Pipeline Integration (M4)', () => {
  it('compiles valid sequence diagrams end-to-end with diagramIR, parseTreeRoot, symbolTable, logicFacts, and sceneGraph', () => {
    for (const ex of SEQUENCE_VALID_EXAMPLES) {
      const result = compileDSL(ex.code);
      expect(result.success).toBe(true);
      expect(result.diagramType).toBe('sequence');
      expect(result.diagnostics).toEqual([]);
      expect(result.parseTreeRoot?.name).toBe('program');
      expect(result.diagramIR?.sequenceItems?.length).toBeGreaterThan(0);
      expect(result.symbolTable.length).toBeGreaterThan(0);
      expect(result.logicFacts.length).toBeGreaterThan(0);
      expect(result.sceneGraph).toBeDefined();
      expect((result.sceneGraph?.lifelines?.length ?? 0)).toBeGreaterThan(0);
    }
  });

  it('allows sceneGraph on sequence semantic warnings while suppressing sceneGraph on sequence semantic errors', () => {
    const warningExample = SEQUENCE_ERROR_EXAMPLES.find(
      (e) => e.id === 'sequence-warning-unclosed-activation',
    );
    expect(warningExample).toBeDefined();
    const warnResult = compileDSL(warningExample!.code);
    expect(warnResult.success).toBe(true);
    expect(warnResult.diagnostics.some((d) => d.severity === 'warning')).toBe(true);
    expect(warnResult.sceneGraph).toBeDefined();

    const errorExample = SEQUENCE_ERROR_EXAMPLES.find(
      (e) => e.id === 'sequence-error-undeclared',
    );
    expect(errorExample).toBeDefined();
    const errResult = compileDSL(errorExample!.code);
    expect(errResult.success).toBe(false);
    expect(errResult.diagnostics.some((d) => d.severity === 'error')).toBe(true);
    expect(errResult.sceneGraph).toBeUndefined();
  });

  it('compiles class and er examples end-to-end with positioned sceneGraph', () => {
    for (const ex of CLASS_ER_VALID_EXAMPLES) {
      const result = compileDSL(ex.code);
      expect(result.success, ex.id).toBe(true);
      expect(result.diagramType).toBe(ex.diagramType);
      expect(result.diagnostics).toEqual([]);
      expect(result.parseTreeRoot?.name).toBe('program');
      expect(result.diagramIR?.nodes.length).toBeGreaterThan(0);
      expect(result.symbolTable.length).toBeGreaterThan(0);
      expect(result.logicFacts.length).toBeGreaterThan(0);
      expect(result.sceneGraph).toBeDefined();
      expect(result.sceneGraph?.shapes.length).toBeGreaterThan(0);
    }

    for (const ex of CLASS_ER_ERROR_EXAMPLES) {
      const result = compileDSL(ex.code);
      expect(result.success, ex.id).toBe(false);
      expect(result.diagramType).toBe(ex.diagramType);
      expect(result.parseTreeRoot?.name).toBe('program');
      expect(result.diagramIR).toBeDefined();
      expect(
        result.diagnostics.some(
          (d) => d.type === 'SEMANTIC' && d.severity === 'error',
        ),
        ex.id,
      ).toBe(true);
      expect(result.sceneGraph).toBeUndefined();
    }
  });

  it('short-circuits handlers and validators on lexical/syntax errors while preserving diagramType and parseTreeRoot', () => {
    const lexicalResult = compileDSL('classdiagram "LexErr"\n  class User @\nend');
    expect(lexicalResult.success).toBe(false);
    expect(lexicalResult.diagramType).toBe('class');
    expect(lexicalResult.parseTreeRoot?.name).toBe('program');
    expect(lexicalResult.diagnostics.some((d) => d.type === 'LEXICAL')).toBe(true);
    expect(lexicalResult.diagramIR).toBeUndefined();
    expect(lexicalResult.symbolTable).toEqual([]);
    expect(lexicalResult.logicFacts).toEqual([]);
    expect(lexicalResult.sceneGraph).toBeUndefined();

    const syntaxResult = compileDSL('erdiagram "SynErr"\n  entity\nend');
    expect(syntaxResult.success).toBe(false);
    expect(syntaxResult.diagramType).toBe('er');
    expect(syntaxResult.parseTreeRoot?.name).toBe('program');
    expect(syntaxResult.diagnostics.some((d) => d.type === 'SYNTAX')).toBe(true);
    expect(syntaxResult.diagramIR).toBeUndefined();
    expect(syntaxResult.symbolTable).toEqual([]);
    expect(syntaxResult.logicFacts).toEqual([]);
    expect(syntaxResult.sceneGraph).toBeUndefined();
  });

  it('enforces domain rules in handleTransition and handleNote', () => {
    const classTrans = compileDSL(
      'classdiagram "BadTrans"\n  class A\n  end\n  class B\n  end\n  A -> B : "msg"',
    );
    expect(classTrans.success).toBe(false);
    expect(
      classTrans.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.message.includes('transition (->)'),
      ),
    ).toBe(true);

    const erTrans = compileDSL(
      'erdiagram "BadTrans"\n  entity A\n  end\n  entity B\n  end\n  A -> B',
    );
    expect(erTrans.success).toBe(false);
    expect(
      erTrans.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.message.includes('transition (->)'),
      ),
    ).toBe(true);

    const stateValidNote = compileDSL(
      'statechart "ValidNote"\n  state S1\n  note left of S1 : "Initial state"',
    );
    expect(stateValidNote.success).toBe(true);
    expect(stateValidNote.diagramIR?.nodes).toContainEqual(
      expect.objectContaining({
        kind: 'note',
        label: 'Initial state',
        metadata: { position: 'left of', targets: ['S1'] },
      }),
    );

    const stateNoteOver = compileDSL(
      'statechart "BadNoteOver"\n  state S1\n  note over S1 : "Invalid"',
    );
    expect(stateNoteOver.success).toBe(false);
    expect(
      stateNoteOver.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.message.includes('note over'),
      ),
    ).toBe(true);

    const stateMultiTargetNote = compileDSL(
      'statechart "BadMultiNote"\n  state S1\n  state S2\n  note left of S1, S2 : "Invalid"',
    );
    expect(stateMultiTargetNote.success).toBe(false);
    expect(
      stateMultiTargetNote.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.message.includes('multi-target'),
      ),
    ).toBe(true);

    for (const source of [
      'flowchart "FlowNote"\n  start Start\n  note left of Start : "Nope"',
      'classdiagram "ClassNote"\n  class A\n  end\n  note right of A : "Nope"',
      'erdiagram "ErNote"\n  entity A\n  end\n  note over A : "Nope"',
    ]) {
      const res = compileDSL(source);
      expect(res.success).toBe(false);
      expect(
        res.diagnostics.some(
          (d) => d.type === 'SEMANTIC' && d.message.includes("'note'"),
        ),
      ).toBe(true);
    }
  });

  it('compiles statechart and flowchart diagrams end-to-end with graph handlers and graphLayout', () => {
    const stateRes = compileDSL(
      'statechart "OrderStates" TB\n  state Idle\n  state Paid\n  Idle -> Paid : "pay"',
    );
    expect(stateRes.success).toBe(true);
    expect(stateRes.diagramType).toBe('state');
    expect(stateRes.diagnostics).toEqual([]);
    expect(stateRes.parseTreeRoot?.name).toBe('program');
    expect(stateRes.diagramIR?.edges).toHaveLength(1);
    expect(stateRes.sceneGraph).toBeDefined();
    expect(stateRes.sceneGraph?.shapes).toHaveLength(2);

    const flowRes = compileDSL(
      'flowchart "CheckoutFlow" LR\n  start Begin\n  step Validate\n  Begin -> Validate : "next"',
    );
    expect(flowRes.success).toBe(true);
    expect(flowRes.diagramType).toBe('flowchart');
    expect(flowRes.diagnostics).toEqual([]);
    expect(flowRes.parseTreeRoot?.name).toBe('program');
    expect(flowRes.diagramIR?.edges).toHaveLength(1);
    expect(flowRes.sceneGraph).toBeDefined();
    expect(flowRes.sceneGraph?.shapes).toHaveLength(2);
  });
});
