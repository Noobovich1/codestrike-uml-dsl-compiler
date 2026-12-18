<div align="center">

# CodeStrike UML-DSL Compiler

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Cloudflare%20Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://uml-dsl-compiler.phamsonggiakhanh2.workers.dev/)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![ANTLR4](https://img.shields.io/badge/ANTLR4-antlr4ng-D93831?style=flat-square)
![Vitest](https://img.shields.io/badge/Tests-131%20passing-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Native SVG](https://img.shields.io/badge/Renderer-Native%20SVG-FFB13B?style=flat-square&logo=svg&logoColor=black)

</div>

A browser-based compiler and interactive IDE for a human-friendly UML DSL supporting **5 UML diagram domains** (`flowchart`, `statechart`, `classdiagram`, `erdiagram`, `sequence`).

**Live Demo:** https://uml-dsl-compiler.phamsonggiakhanh2.workers.dev/

Built with a full, decoupled compiler pipeline — **ANTLR4** modular grammar, **Functional Programming (FP)** & cycle-safe **Logic Programming (LP)** semantic analysis, **custom layout engines**, and a **native React SVG renderer** with **zero external diagramming libraries** (no Mermaid, no `<foreignObject>`).

**Project Flow:** `DSL Source` → `ANTLR4 Lexer/Parser` → `ParseTree (AST)` → `Pure Handlers (DiagramIR + Symbols + LogicFacts)` → `FP/LP Semantic Validators` → `Custom Layout Engine (SceneGraph)` → `Native React SVG`

---

## Key Features

### 5 UML Domains with Human-Friendly DSL
- **Flowchart (`flowchart`)**: `start`, `stop`, `step`, `decide`, `input`, `database`, `subroutine`, `circle`, `group ... end`, conditional branches `-[branch]->`, and inline `style`.
- **State Machine (`statechart`)**: `initial`, `final`, `state` (with `entry`/`exit`/`do` actions), `composite ... end`, pseudo-states (`history`, `choice`, `fork`, `join`), natural guard expressions (`and`, `or`, `not`, comparisons, arithmetic), and `note`.
- **Class Diagram (`classdiagram`)**: `package ... end`, `class`, `abstract class`, `interface`, `enum`, generics `<T>`, visibility (`public`/`private`/`protected`/`package`), and relationships (`extends`, `implements`, `contains`, `aggregates`, `associates`, `depends`).
- **ER Diagram (`erdiagram`)**: `entity ... end`, typed attributes with constraints (`primary`, `ref Entity.attr`, `unique`, `required`, `auto`, `default`), and cardinality relations (`1-1`, `1-N`, `1-0..N`, `N-M`).
- **Sequence Diagram (`sequence`)**: `actor`, `participant`, `boundary`, `control`, `database`, `autonumber`, synchronous `->` & return `-->` messages, `activate`/`deactivate`, combined fragments (`alt`/`else`, `par`/`and`, `loop`, `opt`), and `note left/right/over`.

> Semicolon-free, brace-free, indentation-insensitive English-like syntax where every nested block closes cleanly with `end`.

### Layered Compiler & FP/LP Semantic Engine
- **Modular ANTLR4 Grammar**: 8 domain-modular `.g4` files compiled to TypeScript Lexer/Parser/Visitor via `antlr4ng`.
- **Structured Diagnostics**: Separates `LEXICAL`, `SYNTAX`, and `SEMANTIC` diagnostics with `error` / `warning` severity and exact `(line, column, endColumn)` ranges.
- **Safe Short-Circuiting**: Semantic validation and layout passes short-circuit on blocking lexical/syntax errors while preserving `parseTreeRoot` for inspection.
- **Non-Blocking Warnings**: Warnings (unreachable/isolated nodes, unclosed activations) never block SVG rendering.
- **Prolog-Style Logic Engine**: Facts, Horn Rules, Unification, Backtracking, and cycle-safe Tabling (`visitedGoals`) so transitive queries always terminate even on cyclic graphs.

### Interactive Browser IDE & Native SVG Renderer
- **Monaco Editor**: Custom `diagram-dsl` syntax highlighting, autocomplete snippets, live diagnostic squiggles, and jump-to-`(line, column)`.
- **Native SVG Canvas**: 5 built-in themes (`default`, `neutral`, `dark`, `forest`, `base`), Zoom / Pan / Reset, and click-on-shape jump-to-code via preserved `sourceLine` metadata.
- **Compiler Inspector**:
  - **Diagnostics**: Phase-tagged errors/warnings with click-to-jump navigation.
  - **Symbol Table**: Searchable and filterable by name, `kind`, and `scope`.
  - **Logic Facts (KB)**: Live view of all inferred Prolog facts.
  - **Parse Tree Viewer**: Collapsible ANTLR4 parse tree with Rule/Token badges.
  - **Diagram IR (JSON)**: Inspect the immutable Intermediate Representation.
- **Presets & Local Drafts**: Valid presets and intentional semantic error demos across all 5 domains, with automatic `localStorage` draft persistence.
- **Export**: Download standalone **SVG** or crisp **2x PNG** images.

---

## Architecture & Pipeline

Compiler stages, layout engines, and UI components are strictly decoupled through immutable `DiagramIR` and `SceneGraph` contracts:

```mermaid
flowchart TD
    A["DSL Source (Monaco Editor)"] --> B["ANTLR4 Lexer & Parser (src/grammar/*.g4)"]
    B --> C["ParseTreeBuilder (Immutable AST)"]
    C --> D{"Lexical / Syntax Errors?"}

    D -- "Yes" --> E["Short-Circuit: Diagnostics + Parse Tree"]
    D -- "No" --> F["Pure Domain Handlers (DiagramIR + Symbols + LogicFacts)"]

    F --> G["FP & LP Semantic Validators (Rules 1-6 + Cycle-Safe Tabling)"]
    G --> H{"Blocking Semantic Errors?"}

    H -- "Yes" --> I["Error View + Diagnostics / Symbols / Logic KB"]
    H -- "No (or Warnings)" --> J["Custom Layout Engines (graphLayout / sequenceLayout -> SceneGraph)"]

    J --> K["Native React SVG Renderer (SvgDiagramCanvas + SVG / 2x PNG Export)"]
```

---

## Tech Stack

| Layer | Technology / Version |
| --- | --- |
| Language | TypeScript `~7.0` (`erasableSyntaxOnly`, `verbatimModuleSyntax`) |
| UI Framework | React `19`, Lucide React |
| Build Tool | Vite `8` |
| Parser Generator | ANTLR4 (`antlr4ng ^3.0`, `antlr4ng-cli ^2.0`) |
| Code Editor | Monaco Editor (`@monaco-editor/react ^4.7`) |
| Testing & Linting | Vitest `5`, Oxlint `1.90` |
| Diagram Rendering | Custom Layout Engines + Native React `<svg>` (zero external diagramming libs) |

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20` and **npm**
- **Java (JRE/JDK)** *(only required when editing `src/grammar/*.g4` and running `npm run antlr`)*

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server (Vite HMR)
npm run dev

# 3. Regenerate ANTLR4 Lexer/Parser/Visitor into src/generated/ (after grammar edits)
npm run antlr

# 4. Run all Vitest unit tests
npm test

# 5. Run a single test file
npx vitest run tests/graph.test.ts

# 6. Run Oxlint
npm run lint

# 7. Type-check (tsc -b) and build for production
npm run build

# 8. Preview the production build locally
npm run preview
```

---

## Semantic Validation Rules (Rules 1–6)

| Rule | Domain | Engine | Severity | Description |
| --- | --- | --- | --- | --- |
| **Rule 1** | `classdiagram` | LP (transitive inference) | `error` | Verifies classes implement all methods required by implemented interfaces (including multi-level `extends` / `implements` chains). |
| **Rule 2** | `erdiagram` | LP + Symbol Table | `error` | Ensures every foreign key (`ref Entity.attr`) resolves to an existing entity and attribute. |
| **Rule 3** | `classdiagram` | LP (cycle-safe tabling) | `error` | Detects inheritance cycles (`A extends B extends A`) and validates inheritance kind compatibility. |
| **Rule 4** | `flowchart` | FP | `error` / `warning` | Checks that `decide` nodes have valid outgoing branch conditions (e.g. `-[yes]->`, `-[no]->`) without duplicate branches. |
| **Rule 5** | `flowchart`, `statechart` | LP (tabling) + FP | `warning` | Detects unreachable and isolated nodes safely even in cyclic graphs. |
| **Rule 6** | `sequence` | FP (branch-aware) | `error` / `warning` | Validates declared participants and branch-aware `activate`/`deactivate` balance across `alt`/`else`/`opt`/`par`/`loop`. |

---

## DSL Quick Examples

<details>
<summary><b>1. Flowchart</b></summary>

```text
flowchart "LoginCheck" TB theme dark
  start Start "Open App"
  input Creds "Enter Email & Password"

  group Auth "Auth Service"
    decide Check "Valid Password?"
    step Home "Open Dashboard" style fill "#bbf", stroke "#333"
    stop Error "Show Error"
  end

  Start -> Creds
  Creds -> Check
  Check -[yes]-> Home : "Success"
  Check -[no]-> Error : "Denied"
```

</details>

<details>
<summary><b>2. State Machine</b></summary>

```text
statechart "OrderLifecycle" TB
  initial Idle "Idle / Cart"
  state Paid
    entry "chargeCard()"
    exit "logTransaction()"
  end

  composite Fulfillment "Fulfillment"
    history LastStep
    state Packing
    state Shipped
    Packing -> Shipped : "dispatched"
  end

  choice CheckStock
  final Cancelled

  Idle -> Paid if total > 0 and verified == true : "checkout" do "sendReceipt()"
  Paid -> CheckStock : "verify"
  CheckStock -> Fulfillment if inStock == true : "available"
  CheckStock -> Cancelled if inStock == false : "out of stock"
  note right of Paid : "Payment verified via gateway"
```

</details>

<details>
<summary><b>3. Class Diagram</b></summary>

```text
classdiagram "ECommerceDomain"
  package Core
    interface Auditable
      public getCreatedAt(): DateTime
    end

    abstract class BaseUser implements Auditable
      protected id: String
      public getCreatedAt(): DateTime
    end

    class Customer<T> extends BaseUser
      private email: String
      public orders: List<Order>
      public login(password: String): Boolean
    end

    class Order
      public total: Float
      public status: OrderStatus
    end

    enum OrderStatus: PENDING, PAID, SHIPPED
  end

  Customer "1" contains "0..*" Order : "places"
```

</details>

<details>
<summary><b>4. ER Diagram</b></summary>

```text
erdiagram "StoreSchema"
  entity Customer "Customer Account"
    id: int primary auto "Primary Key"
    email: varchar(100) unique required
    is_active: boolean default true
  end

  entity Order
    id: int primary auto
    customer_id: int required ref Customer.id
    total: decimal(10, 2) required
  end

  Customer 1-N Order : "places"
```

</details>

<details>
<summary><b>5. Sequence Diagram</b></summary>

```text
sequence "PaymentGateway" autonumber
  actor Client "Web Client"
  participant API "API Gateway"
  database DB "Orders DB"

  Client -> API : "POST /checkout"
  activate API

  alt "Approved"
    API -> DB : "INSERT order"
    activate DB
    DB --> API : "201 Created"
    deactivate DB
    API --> Client : "200 OK"
  else "Declined"
    API --> Client : "402 Payment Required"
  end

  deactivate API
```

</details>

---

## Project Structure

```text
codestrike-uml-dsl-compiler/
├── docs/                          # Architecture, DSL syntax spec, project plan & SVG shape mapping
├── src/
│   ├── grammar/                   # 8 modular ANTLR4 .g4 files (DiagramDSL.g4 + 7 domain modules)
│   ├── generated/                 # Auto-generated ANTLR4 TypeScript files (do not edit manually)
│   ├── compiler/
│   │   ├── core/                  # ast.ts, compiler.ts, SymbolTable.ts, SyntaxErrorListener.ts, ParseTreeBuilder.ts
│   │   ├── fp/                    # combinators.ts (pipe, compose, curry, whenNoSyntaxErrors, checkDomain, ...)
│   │   ├── logic/                 # logicEngine.ts (Facts, Horn Rules, Unification, Backtracking, Tabling)
│   │   ├── handlers/              # Pure domain handlers: state, flowchart, class, er, sequence
│   │   └── validators/            # Semantic validators: graphValidator, oopErValidator, sequenceValidator
│   ├── renderer/
│   │   ├── layout/                # graphLayout.ts (layered), sequenceLayout.ts (timeline)
│   │   ├── shapes/                # Native SVG UML primitives, markers, themes
│   │   ├── sceneTypes.ts          # Immutable SceneGraph contracts
│   │   ├── SvgDiagramCanvas.tsx   # Interactive SVG canvas (Zoom/Pan/Reset, click-to-code)
│   │   ├── svgExport.ts           # Standalone SVG & 2x PNG export
│   │   └── viewport.ts            # Viewport pan/zoom/fit helpers
│   ├── components/                # IDE UI: Navbar, EditorPanel, monacoDslLanguage, DiagnosticsAndSymbols, ParseTreeViewer
│   └── examples/                  # Valid presets & semantic error demos for all 5 domains
├── tests/                         # Vitest unit test suites (6 files, 131 tests)
│   ├── graph.test.ts              # Grammar, Rules 4–5 & graphLayout
│   ├── lp-oop-er.test.ts          # Cycle-safe LP engine, FP combinators & Rules 1–3
│   ├── sequence.test.ts           # Branch-aware Rule 6 & sequenceLayout
│   ├── layout-overlaps.test.ts    # Geometry spacing & overlap checks
│   ├── renderer.test.ts           # SVG shape mapping, themes & export
│   └── ide.test.ts                # IDE helpers & preset validation
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .oxlintrc.json
```

---

## Testing

Run the full test suite (6 suites, 131 tests):

```bash
npm test
```

- `tests/graph.test.ts` — Grammar, Flowchart/State handlers, Rules 4–5, and `graphLayout`.
- `tests/lp-oop-er.test.ts` — Cycle-safe Logic Engine (tabling), FP combinators, and Rules 1–3.
- `tests/sequence.test.ts` — Sequence handler, branch-aware Rule 6, and `sequenceLayout`.
- `tests/layout-overlaps.test.ts` — Layout geometry and overlap prevention checks.
- `tests/renderer.test.ts` — Native SVG primitives, themes, and SVG export.
- `tests/ide.test.ts` — IDE utilities and example presets.

---

## Documentation

- [docs/architecture.md](docs/architecture.md) — Pipeline architecture and detailed module responsibilities.
- [docs/dsl-syntax.md](docs/dsl-syntax.md) — Complete Human-Friendly UML-DSL syntax specification.
- [docs/project-plan.md](docs/project-plan.md) — Roadmap, FP/LP design, and full semantic rule definitions.
- [docs/shape-mapping.md](docs/shape-mapping.md) — UML shape-to-SVG mapping conventions.
- [DESIGN.md](DESIGN.md) — IDE design system.
- [PRODUCT.md](PRODUCT.md) — Product positioning and capabilities.
