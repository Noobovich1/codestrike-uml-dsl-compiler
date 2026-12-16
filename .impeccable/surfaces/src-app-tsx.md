---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/index.css","src/components/Navbar.tsx","src/components/DiagnosticsAndSymbols.tsx","src/components/ParseTreeViewer.tsx","src/renderer/SvgDiagramCanvas.tsx"]
---

# Surface Brief — CodeStrike UML-DSL IDE (`src/App.tsx`)

- **Scope:** Full-viewport browser Compiler IDE (`src/App.tsx`, `src/index.css`, `src/components/*`, `src/renderer/SvgDiagramCanvas.tsx`)
- **Mode:** Operate (code-led)

## Direction contract

**THESIS:** CodeStrike UML-DSL IDE is a disciplined Ulm/Braun technical drafting instrument — refusing generic dark-slate neon-cyan VS Code clones and flat Notion-gray boxes by pairing a matte-graphite code shell with a warm-alabaster drafting canvas and a live clickable compiler pipeline strip.

**OWN-WORLD:** Matte graphite shell (`#181a1c` / `#1f2225` / `#2e3338` hairlines) for editor & compiler chrome; warm alabaster drafting surface (`#f3f2ee` / `#faf9f6` / `#d5d2c9` hairlines) for the SVG canvas and AST inspection; Braun signal-orange (`#e04f16`) reserved strictly for active focus, trace selection, and active pipeline state; semantic green/amber/crimson for compile status; workhorse grotesk sans + tabular-nums + monospace strictly for code/AST/facts.

**STORY:** A student or engineer opens the IDE, immediately sees the live compiler pipeline state (`LEX → PARSE → IR → LP → SVG`), edits DSL in Monaco with instant markers, inspects Diagnostics/Symbols/Logic Facts/Parse Tree/IR with click-to-line traceability, and resizes or collapses panes to focus on coding or presenting SVG diagrams.

**FIRST VIEWPORT:** Full-bleed `100vw × 100vh` workspace (no centered max-width box): 48px matte-graphite top bar with brand mark, grouped Preset/Error Demo selector, Live Compiler Pipeline Strip, status pill, and SVG/PNG export actions; below, a draggable split workspace with Monaco Editor + collapsible bottom Compiler Inspector on the left and the warm-alabaster SVG Drafting Canvas / Parse Tree / Diagram IR tabs on the right.

**FORM:** Ulm Technical Atelier (Candidate 5 of 7), `seed:e3767ab0a46fd443`. Raises kept: flat chrome-free active states (from Metro), right-aligned tabular line/column coordinates (from Cassette J-Card), strict 1px hairline cell alignment (from Crouwel), and informative empty/filter states (from Character Goods).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
