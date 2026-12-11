# Implementation Plan: Task 2 (Part A) — Pure FP Sequence Handler

**Goal:** Implement pure FP `sequenceHandler.ts` handling `participantDecl`, `databaseDecl`, `activationStmt`, `loopBlock`, `optBlock`, `altBlock`/`elseBranch`, `parBlock`/`andBranch`, and `sequenceInnerStatement` with `checkDomain` and `HandlerContext` delegation.

---

### Task 2.1 (RED): Add Failing Unit Tests for `sequenceHandler`
- **File:** `tests/sequence.test.ts`
- **Tests to add:**
  1. `participantDecl` (`actor`, `participant`, `boundary`, `control` with/without alias) and `databaseDecl` emit `IRNode`, `SymbolEntry`, and `LogicFact` (`participant(Name, Role)`).
  2. `activationStmt` emits `IRSequenceActivation` (`activate` / `deactivate`).
  3. `sequenceInnerStatement` delegates `commonTransition` (`->` / `-->`) to `ctx.handleTransition` and `noteStatement` (`left of` / `right of` / `over`) to `ctx.handleNote`.
  4. Nested `loopBlock`, `optBlock`, `altBlock` + `elseBranch`, and `parBlock` + `andBranch` emit nested `IRSequenceFragment` structures.
  5. `checkDomain(['sequence'], ...)` emits `SEMANTIC` error when sequence constructs are used in non-sequence diagrams (e.g., `flowchart`).
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test -- tests/sequence.test.ts` -> FAILS (module `sequenceHandler.ts` is empty).

### Task 2.2 (GREEN): Implement `sequenceHandler.ts`
- **File:** `src/compiler/handlers/sequenceHandler.ts`
- **Changes:**
  - Implement pure helpers: `cleanString`, `tokenPos`, `normalizeNotePosition`, `mergeHandlerOutputs`.
  - Implement `handleSequenceDatabaseDecl`, `handleSequenceStatement`, `handleSequenceInnerStatement`, and private block/statement handlers.
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test -- tests/sequence.test.ts` -> PASSES.

### Task 2.3 (VERIFY): Build, Lint & Full Test Suite
- **Commands:**
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run build`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run lint`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected:** 0 TS errors, 0 oxlint errors, all Vitest tests passing.
