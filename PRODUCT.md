# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Computer science students, compiler developers, and software engineers who write, debug, and demonstrate UML diagrams in a human-friendly DSL inside the browser. During coursework demos and active authoring, they inspect both the rendered UML diagram and compiler internals (lexical/syntax/semantic diagnostics, symbol tables, Prolog-style logic facts, ANTLR4 parse trees, and immutable Diagram IR).

## Product Purpose

CodeStrike UML-DSL Compiler lets users author 5 UML diagram domains (`flowchart`, `statechart`, `classdiagram`, `erdiagram`, `sequence`) in a semicolon-free, English-like DSL and immediately inspect compiler diagnostics, semantic knowledge bases, parse trees, and native SVG diagrams in one cohesive browser IDE. Success means zero friction between editing DSL text, inspecting compiler stages, clicking any diagram element or diagnostic to jump to its exact DSL line, and exporting crisp SVG or 2x PNG artifacts.

## Positioning

Unlike Mermaid wrappers or drag-and-drop diagramming apps, CodeStrike is a real browser-native compiler pipeline (ANTLR4 Lexer/Parser → Pure FP Handlers → Cycle-safe Logic Programming Semantic Validators → Pure Layout Engines → Native React SVG Renderer with zero external diagramming libraries and zero `<foreignObject>`).

## Operating Context

Used on desktop/laptop screens during coding sessions, debugging, and live technical demonstrations. Users switch frequently between valid presets across 5 UML domains and intentional semantic error demos, edit DSL live in Monaco Editor, inspect compiler diagnostics/symbols/logic facts/parse tree/IR, zoom/pan the live SVG canvas, click primitives or errors to jump to source lines, and export SVG or 2x PNG files.

## Capabilities and Constraints

- **Must preserve all existing functionality:**
  - Preset & Error Demo switcher covering all 5 domains (`flowchart`, `statechart`, `classdiagram`, `erdiagram`, `sequence`).
  - Live compilation status indicator (clean / warnings / errors).
  - Monaco Editor with `diagram-dsl` syntax highlighting, autocomplete snippets, squiggle diagnostic markers, and jump-to-`(line, column)`.
  - Native SVG Canvas with Zoom / Pan / Reset, click-on-shape jump-to-code, non-blocking warnings, clear blocking error screen, and untainted SVG + 2x PNG export.
  - Compiler Inspector panels: Diagnostics, searchable/filterable Symbol Table (`query`, `kind`, `scope`), Logic Facts (KB), Diagram IR (JSON), and collapsible ANTLR4 Parse Tree Viewer (Rule vs Token badges, Expand/Collapse All).
  - Collapsible and resizable workspace panels for flexible focus on either code, diagram, or compiler analysis.
- **Technical constraints:**
  - TypeScript 7 (`verbatimModuleSyntax`, `erasableSyntaxOnly`), React 19, Vite 8, Monaco Editor, Lucide React, zero external diagramming libraries, zero `<foreignObject>`.
  - Shared contracts (`src/compiler/core/ast.ts`, `src/renderer/sceneTypes.ts`, `src/generated/`) and `src/compiler/core/compiler.ts` (owned by another feature branch) must remain untouched.

## Brand Commitments

- Name: **CodeStrike UML-DSL** (browser-based UML-DSL compiler & interactive IDE).
- Voice: Precise, technical, concise engineering copy — zero marketing fluff.

## Evidence on Hand

- Live compiler modules and unit tests in `src/compiler/`, `src/renderer/`, `src/components/`, `src/examples/sequenceExamples.ts`, `tests/*.test.ts`.
- Full DSL specification in `docs/dsl-syntax.md` and shape specification in `docs/shape-mapping.md`.
- Note: `src/compiler/core/compiler.ts` is currently a Milestone 0.5 stub on this branch until cross-branch integration (Part B).

## Product Principles

1. **Tool disappears into the task:** Chrome stays quiet, legible, and dense enough for real compiler debugging without visual clutter.
2. **Bidirectional traceability:** Every diagnostic, symbol, logic fact, parse-tree node, and SVG primitive links back to its exact DSL source line.
3. **Honest compiler state:** Lexical, syntax, and semantic errors/warnings are immediately scannable; non-blocking warnings never hide the diagram.
4. **Flexible focus:** Users can comfortably split code and diagram, or collapse/resize inspector panels when presenting or authoring.
