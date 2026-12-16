# Design System — CodeStrike UML-DSL IDE

<!-- impeccable:design-schema 1 -->

## Visual World: Ulm Technical Atelier

A disciplined, Braun/Ulm-inspired technical drafting instrument designed for **Operate** mode. It pairs a matte-graphite code and compiler shell with a warm-alabaster drafting canvas, using crisp `1px` hairline structural rules and reserving a single signal-orange accent strictly for active focus, active selection, and live compiler pipeline trace states.

## Palette Tokens (`src/index.css`)

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| Shell Ground | `--shell-bg` | `#181a1c` | Top navbar, editor workspace frame, inspector tab rail |
| Shell Surface | `--shell-surface` | `#1f2225` | Controls, select inputs, inspector body, editor header |
| Shell Elevated | `--shell-elevated` | `#272b2f` | Hover/active rows, count badges, active pipeline cell |
| Shell Border | `--shell-border` | `#2e3338` | 1px structural hairlines & split-pane divider |
| Shell Ink / Muted | `--shell-ink` / `--shell-muted` | `#f3f2ee` / `#9a9da3` | Primary/secondary labels on dark shell |
| Paper Ground | `--paper-bg` | `#f3f2ee` | Warm-alabaster drafting canvas & right pane background |
| Paper Surface | `--paper-surface` | `#faf9f6` | Floating canvas toolbar, Parse Tree container, empty panels |
| Paper Chrome | `--paper-chrome` | `#e7e5df` | Right-pane tab bar |
| Paper Border | `--paper-border` | `#d4d1c8` | 1px paper hairlines |
| Paper Ink / Muted | `--paper-ink` / `--paper-muted` | `#181a1c` / `#55585e` | Primary/secondary labels on drafting surface |
| Signal Accent | `--signal` | `#e04f16` | Brand mark, active tab/stage underline, `:focus-visible`, splitter drag |
| Pass / Warn / Error | `--pass-dot` / `--warn-dot` / `--err-dot` | `#22c55e` / `#f59e0b` / `#ef4444` | Pipeline stage dots & semantic status pills |

## Typography

- **UI Sans (`--font-sans`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` — fixed compact scale (`11px`–`14px`), `font-variant-numeric: tabular-nums` on all counters, zoom percentages, and line:column coordinates.
- **Code / Data Mono (`--font-mono`):** `'JetBrains Mono', 'Cascadia Code', 'Fira Code', ui-monospace, monospace` — used strictly for DSL code, diagnostics, symbol names, Prolog logic facts, AST tokens, and JSON IR.

## Layout & Signature Interaction

- **Full-bleed `100vw × 100vh` workspace** (`#root` fills viewport, zero centered card shell).
- **48px Top Bar:** Brand mark, grouped Preset/Error Demo selector, **Live Compiler Pipeline Strip** (`LEX → AST → IR → LP → SVG`) where clicking any stage focuses its corresponding view, status pill, and SVG/PNG export actions.
- **Draggable Split Workspace:** Vertical `5px` hairline splitter (`28%–72%`, double-click resets to `48%`) separating Monaco Editor + collapsible bottom Compiler Inspector (left) from the warm-alabaster Drafting Canvas / Parse Tree / Diagram IR pane (right).
- **Drafting Surface:** Subtle 20px registration dot grid on `.ide-drafting-surface`, flat floating Zoom/Pan/Reset/Export toolbar, zero `<foreignObject>`.
