import { describe, expect, it } from 'vitest';
import { CharStream, CommonTokenStream } from 'antlr4ng';
import { DiagramDSLLexer } from '../src/generated/DiagramDSLLexer';
import { DiagramDSLParser } from '../src/generated/DiagramDSLParser';
import { buildParseTree } from '../src/compiler/core/ParseTreeBuilder';
import type { ParseTreeNode } from '../src/compiler/core/ast';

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
