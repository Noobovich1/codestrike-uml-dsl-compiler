# Design: Sequence Timeline Layout Engine

- **Date:** 2026-12-13
- **Branch / Worktree:** `feature/sequence-renderer-ide` (`.worktrees/feature-sequence-renderer-ide`)
- **Target File:** `src/renderer/layout/sequenceLayout.ts`
- **Test File:** `tests/sequence.test.ts`

## 1. Objective

Implement a pure functional timeline layout engine `layoutSequenceDiagram(ir: DiagramIR): SceneGraph` that transforms a `DiagramIR` for `sequence` diagrams into an immutable `SceneGraph` conforming to `src/renderer/sceneTypes.ts`, preserving `sourceLine` and `sourceColumn` on every rendered primitive for click-to-code navigation.

## 2. Layout Architecture

### 2.1 Participant Columns & Lifelines (`SceneLifeline`)
- Preserve declaration order from `ir.nodes` (with graceful fallback to participants referenced in `sequenceItems` if `ir.nodes` is empty).
- Compute deterministic column widths from label length (`max(120, label.length * 8 + 36)`) with `80px` inter-column gap.
- Emit one `SceneLifeline` per participant with `id`, `participantId`, `label`, `role`, `x`, `topY`, `bottomY`, `activations`, `sourceLine`, `sourceColumn`.

### 2.2 Timeline Traversal (Pure FP)
Traverse `ir.sequenceItems` sequentially top-to-bottom tracking immutable `LayoutState` (`currentY`, `messageCount`, `nextId`, `openActivations`, `completedActivations`, `shapes`, `connectors`, `containers`):

1. **Messages (`SceneConnector`):**
   - Solid (`->`, `endMarker: 'solid-arrow'`) and dashed (`-->`, `endMarker: 'open-arrow'`).
   - Autonumbering: when `ir.autonumber === true`, prefix message labels with `1.`, `2.`, ... monotonically across top-level and nested fragments.
   - Normal messages: 2-point horizontal segment `[{ x: fromX, y }, { x: toX, y }]` with centered `labelPosition`.
   - Self-messages (`from === to`): 4-point orthogonal right-hand loop (`loopWidth = 44`, `loopHeight = 30`) with `metadata: { selfMessage: true }`.
2. **Activation Bars (`SceneActivationBar`):**
   - Stack-based per-participant nesting (`depth = 1, 2, ...`).
   - Branch-aware forking inside fragments (`alt`/`else`, `opt`, `loop`, `par`/`and`): branch-local unclosed activations close at branch bottom so sibling branches never double-count depth; activations opened before a fragment remain open across it.
   - Top-level unclosed activations (warning-only) close cleanly at `bottomY`.
3. **Notes (`SceneShape`, `kind: 'note'`):**
   - Support `left of`, `right of`, and `over` (single or multiple lifelines).
   - Multi-lifeline `over` notes span from the leftmost to rightmost referenced lifeline with padding.
4. **Nested Fragment Frames (`SceneContainer`):**
   - Support `alt`/`else`, `par`/`and`, `loop`, `opt` with arbitrary nesting.
   - Emit `dividers: SceneContainerDivider[]` for `else` / `and` branches.
   - Compute horizontal bounds enclosing both referenced lifelines and any nested child containers (`12px` nesting margin) so parent frames strictly enclose child frames; emit parent before children for proper SVG paint order.

### 2.3 Normalization & Bounds
- Compute `minX` across all lifelines, shapes, connectors, and containers; if `minX < CANVAS_PADDING_X`, shift all X coordinates right so no primitive (such as `note left of` the first lifeline) clips off the left edge.
- Compute final `width` and `height` with canvas padding.

## 3. Non-Functional Constraints
- Pure function, immutable inputs/outputs.
- Strict TypeScript (`erasableSyntaxOnly`, `verbatimModuleSyntax` with `import type`).
- Zero edits to `src/renderer/sceneTypes.ts` or `src/compiler/core/ast.ts`.
