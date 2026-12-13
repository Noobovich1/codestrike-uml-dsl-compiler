# Implementation Plan: Task 4 — Sequence Timeline Layout Engine

- **Date:** 2026-12-13
- **Design Doc:** `docs/superpowers/specs/2026-12-13-sequence-layout-design.md`
- **Worktree:** `.worktrees/feature-sequence-renderer-ide` (branch `feature/sequence-renderer-ide`)

## Task Breakdown

### Step 1: Write Failing Unit Tests (TDD RED)
- **File:** `tests/sequence.test.ts`
- **Changes:** Add `describe('sequenceLayout (Task 4)', ...)` importing `layoutSequenceDiagram` from `../src/renderer/layout/sequenceLayout`, covering:
  1. Participant columns & lifelines: preserves order, role (`actor`, `participant`, `boundary`, `control`, `database`), strictly increasing X coordinates, `topY < bottomY`, `theme`, `sourceLine`, `sourceColumn`.
  2. Messages: solid vs dashed connectors, sequential increasing Y coordinates, autonumbering (`1.`, `2.`, ...) when `ir.autonumber === true`, and self-message 4-point orthogonal loop (`from === to`).
  3. Activation bars: nested depth (`depth: 1`, `depth: 2`), `startY < endY`, `sourceLine` preserved, branch-aware activations inside `alt`/`else` without double-counting depth, and unclosed top-level activations extending to `bottomY`.
  4. Note boxes: `left of` (with left-edge shift normalization so `x > 0`), `right of`, single-lifeline `over`, and multi-lifeline `over` spanning both lifelines.
  5. Nested fragment frames: `alt`/`else` and `par`/`and` emit `SceneContainer` with `dividers`, parent container strictly encloses nested child container (`parent.x < child.x`, `parent.x + parent.width > child.x + child.width`, `parent.y < child.y`, `parent.y + parent.height > child.y + child.height`), and `sourceLine` is preserved on all primitives.
  6. Purity & determinism: calling `layoutSequenceDiagram(ir)` twice returns deeply equal fresh `SceneGraph` objects without mutating `ir`.
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected Result:** New tests fail because `layoutSequenceDiagram` is not yet implemented.

### Step 2: Implement `sequenceLayout.ts` (TDD GREEN)
- **File:** `src/renderer/layout/sequenceLayout.ts`
- **Changes:**
  - Export `layoutSequenceDiagram(ir: DiagramIR): SceneGraph`.
  - Pure helpers: `resolveParticipants`, `layoutItems`, `layoutFragment`, `collectReferencedXs`, `normalizeHorizontalBounds`.
  - Use FP `reduce` from `../../compiler/fp/combinators` for timeline item folding.
- **Verification:** `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected Result:** All tests pass.

### Step 3: Refactor & Full Verification
- **Verification:**
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run build`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide run lint`
  - `rtk npm --prefix .worktrees/feature-sequence-renderer-ide test`
- **Expected Result:** 0 TypeScript errors, 0 lint errors, all tests passing, no temporary test files.
