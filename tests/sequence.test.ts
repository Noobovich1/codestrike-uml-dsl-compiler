import { describe, expect, it } from 'vitest';
import { CharStream, CommonTokenStream } from 'antlr4ng';
import { DiagramDSLLexer } from '../src/generated/DiagramDSLLexer';
import { DiagramDSLParser } from '../src/generated/DiagramDSLParser';
import { buildParseTree } from '../src/compiler/core/ParseTreeBuilder';
import {
  handleSequenceDatabaseDecl,
  handleSequenceStatement,
  mergeHandlerOutputs,
} from '../src/compiler/handlers/sequenceHandler';
import {
  EMPTY_HANDLER_OUTPUT,
  type DiagramKind,
  type HandlerContext,
  type HandlerOutput,
  type ParseTreeNode,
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
