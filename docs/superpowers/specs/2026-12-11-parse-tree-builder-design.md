# Design: Task 0 & Task 1 (Part A) — Branch Setup & Recursive AST Builder

**Date:** 2026-12-11
**Branch:** `feature/sequence-renderer-ide`
**Scope:** Task 0 (branch & isolated worktree setup) and Task 1 (`src/compiler/core/ParseTreeBuilder.ts` + unit tests in `tests/sequence.test.ts`).

---

## 1. Context & Constraints

- **Contracts (`src/compiler/core/ast.ts`):** Must remain unchanged. `ParseTreeNode` is:
  ```ts
  export interface ParseTreeNode {
    readonly name: string;
    readonly kind: 'rule' | 'token';
    readonly text?: string;
    readonly line?: number;
    readonly column?: number;
    readonly children: readonly ParseTreeNode[];
  }
  ```
- **TypeScript Rules (`tsconfig.app.json`):** `erasableSyntaxOnly: true`, `verbatimModuleSyntax: true` (`import type` for type-only imports).
- **Pure FP Core:** No shared mutable state; `buildParseTree` is a pure recursive function producing immutable `ParseTreeNode` trees.

## 2. Design Decisions

### 2.1 Function Signature
```ts
export function buildParseTree(
  node: ParseTree,
  parser: DiagramDSLParser,
): ParseTreeNode
```
- Accepts any ANTLR4 `ParseTree` (typically `ProgramContext`) and the `DiagramDSLParser` instance (for `parser.ruleNames` and `parser.vocabulary`).
- Kept independent of `compiler.ts` (Part B will wire `buildParseTree(tree, parser)` into `compileDSL`).

### 2.2 Node Mapping Rules
1. **`ErrorNode`** (checked before `TerminalNode` since `ErrorNode extends TerminalNode`):
   - `kind: 'token'`
   - `name: 'ERROR'`
   - `text: node.getText()`
   - `line: node.symbol.line`
   - `column: node.symbol.column + 1` (1-based, matching `CompilerDiagnostic` in `compiler.ts`)
   - `children: []`
2. **`TerminalNode`**:
   - `kind: 'token'`
   - `name`: `resolveTokenName(node.symbol.type, parser)` — uses `parser.vocabulary.getSymbolicName(type)`, then `parser.vocabulary.getLiteralName(type)`, then `'EOF'` when `type === Token.EOF`, else `'TOKEN'`.
   - `text: node.getText()`
   - `line: node.symbol.line`
   - `column: node.symbol.column + 1`
   - `children: []`
3. **`ParserRuleContext`**:
   - `kind: 'rule'`
   - `name`: `parser.ruleNames[node.ruleIndex] ?? \`rule_\${node.ruleIndex}\``
   - `text: node.getText()`
   - `line: node.start?.line`
   - `column: node.start !== null ? node.start.column + 1 : undefined`
   - `children: node.children.map((child) => buildParseTree(child, parser))`
4. **Fallback (`ParseTree`)**:
   - `kind: 'token'`, `name: 'UNKNOWN'`, `text: node.getText()`, `children: []`.

## 3. Assumptions
- Column numbers in `ParseTreeNode` are 1-based (`token.column + 1`), consistent with `CompilerDiagnostic` in `compiler.ts` and Monaco editor columns.
- `EOF` terminal nodes are preserved in `children` as `{ name: 'EOF', kind: 'token', text: '<EOF>', ... }` so the tree faithfully mirrors ANTLR4's parse tree.
- `compiler.ts` is NOT modified in this task (per `anh-gia-task-plan.md` Part B, wiring `compiler.ts` waits for `feature/compiler-lp-oop-er`).
