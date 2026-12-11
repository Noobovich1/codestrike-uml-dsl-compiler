# Design: Branch-Aware Sequence Semantic Validator (Rule 6)

- **Date:** 2026-12-11
- **Branch / Worktree:** `feature/sequence-renderer-ide` (`.worktrees/feature-sequence-renderer-ide`)
- **Target File:** `src/compiler/validators/sequenceValidator.ts`
- **Test File:** `tests/sequence.test.ts`

## 1. Objective

Implement Semantic Rule 6 (`validateSequence: ValidatorFn`) for `sequence` diagrams using pure functional programming (`reduce` from `src/compiler/fp/combinators.ts`) and immutable data structures.

## 2. Requirements & Behavior

1. **Contract:** Export `validateSequence: ValidatorFn` matching `(input: ValidatorInput) => readonly CompilerDiagnostic[]`.
   - If `input.diagramIR.diagramType !== 'sequence'`, return `[]`.
   - If `input.diagramIR.sequenceItems` is empty or undefined, return `[]`.
2. **Branch-Aware Activation Balance (FP `reduce`):**
   - Maintain an immutable `ActivationState` containing:
     - `depths: Readonly<Record<string, number>>` — active nesting depth per participant.
     - `lastActivatedAt: Readonly<Record<string, { line: number; column: number }>>` — source location of the most recent `activate` per participant for accurate warning reporting.
     - `diagnostics: readonly CompilerDiagnostic[]` — accumulated diagnostics.
   - `activate`: increments `depths[participant]` by 1 and records `(sourceLine, sourceColumn)`.
   - `deactivate`:
     - If `(depths[participant] ?? 0) === 0`, emit `SEMANTIC` **`error`** at `(sourceLine, sourceColumn)` and keep depth at `0`.
     - Otherwise decrement `depths[participant]` by 1.
   - `fragment` (`alt`, `opt`, `loop`, `par`):
     - Fork the incoming `depths` and `lastActivatedAt` for each branch independently so sibling branches (e.g., `alt ... activate API ... else ... activate API ... end`) do not double-count activation depth.
     - Merge post-branch depths using per-participant `max`:
       - For `alt` with multiple branches (`branches.length > 1`) and `par`: merge across all evaluated branches.
       - For `opt`, `loop`, and single-branch `alt` (where the body may execute 0 times): merge the incoming pre-fragment state together with the evaluated branch state so neither an unclosed activation nor a branch-only deactivation is lost.
   - **End-of-Sequence Check:** For every participant with `depth > 0` after reducing all top-level items, emit a `SEMANTIC` **`warning`** (non-blocking) at its recorded `lastActivatedAt` position.
3. **Post-Pass Undeclared Participant Check:**
   - Collect `declaredParticipants: ReadonlySet<string>` from:
     - `diagramIR.nodes` (with `kind` in `actor | participant | boundary | control | database`),
     - `symbolTable` (with `kind` in `actor | participant | boundary | control | database`),
     - `logicFacts` (with `predicate === 'participant'`).
   - Recursively traverse all `sequenceItems` (including nested fragment branches) using FP `reduce`:
     - `message`: check `from` and `to` (deduplicated for self-messages `A -> A`).
     - `activate` / `deactivate`: check `participant`.
     - `note`: check each unique target in `targets`.
   - Emit `SEMANTIC` **`error`** at `(item.sourceLine, item.sourceColumn)` for each undeclared participant reference.
4. **Output Ordering:** Combine activation and undeclared-participant diagnostics sorted stably by `(line, column)`.

## 3. Non-Functional Constraints

- Pure functions, no mutation of inputs or shared state.
- Strict TypeScript compliance: `import type` for type-only imports (`verbatimModuleSyntax`), no `enum` or parameter properties (`erasableSyntaxOnly`).
- Zero changes to shared contracts (`src/compiler/core/ast.ts`, `src/renderer/sceneTypes.ts`).
