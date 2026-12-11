# Implementation Plan: Task 3 — Branch-Aware Sequence Semantic Validator (Rule 6)

- **Date:** 2026-12-11
- **Design Doc:** `docs/superpowers/specs/2026-12-11-sequence-validator-design.md`
- **Worktree:** `.worktrees/feature-sequence-renderer-ide` (branch `feature/sequence-renderer-ide`)

## Task Breakdown

### Step 1: Write Failing Unit Tests (TDD RED)
- **File:** `tests/sequence.test.ts`
- **Changes:** Add a `describe('sequenceValidator — Rule 6 (Task 3)', ...)` suite importing `validateSequence` from `../src/compiler/validators/sequenceValidator`, covering:
  1. Non-sequence diagrams return `[]`.
  2. Valid balanced activations (including re-entrant/nested `activate` depth 2) return `[]`.
  3. `deactivate` at depth `0` emits `SEMANTIC` `error` with exact `(line, column)`.
  4. Unclosed `activate` at end of sequence emits `SEMANTIC` `warning` (never blocking) with source location of the unclosed `activate`.
  5. Branch-aware `alt`/`else`: `alt ... activate API ... else ... activate API ... end` followed by single `deactivate API` succeeds without double-counting; `deactivate API` inside `else` when only `alt` activated emits `SEMANTIC` `error`.
  6. `opt` and `loop` fragments: unclosed activation inside `opt` emits `warning`; balanced `activate`/`deactivate` inside `opt`/`loop` returns `[]`; `deactivate` at depth 0 inside `opt`/`loop` emits `error`.
  7. `par`/`and` fragments: sibling parallel branches fork depth maps cleanly and report unclosed activations or depth-0 deactivations accurately.
  8. Post-pass undeclared participant check: reports `SEMANTIC` `error` for undeclared participants in `message` (`from`/`to`, deduplicated for self-messages), `activate`, `deactivate`, and `note` (`over`/`left of`/`right of`), including inside nested fragments; supports forward declarations.
  9. End-to-end integration test parsing DSL through `sequenceHandler` into `validateSequence`.
- **Verification:** `rtk npx --prefix .worktrees/feature-sequence-renderer-ide vitest run tests/sequence.test.ts`
- **Expected Result:** Tests fail because `validateSequence` is not yet implemented.

### Step 2: Implement `sequenceValidator.ts` (TDD GREEN)
- **File:** `src/compiler/validators/sequenceValidator.ts`
- **Changes:**
  - Export `validateSequence: ValidatorFn`.
  - Implement pure helper `collectDeclaredParticipants(input)` from `diagramIR.nodes`, `symbolTable`, and `logicFacts`.
  - Implement pure branch-aware activation reducer `validateActivations(items)` using `reduce` from `../fp/combinators` with immutable `DepthMap`, `lastActivatedAt` tracking, and `mergeBranchStates` (per-participant `max`).
  - Implement pure post-pass `validateParticipants(items, declared)` using `reduce` recursively across all `IRSequenceItem` variants.
  - Combine and stably sort diagnostics by `(line, column)`.
- **Verification:** `rtk npx --prefix .worktrees/feature-sequence-renderer-ide vitest run tests/sequence.test.ts`
- **Expected Result:** All tests in `tests/sequence.test.ts` pass.

### Step 3: Refactor, Update Checklist, and Full Verification
- **Files:** `src/compiler/validators/sequenceValidator.ts`, `docs/supperpowers/anh-gia-task-plan.md` (if appropriate — check whether task plan is on `main` or worktree).
- **Verification:**
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run build`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run lint`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected Result:** 0 TypeScript errors, 0 lint errors, all tests green, no temporary files left behind.
