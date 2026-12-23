import { describe, expect, it } from 'vitest';
import { CharStream, CommonTokenStream } from 'antlr4ng';
import { compileDSL } from '../src/compiler/core/compiler';
import { DiagramDSLLexer } from '../src/generated/DiagramDSLLexer';
import { DiagramDSLParser } from '../src/generated/DiagramDSLParser';
import { buildParseTree } from '../src/compiler/core/ParseTreeBuilder';
import {
  handleSequenceDatabaseDecl,
  handleSequenceStatement,
  mergeHandlerOutputs,
} from '../src/compiler/handlers/sequenceHandler';
import { validateSequence } from '../src/compiler/validators/sequenceValidator';
import { layoutSequenceDiagram } from '../src/renderer/layout/sequenceLayout';
import {
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
} from '../src/examples/sequenceExamples';
import {
  EMPTY_HANDLER_OUTPUT,
  type DiagramIR,
  type DiagramKind,
  type HandlerContext,
  type HandlerOutput,
  type IRSequenceItem,
  type ParseTreeNode,
  type ValidatorInput,
} from '../src/compiler/core/ast';

function parseDsl(source: string): {
  parser: DiagramDSLParser;
  tree: ReturnType<DiagramDSLParser['program']>;
} {
  const inputStream = CharStream.fromString(source);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  const tree = parser.program();
  return { parser, tree };
}

function collectNodes(
  root: ParseTreeNode,
  predicate: (node: ParseTreeNode) => boolean,
): ParseTreeNode[] {
  const matches: ParseTreeNode[] = [];
  if (predicate(root)) {
    matches.push(root);
  }
  for (const child of root.children) {
    matches.push(...collectNodes(child, predicate));
  }
  return matches;
}

describe('ParseTreeBuilder (Task 1)', () => {
  it('maps a valid sequence DSL program to an immutable ParseTreeNode tree', () => {
    const source = [
      'sequence "Auth Flow"',
      'actor User',
      'participant API',
      'User -> API: Login',
      'end',
    ].join('\n');

    const { parser, tree } = parseDsl(source);
    const root = buildParseTree(tree, parser);

    expect(root.name).toBe('program');
    expect(root.kind).toBe('rule');
    expect(root.line).toBe(1);
    expect(root.column).toBe(1);
    expect(root.children.length).toBeGreaterThan(0);

    const header = root.children.find(
      (c) => c.kind === 'rule' && c.name === 'diagramHeader',
    );
    expect(header).toBeDefined();
    expect(header?.line).toBe(1);

    const eof = root.children.find(
      (c) => c.kind === 'token' && c.name === 'EOF',
    );
    expect(eof).toBeDefined();
    expect(eof?.text).toBe('<EOF>');
  });

  it('distinguishes rule and token nodes and preserves text, 1-based line, and column', () => {
    const source = [
      'sequence "Demo"',
      '  participant API',
      'end',
    ].join('\n');

    const { parser, tree } = parseDsl(source);
    const root = buildParseTree(tree, parser);

    const participantRules = collectNodes(
      root,
      (n) => n.kind === 'rule' && n.name === 'participantDecl',
    );
    expect(participantRules).toHaveLength(1);
    expect(participantRules[0].line).toBe(2);
    expect(participantRules[0].column).toBe(3);

    const idTokens = collectNodes(
      root,
      (n) => n.kind === 'token' && n.name === 'ID' && n.text === 'API',
    );
    expect(idTokens).toHaveLength(1);
    expect(idTokens[0].line).toBe(2);
    expect(idTokens[0].column).toBe(15);
    expect(idTokens[0].children).toEqual([]);
  });

  it('recursively maps nested sequence blocks (alt/else/loop) into children', () => {
    const source = [
      'sequence "Nested"',
      'participant A',
      'participant B',
      'alt "Valid"',
      '  A -> B: OK',
      'else "Invalid"',
      '  loop "Retry"',
      '    A --> B: Retry',
      '  end',
      'end',
      'end',
    ].join('\n');

    const { parser, tree } = parseDsl(source);
    const root = buildParseTree(tree, parser);

    const altBlocks = collectNodes(
      root,
      (n) => n.kind === 'rule' && n.name === 'altBlock',
    );
    const elseBranches = collectNodes(
      root,
      (n) => n.kind === 'rule' && n.name === 'elseBranch',
    );
    const loopBlocks = collectNodes(
      root,
      (n) => n.kind === 'rule' && n.name === 'loopBlock',
    );

    expect(altBlocks).toHaveLength(1);
    expect(elseBranches).toHaveLength(1);
    expect(loopBlocks).toHaveLength(1);
    expect(
      collectNodes(altBlocks[0], (n) => n.name === 'loopBlock'),
    ).toHaveLength(1);
  });

  it('handles syntax errors (ErrorNode) gracefully without throwing', () => {
    const source = [
      'sequence "Broken"',
      'participant',
      'end',
    ].join('\n');

    const { parser, tree } = parseDsl(source);
    const root = buildParseTree(tree, parser);

    expect(root.name).toBe('program');
    expect(root.kind).toBe('rule');
    const allTokens = collectNodes(root, (n) => n.kind === 'token');
    expect(allTokens.length).toBeGreaterThan(0);
  });

  it('returns fresh immutable nodes on repeated invocations', () => {
    const source = 'sequence "Pure"\nend';
    const { parser, tree } = parseDsl(source);

    const first = buildParseTree(tree, parser);
    const second = buildParseTree(tree, parser);

    expect(first).toEqual(second);
    expect(first).not.toBe(second);
    expect(first.children).not.toBe(second.children);
  });
});

function createMockSequenceContext(
  diagramType: DiagramKind = 'sequence',
): HandlerContext {
  return {
    diagramType,
    currentScope: 'global',
    handleTransition: (input) => ({
      ...EMPTY_HANDLER_OUTPUT,
      sequenceItems: [
        {
          kind: 'message',
          from: input.from,
          to: input.to,
          label: input.label ?? '',
          dashed: Boolean(input.dashed),
          sourceLine: input.line,
          sourceColumn: input.column,
        },
      ],
    }),
    handleNote: (input) => ({
      ...EMPTY_HANDLER_OUTPUT,
      sequenceItems: [
        {
          kind: 'note',
          position: input.position,
          targets: input.targets,
          text: input.text,
          sourceLine: input.line,
          sourceColumn: input.column,
        },
      ],
    }),
  };
}

function runSequenceStatements(
  source: string,
  ctx: HandlerContext = createMockSequenceContext(),
): HandlerOutput {
  const { tree } = parseDsl(source);
  const outputs = tree.statement().map((stmt) => {
    const seqStmt = stmt.sequenceStatement();
    if (seqStmt) {
      return handleSequenceStatement(ctx, seqStmt);
    }
    const dbDecl = stmt.databaseDecl();
    if (dbDecl) {
      return handleSequenceDatabaseDecl(ctx, dbDecl);
    }
    return EMPTY_HANDLER_OUTPUT;
  });
  return mergeHandlerOutputs(outputs);
}

describe('sequenceHandler (Task 2)', () => {
  it('emits IRNode, SymbolEntry, and LogicFact for participantDecl and databaseDecl', () => {
    const source = [
      'sequence "Auth"',
      'actor User "End User"',
      'participant API',
      'boundary Gateway',
      'control AuthCtrl',
      'database UsersDB "Users DB"',
      'end',
    ].join('\n');

    const output = runSequenceStatements(source);

    expect(output.diagnostics).toEqual([]);
    expect(output.nodes.map((n) => [n.id, n.kind, n.label])).toEqual([
      ['User', 'actor', 'End User'],
      ['API', 'participant', 'API'],
      ['Gateway', 'boundary', 'Gateway'],
      ['AuthCtrl', 'control', 'AuthCtrl'],
      ['UsersDB', 'database', 'Users DB'],
    ]);
    expect(output.symbols.map((s) => [s.name, s.kind, s.scope])).toEqual([
      ['User', 'actor', 'global'],
      ['API', 'participant', 'global'],
      ['Gateway', 'boundary', 'global'],
      ['AuthCtrl', 'control', 'global'],
      ['UsersDB', 'database', 'global'],
    ]);
    expect(output.facts.map((f) => [f.predicate, ...f.args])).toEqual([
      ['participant', 'User', 'actor'],
      ['participant', 'API', 'participant'],
      ['participant', 'Gateway', 'boundary'],
      ['participant', 'AuthCtrl', 'control'],
      ['participant', 'UsersDB', 'database'],
    ]);
  });

  it('emits IRSequenceActivation for top-level activate and deactivate statements', () => {
    const source = [
      'sequence "Act"',
      'participant API',
      'activate API',
      'deactivate API',
      'end',
    ].join('\n');

    const output = runSequenceStatements(source);

    expect(output.diagnostics).toEqual([]);
    expect(output.sequenceItems).toEqual([
      {
        kind: 'activate',
        participant: 'API',
        sourceLine: 3,
        sourceColumn: 1,
      },
      {
        kind: 'deactivate',
        participant: 'API',
        sourceLine: 4,
        sourceColumn: 1,
      },
    ]);
  });

  it('recursively handles alt/else, par/and, loop, opt with nested transitions and notes', () => {
    const source = [
      'sequence "Fragments"',
      'actor User',
      'participant API',
      'alt "Valid"',
      '  User -> API: "Login"',
      '  opt "Remember"',
      '    note over User, API: "Save cookie"',
      '  end',
      'else "Invalid"',
      '  loop "Retry"',
      '    API --> User: "401"',
      '  end',
      'end',
      'par "Fanout"',
      '  activate API',
      'and "Audit"',
      '  note right of API: "Log"',
      'end',
      'end',
    ].join('\n');

    const output = runSequenceStatements(source);

    expect(output.diagnostics).toEqual([]);
    expect(output.sequenceItems).toHaveLength(2);

    const alt = output.sequenceItems[0];
    expect(alt.kind).toBe('fragment');
    if (alt.kind === 'fragment') {
      expect(alt.operator).toBe('alt');
      expect(alt.branches).toHaveLength(2);
      expect(alt.branches[0].label).toBe('Valid');
      expect(alt.branches[0].items[0]).toMatchObject({
        kind: 'message',
        from: 'User',
        to: 'API',
        label: 'Login',
        dashed: false,
      });
      const opt = alt.branches[0].items[1];
      expect(opt).toMatchObject({ kind: 'fragment', operator: 'opt' });
      if (opt.kind === 'fragment') {
        expect(opt.branches[0].items[0]).toMatchObject({
          kind: 'note',
          position: 'over',
          targets: ['User', 'API'],
          text: 'Save cookie',
        });
      }
      expect(alt.branches[1].label).toBe('Invalid');
      const loop = alt.branches[1].items[0];
      expect(loop).toMatchObject({ kind: 'fragment', operator: 'loop' });
      if (loop.kind === 'fragment') {
        expect(loop.branches[0].items[0]).toMatchObject({
          kind: 'message',
          from: 'API',
          to: 'User',
          label: '401',
          dashed: true,
        });
      }
    }

    const par = output.sequenceItems[1];
    expect(par.kind).toBe('fragment');
    if (par.kind === 'fragment') {
      expect(par.operator).toBe('par');
      expect(par.branches).toHaveLength(2);
      expect(par.branches[0].label).toBe('Fanout');
      expect(par.branches[0].items[0]).toMatchObject({
        kind: 'activate',
        participant: 'API',
      });
      expect(par.branches[1].label).toBe('Audit');
      expect(par.branches[1].items[0]).toMatchObject({
        kind: 'note',
        position: 'right of',
        targets: ['API'],
        text: 'Log',
      });
    }
  });

  it('emits SEMANTIC domain error when sequence constructs are used in non-sequence diagrams', () => {
    const source = [
      'sequence "Wrong"',
      'participant API',
      'activate API',
      'end',
    ].join('\n');

    const output = runSequenceStatements(
      source,
      createMockSequenceContext('flowchart'),
    );

    expect(output.diagnostics.length).toBeGreaterThanOrEqual(2);
    expect(output.diagnostics.every((d) => d.type === 'SEMANTIC' && d.severity === 'error')).toBe(
      true,
    );
  });
});

function createSequenceValidatorInput(
  participants: readonly string[],
  sequenceItems: readonly IRSequenceItem[],
  diagramType: DiagramKind = 'sequence',
): ValidatorInput {
  const nodes = participants.map((name, index) => ({
    id: name,
    label: name,
    kind: 'participant',
    sourceLine: index + 2,
    sourceColumn: 1,
  }));
  const symbolTable = participants.map((name, index) => ({
    name,
    kind: 'participant',
    scope: 'global',
    line: index + 2,
    column: 1,
  }));
  const logicFacts = participants.map((name, index) => ({
    predicate: 'participant',
    args: [name, 'participant'] as const,
    line: index + 2,
    column: 1,
  }));

  const diagramIR: DiagramIR = {
    diagramType,
    title: 'Sequence Test',
    direction: 'TB',
    theme: 'default',
    nodes,
    edges: [],
    groups: [],
    sequenceItems,
  };

  return { diagramIR, symbolTable, logicFacts };
}

describe('sequenceValidator — Rule 6 (Task 3)', () => {
  it('returns empty diagnostics for non-sequence diagrams', () => {
    const input = createSequenceValidatorInput(
      ['API'],
      [{ kind: 'deactivate', participant: 'API', sourceLine: 5, sourceColumn: 1 }],
      'flowchart',
    );
    expect(validateSequence(input)).toEqual([]);
  });

  it('passes valid balanced and nested re-entrant activations with zero diagnostics', () => {
    const input = createSequenceValidatorInput(['Client', 'API'], [
      { kind: 'message', from: 'Client', to: 'API', label: 'POST', dashed: false, sourceLine: 4, sourceColumn: 1 },
      { kind: 'activate', participant: 'API', sourceLine: 5, sourceColumn: 1 },
      { kind: 'activate', participant: 'API', sourceLine: 6, sourceColumn: 1 },
      { kind: 'deactivate', participant: 'API', sourceLine: 7, sourceColumn: 1 },
      { kind: 'deactivate', participant: 'API', sourceLine: 8, sourceColumn: 1 },
    ]);

    expect(validateSequence(input)).toEqual([]);
  });

  it('emits SEMANTIC error when deactivating a participant at depth 0', () => {
    const input = createSequenceValidatorInput(['API'], [
      { kind: 'deactivate', participant: 'API', sourceLine: 5, sourceColumn: 3 },
    ]);

    const diagnostics = validateSequence(input);
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0]).toMatchObject({
      type: 'SEMANTIC',
      severity: 'error',
      line: 5,
      column: 3,
    });
    expect(diagnostics[0].message).toContain('API');
  });

  it('emits non-blocking SEMANTIC warning when a participant remains active at end', () => {
    const input = createSequenceValidatorInput(['API'], [
      { kind: 'activate', participant: 'API', sourceLine: 4, sourceColumn: 2 },
    ]);

    const diagnostics = validateSequence(input);
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0]).toMatchObject({
      type: 'SEMANTIC',
      severity: 'warning',
      line: 4,
      column: 2,
    });
    expect(diagnostics[0].message).toContain('API');
    expect(diagnostics.every((d) => d.severity !== 'error')).toBe(true);
  });

  it('forks depth maps across alt/else branches without double-counting activations', () => {
    const input = createSequenceValidatorInput(['API'], [
      {
        kind: 'fragment',
        operator: 'alt',
        sourceLine: 4,
        sourceColumn: 1,
        branches: [
          {
            label: 'Approved',
            items: [{ kind: 'activate', participant: 'API', sourceLine: 5, sourceColumn: 3 }],
          },
          {
            label: 'Declined',
            items: [{ kind: 'activate', participant: 'API', sourceLine: 7, sourceColumn: 3 }],
          },
        ],
      },
      { kind: 'deactivate', participant: 'API', sourceLine: 9, sourceColumn: 1 },
    ]);

    expect(validateSequence(input)).toEqual([]);
  });

  it('detects depth-0 deactivate inside else branch even if alt branch activated it', () => {
    const input = createSequenceValidatorInput(['API'], [
      {
        kind: 'fragment',
        operator: 'alt',
        sourceLine: 4,
        sourceColumn: 1,
        branches: [
          {
            label: 'Branch A',
            items: [
              { kind: 'activate', participant: 'API', sourceLine: 5, sourceColumn: 3 },
              { kind: 'deactivate', participant: 'API', sourceLine: 6, sourceColumn: 3 },
            ],
          },
          {
            label: 'Branch B',
            items: [{ kind: 'deactivate', participant: 'API', sourceLine: 8, sourceColumn: 3 }],
          },
        ],
      },
    ]);

    const diagnostics = validateSequence(input);
    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0]).toMatchObject({
      type: 'SEMANTIC',
      severity: 'error',
      line: 8,
      column: 3,
    });
  });

  it('handles opt, loop, and par/and branch-aware activations accurately', () => {
    const input = createSequenceValidatorInput(['API', 'DB'], [
      {
        kind: 'fragment',
        operator: 'opt',
        sourceLine: 4,
        sourceColumn: 1,
        branches: [
          {
            label: 'Has Coupon',
            items: [{ kind: 'activate', participant: 'API', sourceLine: 5, sourceColumn: 3 }],
          },
        ],
      },
      {
        kind: 'fragment',
        operator: 'loop',
        sourceLine: 7,
        sourceColumn: 1,
        branches: [
          {
            label: 'Retry',
            items: [
              { kind: 'activate', participant: 'DB', sourceLine: 8, sourceColumn: 3 },
              { kind: 'deactivate', participant: 'DB', sourceLine: 9, sourceColumn: 3 },
            ],
          },
        ],
      },
      {
        kind: 'fragment',
        operator: 'par',
        sourceLine: 11,
        sourceColumn: 1,
        branches: [
          {
            label: 'Notify',
            items: [{ kind: 'deactivate', participant: 'DB', sourceLine: 12, sourceColumn: 3 }],
          },
          {
            label: 'Audit',
            items: [
              { kind: 'activate', participant: 'DB', sourceLine: 14, sourceColumn: 3 },
              { kind: 'deactivate', participant: 'DB', sourceLine: 15, sourceColumn: 3 },
            ],
          },
        ],
      },
    ]);

    const diagnostics = validateSequence(input);
    expect(diagnostics).toHaveLength(2);
    expect(diagnostics[0]).toMatchObject({
      type: 'SEMANTIC',
      severity: 'warning',
      line: 5,
      column: 3,
    });
    expect(diagnostics[1]).toMatchObject({
      type: 'SEMANTIC',
      severity: 'error',
      line: 12,
      column: 3,
    });
  });

  it('reports SEMANTIC error for undeclared participants in messages, activations, notes, and nested fragments', () => {
    const input = createSequenceValidatorInput(['API'], [
      { kind: 'message', from: 'Ghost', to: 'API', label: 'Ping', dashed: false, sourceLine: 4, sourceColumn: 1 },
      { kind: 'message', from: 'Shadow', to: 'Shadow', label: 'Self', dashed: false, sourceLine: 5, sourceColumn: 1 },
      { kind: 'activate', participant: 'UnknownA', sourceLine: 6, sourceColumn: 1 },
      { kind: 'deactivate', participant: 'UnknownA', sourceLine: 7, sourceColumn: 1 },
      { kind: 'note', position: 'over', targets: ['API', 'MissingNoteTarget'], text: 'Note', sourceLine: 8, sourceColumn: 1 },
      {
        kind: 'fragment',
        operator: 'alt',
        sourceLine: 9,
        sourceColumn: 1,
        branches: [
          {
            label: 'Nested',
            items: [
              { kind: 'message', from: 'API', to: 'NestedGhost', label: 'Call', dashed: true, sourceLine: 10, sourceColumn: 3 },
            ],
          },
        ],
      },
    ]);

    const diagnostics = validateSequence(input);
    const undeclaredErrors = diagnostics.filter(
      (d) => d.type === 'SEMANTIC' && d.severity === 'error' && d.message.toLowerCase().includes('undeclared'),
    );

    expect(undeclaredErrors.map((d) => d.line)).toEqual([4, 5, 6, 7, 8, 10]);
  });

  it('integrates cleanly with sequenceHandler output on parsed sequence DSL', () => {
    const source = [
      'sequence "Checkout"',
      'actor Client "Web Client"',
      'participant API "Gateway"',
      'database DB "Orders DB"',
      'alt "Valid"',
      '  activate API',
      '  Client -> API: "POST /checkout"',
      '  API -> DB: "INSERT"',
      'else "Cached"',
      '  activate API',
      '  note over Client, API: "Hit cache"',
      'end',
      'deactivate API',
      'end',
    ].join('\n');

    const output = runSequenceStatements(source);
    expect(output.diagnostics).toEqual([]);

    const diagnostics = validateSequence({
      diagramIR: {
        diagramType: 'sequence',
        title: 'Checkout',
        direction: 'TB',
        theme: 'default',
        nodes: output.nodes,
        edges: output.edges,
        groups: output.groups,
        sequenceItems: output.sequenceItems,
      },
      symbolTable: output.symbols,
      logicFacts: output.facts,
    });

    expect(diagnostics).toEqual([]);
  });
});

describe('sequenceLayout (Task 4)', () => {
  it('computes ordered participant lifelines with strictly increasing X and preserved source metadata', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Participants',
      direction: 'TB',
      theme: 'dark',
      nodes: [
        { id: 'Client', label: 'Web Client', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'API', label: 'API Gateway', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
        { id: 'DB', label: 'Orders DB', kind: 'database', sourceLine: 4, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [],
    };

    const scene = layoutSequenceDiagram(ir);

    expect(scene.theme).toBe('dark');
    expect(scene.width).toBeGreaterThan(0);
    expect(scene.height).toBeGreaterThan(0);
    expect(scene.lifelines).toHaveLength(3);

    const lifelines = scene.lifelines ?? [];
    expect(lifelines.map((l) => [l.participantId, l.role, l.label, l.sourceLine])).toEqual([
      ['Client', 'actor', 'Web Client', 2],
      ['API', 'participant', 'API Gateway', 3],
      ['DB', 'database', 'Orders DB', 4],
    ]);
    expect(lifelines[0].x).toBeLessThan(lifelines[1].x);
    expect(lifelines[1].x).toBeLessThan(lifelines[2].x);
    expect(lifelines.every((l) => l.topY < l.bottomY)).toBe(true);
  });

  it('lays out solid, dashed, autonumbered, and self-message connectors sequentially in Y', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Messages',
      direction: 'TB',
      theme: 'default',
      autonumber: true,
      nodes: [
        { id: 'Client', label: 'Client', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'API', label: 'API', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        { kind: 'message', from: 'Client', to: 'API', label: 'POST /pay', dashed: false, sourceLine: 4, sourceColumn: 1 },
        { kind: 'message', from: 'API', to: 'API', label: 'validate()', dashed: false, sourceLine: 5, sourceColumn: 1 },
        { kind: 'message', from: 'API', to: 'Client', label: '200 OK', dashed: true, sourceLine: 6, sourceColumn: 1 },
      ],
    };

    const scene = layoutSequenceDiagram(ir);

    expect(scene.connectors).toHaveLength(3);
    const [m1, m2, m3] = scene.connectors;

    expect(m1.label).toBe('1. POST /pay');
    expect(m1.dashed).toBe(false);
    expect(m1.points).toHaveLength(2);
    expect(m1.sourceLine).toBe(4);

    expect(m2.label).toBe('2. validate()');
    expect(m2.points).toHaveLength(4);
    expect(m2.points[0].x).toBe(m2.points[3].x);
    expect(m2.points[1].x).toBeGreaterThan(m2.points[0].x);
    expect(m2.points[2].y).toBeGreaterThan(m2.points[0].y);
    expect(m2.sourceLine).toBe(5);

    expect(m3.label).toBe('3. 200 OK');
    expect(m3.dashed).toBe(true);
    expect(m3.sourceLine).toBe(6);

    expect(m1.points[0].y).toBeLessThan(m2.points[0].y);
    expect(m2.points[0].y).toBeLessThan(m3.points[0].y);
  });

  it('produces nested activation bars by depth and handles branch-aware and unclosed activations', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Activations',
      direction: 'TB',
      theme: 'default',
      nodes: [
        { id: 'Client', label: 'Client', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'API', label: 'API', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        { kind: 'activate', participant: 'API', sourceLine: 4, sourceColumn: 1 },
        { kind: 'message', from: 'Client', to: 'API', label: 'Req', dashed: false, sourceLine: 5, sourceColumn: 1 },
        { kind: 'activate', participant: 'API', sourceLine: 6, sourceColumn: 1 },
        { kind: 'message', from: 'API', to: 'API', label: 'Inner', dashed: false, sourceLine: 7, sourceColumn: 1 },
        { kind: 'deactivate', participant: 'API', sourceLine: 8, sourceColumn: 1 },
        { kind: 'deactivate', participant: 'API', sourceLine: 9, sourceColumn: 1 },
        { kind: 'activate', participant: 'Client', sourceLine: 10, sourceColumn: 1 },
      ],
    };

    const scene = layoutSequenceDiagram(ir);
    const api = scene.lifelines?.find((l) => l.participantId === 'API');
    const client = scene.lifelines?.find((l) => l.participantId === 'Client');

    expect(api?.activations).toHaveLength(2);
    const depths = api?.activations.map((a) => a.depth).sort();
    expect(depths).toEqual([1, 2]);
    expect(api?.activations.every((a) => a.startY < a.endY)).toBe(true);

    expect(client?.activations).toHaveLength(1);
    expect(client?.activations[0].depth).toBe(1);
    expect(client?.activations[0].endY).toBe(client?.bottomY);
    expect(client?.activations[0].sourceLine).toBe(10);
  });

  it('positions left of, right of, and multi-lifeline over note boxes without negative X clipping', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Notes',
      direction: 'TB',
      theme: 'default',
      nodes: [
        { id: 'A', label: 'Alpha', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'B', label: 'Beta', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
        { id: 'C', label: 'Gamma', kind: 'database', sourceLine: 4, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        { kind: 'note', position: 'left of', targets: ['A'], text: 'Left note on first lifeline', sourceLine: 5, sourceColumn: 1 },
        { kind: 'note', position: 'right of', targets: ['C'], text: 'Right note', sourceLine: 6, sourceColumn: 1 },
        { kind: 'note', position: 'over', targets: ['A', 'C'], text: 'Spans A to C', sourceLine: 7, sourceColumn: 1 },
      ],
    };

    const scene = layoutSequenceDiagram(ir);
    const lifelines = scene.lifelines ?? [];
    const [a, , c] = lifelines;
    const [leftNote, rightNote, overNote] = scene.shapes;

    expect(scene.shapes).toHaveLength(3);
    expect(leftNote.kind).toBe('note');
    expect(leftNote.x).toBeGreaterThanOrEqual(0);
    expect(leftNote.x + leftNote.width).toBeLessThan(a.x);
    expect(leftNote.sourceLine).toBe(5);

    expect(rightNote.x).toBeGreaterThan(c.x);
    expect(rightNote.sourceLine).toBe(6);

    expect(overNote.x).toBeLessThan(a.x);
    expect(overNote.x + overNote.width).toBeGreaterThan(c.x);
    expect(overNote.sourceLine).toBe(7);

    expect(scene.width).toBeGreaterThan(rightNote.x + rightNote.width);
  });

  it('lays out nested alt/else and par/and fragment containers with dividers and enclosing bounds', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Nested Fragments',
      direction: 'TB',
      theme: 'forest',
      nodes: [
        { id: 'Client', label: 'Client', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'API', label: 'API', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
        { id: 'DB', label: 'DB', kind: 'database', sourceLine: 4, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        {
          kind: 'fragment',
          operator: 'alt',
          sourceLine: 5,
          sourceColumn: 1,
          branches: [
            {
              label: 'Approved',
              items: [
                { kind: 'activate', participant: 'API', sourceLine: 6, sourceColumn: 3 },
                { kind: 'message', from: 'Client', to: 'API', label: 'Pay', dashed: false, sourceLine: 7, sourceColumn: 3 },
                {
                  kind: 'fragment',
                  operator: 'par',
                  sourceLine: 8,
                  sourceColumn: 3,
                  branches: [
                    {
                      label: 'Persist',
                      items: [{ kind: 'message', from: 'API', to: 'DB', label: 'INSERT', dashed: false, sourceLine: 9, sourceColumn: 5 }],
                    },
                    {
                      label: 'Audit',
                      items: [{ kind: 'note', position: 'right of', targets: ['DB'], text: 'Log', sourceLine: 11, sourceColumn: 5 }],
                    },
                  ],
                },
              ],
            },
            {
              label: 'Declined',
              items: [
                { kind: 'activate', participant: 'API', sourceLine: 14, sourceColumn: 3 },
                { kind: 'message', from: 'API', to: 'Client', label: '402', dashed: true, sourceLine: 15, sourceColumn: 3 },
              ],
            },
          ],
        },
      ],
    };

    const scene = layoutSequenceDiagram(ir);

    expect(scene.containers).toHaveLength(2);
    const [altFrame, parFrame] = scene.containers;

    expect(altFrame.kind).toBe('alt');
    expect(altFrame.label).toBe('Approved');
    expect(altFrame.sourceLine).toBe(5);
    expect(altFrame.dividers).toHaveLength(1);
    expect(altFrame.dividers?.[0].label).toBe('Declined');

    expect(parFrame.kind).toBe('par');
    expect(parFrame.label).toBe('Persist');
    expect(parFrame.sourceLine).toBe(8);
    expect(parFrame.dividers).toHaveLength(1);
    expect(parFrame.dividers?.[0].label).toBe('Audit');

    // Outer alt frame strictly encloses nested par frame
    expect(altFrame.x).toBeLessThan(parFrame.x);
    expect(altFrame.x + altFrame.width).toBeGreaterThan(parFrame.x + parFrame.width);
    expect(altFrame.y).toBeLessThan(parFrame.y);
    expect(altFrame.y + altFrame.height).toBeGreaterThan(parFrame.y + parFrame.height);

    // Branch-aware activations inside alt/else did not double-count to depth 2
    const api = scene.lifelines?.find((l) => l.participantId === 'API');
    expect(api?.activations).toHaveLength(2);
    expect(api?.activations.every((a) => a.depth === 1)).toBe(true);
  });

  it('is pure and deterministic across repeated invocations', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Pure',
      direction: 'TB',
      theme: 'default',
      nodes: [
        { id: 'A', label: 'A', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'B', label: 'B', kind: 'participant', sourceLine: 3, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        { kind: 'message', from: 'A', to: 'B', label: 'Hi', dashed: false, sourceLine: 4, sourceColumn: 1 },
      ],
    };

    const first = layoutSequenceDiagram(ir);
    const second = layoutSequenceDiagram(ir);

    expect(first).toEqual(second);
    expect(first).not.toBe(second);
  });
});

function compileSequenceExample(source: string) {
  const inputStream = CharStream.fromString(source);
  const lexer = new DiagramDSLLexer(inputStream);
  let lexerErrors = 0;
  lexer.removeErrorListeners();
  lexer.addErrorListener({
    syntaxError: () => {
      lexerErrors += 1;
    },
    reportAmbiguity: () => {},
    reportAttemptingFullContext: () => {},
    reportContextSensitivity: () => {},
  });

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  const tree = parser.program();
  const syntaxErrors = parser.numberOfSyntaxErrors;

  const ctx = createMockSequenceContext('sequence');
  const outputs = tree.statement().map((stmt) => {
    const seqStmt = stmt.sequenceStatement();
    if (seqStmt) {
      return handleSequenceStatement(ctx, seqStmt);
    }
    const dbDecl = stmt.databaseDecl();
    if (dbDecl) {
      return handleSequenceDatabaseDecl(ctx, dbDecl);
    }
    const trans = stmt.commonTransition();
    if (trans) {
      const ids = trans.ID();
      const arrowText = trans.getText();
      return ctx.handleTransition({
        from: ids[0]?.getText() ?? '',
        to: ids[1]?.getText() ?? '',
        dashed: arrowText.includes('-->'),
        label: trans.STRING(0)?.getText().slice(1, -1),
        line: trans.start?.line ?? 1,
        column: (trans.start?.column ?? 0) + 1,
      });
    }
    const note = stmt.noteStatement();
    if (note) {
      const raw = note.getText();
      const position: 'left of' | 'right of' | 'over' = raw.includes('over')
        ? 'over'
        : raw.includes('leftof')
          ? 'left of'
          : 'right of';
      return ctx.handleNote({
        position,
        targets: note.ID().map((t) => t.getText()),
        text: note.STRING().getText().slice(1, -1),
        line: note.start?.line ?? 1,
        column: (note.start?.column ?? 0) + 1,
      });
    }
    return EMPTY_HANDLER_OUTPUT;
  });

  const merged = mergeHandlerOutputs(outputs);
  const headerText = tree.diagramHeader().getText();
  const ir: DiagramIR = {
    diagramType: 'sequence',
    title: 'SequenceExample',
    direction: 'TB',
    theme: 'default',
    autonumber: headerText.includes('autonumber'),
    nodes: merged.nodes,
    edges: merged.edges,
    groups: merged.groups,
    sequenceItems: merged.sequenceItems,
  };

  const semanticDiagnostics = validateSequence({
    diagramIR: ir,
    symbolTable: merged.symbols,
    logicFacts: merged.facts,
  });

  const allDiagnostics = [...merged.diagnostics, ...semanticDiagnostics];
  const scene = layoutSequenceDiagram(ir);

  return {
    lexerErrors,
    syntaxErrors,
    parseTree: buildParseTree(tree, parser),
    ir,
    diagnostics: allDiagnostics,
    scene,
  };
}

describe('Sequence Examples End-to-End (Task 7)', () => {
  it('exports valid presets and error/warning demo cases conforming to ExampleCase', () => {
    expect(SEQUENCE_VALID_EXAMPLES).toHaveLength(1);
    expect(SEQUENCE_ERROR_EXAMPLES.length).toBeGreaterThanOrEqual(3);
    expect(SEQUENCE_EXAMPLES).toHaveLength(
      SEQUENCE_VALID_EXAMPLES.length + SEQUENCE_ERROR_EXAMPLES.length,
    );

    const ids = new Set<string>();
    for (const ex of SEQUENCE_EXAMPLES) {
      expect(ex.diagramType).toBe('sequence');
      expect(ex.id.length).toBeGreaterThan(0);
      expect(ex.title.length).toBeGreaterThan(0);
      expect(ex.description.length).toBeGreaterThan(0);
      expect(ex.code.trim().length).toBeGreaterThan(0);
      expect(ids.has(ex.id)).toBe(false);
      ids.add(ex.id);
    }
  });

  it('parses, validates (0 errors, 0 warnings), and lays out every valid Sequence preset cleanly', () => {
    for (const ex of SEQUENCE_VALID_EXAMPLES) {
      const res = compileSequenceExample(ex.code);
      expect(res.lexerErrors).toBe(0);
      expect(res.syntaxErrors).toBe(0);
      expect(res.parseTree.name).toBe('program');
      expect(res.diagnostics).toEqual([]);
      expect((res.scene.lifelines ?? []).length).toBeGreaterThanOrEqual(2);
      expect(res.scene.connectors.length).toBeGreaterThanOrEqual(1);
    }

    const payment = SEQUENCE_VALID_EXAMPLES.find((e) => e.id === 'sequence-payment-gateway');
    expect(payment).toBeDefined();
    const paymentRes = compileSequenceExample(payment!.code);
    expect(paymentRes.ir.autonumber).toBe(true);
    expect(paymentRes.scene.containers.some((c) => c.kind === 'alt')).toBe(true);
    expect(paymentRes.scene.containers.some((c) => c.kind === 'par')).toBe(true);
    expect(paymentRes.scene.shapes.some((s) => s.kind === 'note')).toBe(true);
  });

  it('triggers expected Rule 6 semantic errors and non-blocking warning on demo cases', () => {
    const undeclared = SEQUENCE_ERROR_EXAMPLES.find(
      (e) => e.id === 'sequence-error-undeclared',
    );
    expect(undeclared).toBeDefined();
    const undeclaredRes = compileSequenceExample(undeclared!.code);
    expect(undeclaredRes.lexerErrors).toBe(0);
    expect(undeclaredRes.syntaxErrors).toBe(0);
    expect(
      undeclaredRes.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.severity === 'error' && /undeclared/i.test(d.message),
      ),
    ).toBe(true);

    const depthZero = SEQUENCE_ERROR_EXAMPLES.find(
      (e) => e.id === 'sequence-error-deactivate-depth-0',
    );
    expect(depthZero).toBeDefined();
    const depthZeroRes = compileSequenceExample(depthZero!.code);
    expect(depthZeroRes.lexerErrors).toBe(0);
    expect(depthZeroRes.syntaxErrors).toBe(0);
    expect(
      depthZeroRes.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.severity === 'error' && /deactivate/i.test(d.message),
      ),
    ).toBe(true);

    const unclosed = SEQUENCE_ERROR_EXAMPLES.find(
      (e) => e.id === 'sequence-warning-unclosed-activation',
    );
    expect(unclosed).toBeDefined();
    const unclosedRes = compileSequenceExample(unclosed!.code);
    expect(unclosedRes.lexerErrors).toBe(0);
    expect(unclosedRes.syntaxErrors).toBe(0);
    expect(unclosedRes.diagnostics.filter((d) => d.severity === 'error')).toHaveLength(0);
    expect(
      unclosedRes.diagnostics.some(
        (d) => d.type === 'SEMANTIC' && d.severity === 'warning',
      ),
    ).toBe(true);
    expect((unclosedRes.scene.lifelines ?? []).length).toBeGreaterThanOrEqual(2);
  });

  it('rejects if-guard inside par instead of silently swallowing an and-branch (grammar ambiguity regression)', () => {
    const ambiguousCode = [
      'sequence "ParGuardAmbiguity"',
      '  participant A',
      '  participant B',
      '  par "Branch 1"',
      '    A -> B if ready',
      '  and "Branch 2"',
      '    B -> A : "ok"',
      '  end',
    ].join('\n');

    const res = compileDSL(ambiguousCode);
    expect(res.success).toBe(false);
    expect(
      res.diagnostics.some((d) => d.type === 'SYNTAX' && d.severity === 'error'),
    ).toBe(true);
  });

  it('parses valid par/and branches cleanly for both labeled and unlabeled sequence messages', () => {
    const validCode = [
      'sequence "ParValidMessages"',
      '  participant A',
      '  participant B',
      '  par "Branch 1"',
      '    A -> B',
      '  and "Branch 2"',
      '    B --> A : "ok"',
      '  end',
    ].join('\n');

    const res = compileDSL(validCode);
    expect(res.success).toBe(true);
    expect(res.diagnostics).toHaveLength(0);
    const par = res.diagramIR?.sequenceItems?.[0];
    expect(par?.kind).toBe('fragment');
    if (par?.kind === 'fragment') {
      expect(par.operator).toBe('par');
      expect(par.branches).toHaveLength(2);
      expect(par.branches[0].label).toBe('Branch 1');
      expect(par.branches[1].label).toBe('Branch 2');
    }
  });
});
