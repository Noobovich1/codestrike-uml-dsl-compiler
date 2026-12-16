import {
  ErrorNode,
  ParserRuleContext,
  TerminalNode,
  Token,
  type ParseTree,
} from 'antlr4ng';
import type { DiagramDSLParser } from '../../generated/DiagramDSLParser';
import type { ParseTreeNode } from './ast';

function resolveTokenName(tokenType: number, parser: DiagramDSLParser): string {
  if (tokenType === Token.EOF) {
    return 'EOF';
  }
  return (
    parser.vocabulary.getSymbolicName(tokenType) ??
    parser.vocabulary.getLiteralName(tokenType) ??
    'TOKEN'
  );
}

/**
 * Purely and recursively maps an ANTLR4 `ParseTree` (`ParserRuleContext` or
 * `TerminalNode`) into an immutable `ParseTreeNode` tree for AST/ParseTree UI inspection.
 */
export function buildParseTree(
  node: ParseTree,
  parser: DiagramDSLParser,
): ParseTreeNode {
  if (node instanceof TerminalNode) {
    const { symbol } = node;
    const name =
      node instanceof ErrorNode
        ? 'ERROR'
        : resolveTokenName(symbol.type, parser);
    return {
      name,
      kind: 'token',
      text: node.getText(),
      line: symbol.line,
      column: symbol.column + 1,
      children: [],
    };
  }

  if (node instanceof ParserRuleContext) {
    const ruleName = parser.ruleNames[node.ruleIndex] ?? `rule_${node.ruleIndex}`;
    const startToken = node.start;
    return {
      name: ruleName,
      kind: 'rule',
      text: node.getText(),
      line: startToken?.line,
      column: startToken !== null ? startToken.column + 1 : undefined,
      children: node.children.map((child) => buildParseTree(child, parser)),
    };
  }

  return {
    name: 'UNKNOWN',
    kind: 'token',
    text: node.getText(),
    children: [],
  };
}
