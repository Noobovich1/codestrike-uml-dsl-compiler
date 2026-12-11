# Implementation Plan: Task 0 & Task 1 (Part A)

**Goal:** Set up `feature/sequence-renderer-ide` in an isolated worktree and implement the pure recursive `buildParseTree` AST builder with Vitest unit tests.

---

### Task 0: Isolated Branch & Baseline Verification
- **Worktree:** `.worktrees/feature-sequence-renderer-ide` on branch `feature/sequence-renderer-ide` (branched from `main`).
- **Verification commands:**
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run build`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run lint`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected:** Clean baseline (build, lint, and test pass with 0 errors).

### Task 1.1 (RED): Write Failing Unit Tests for `buildParseTree`
- **File:** `tests/sequence.test.ts`
- **Dependencies:** Task 0.
- **Tests to add:**
  1. Maps a valid `sequence` program to a `ParseTreeNode` tree with root `name: 'program'`, `kind: 'rule'`, `line: 1`, `column: 1`, and non-empty `children`.
  2. Distinguishes `'rule'` nodes (`diagramHeader`, `statement`, `participantDecl`, etc.) from `'token'` leaf nodes (`ID`, `STRING`, `'sequence'`, `'end'`, `'EOF'`), preserving `text`, 1-based `line`, and 1-based `column`.
  3. Recursively maps nested sequence blocks (`alt` / `else` / `loop` / `end`) into nested `children` arrays.
  4. Handles empty/minimal rules and syntax-error `ErrorNode` gracefully without throwing.
  5. Produces a pure immutable structure (no shared mutable references across calls).
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test -- tests/sequence.test.ts` -> FAILS (missing `buildParseTree` export).

### Task 1.2 (GREEN): Implement `buildParseTree` in `ParseTreeBuilder.ts`
- **File:** `src/compiler/core/ParseTreeBuilder.ts`
- **Dependencies:** Task 1.1.
- **Changes:**
  - Import `ErrorNode`, `ParserRuleContext`, `TerminalNode`, `Token`, and `type ParseTree` from `antlr4ng`.
  - Import `type DiagramDSLParser` from `../../generated/DiagramDSLParser`.
  - Import `type ParseTreeNode` from `./ast`.
  - Implement `resolveTokenName(tokenType: number, parser: DiagramDSLParser): string`.
  - Implement `export function buildParseTree(node: ParseTree, parser: DiagramDSLParser): ParseTreeNode`.
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test -- tests/sequence.test.ts` -> PASSES.

### Task 1.3 (VERIFY): Full Build, Lint & Test Suite
- **Commands:**
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run build`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run lint`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected:** Zero TypeScript errors, zero oxlint warnings/errors, all Vitest tests passing.
