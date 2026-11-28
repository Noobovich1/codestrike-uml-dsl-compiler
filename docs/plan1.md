# CodeStrike UML-DSL Compiler — Human-Friendly DSL, FP/LP Core & Custom SVG Renderer Plan (`plan1.md`)

> **Architecture & Paradigm Strategy:**
> 1. **Human-Friendly Natural DSL:** Redesigns all 5 diagram domains into semicolon-free, symbol-light English commands (no `{ }`, `@`, `[ ]`, `->`, `:`) using clean `... end` blocks so ANTLR4 parses them unambiguously without indentation-sensitive lexer hacks.
> 2. **Zero External Diagramming Library (No Mermaid):** Compiles directly into a **Typed Diagram IR -> Custom Layout Engine -> Native SVG Renderer**, giving full control over UML shapes (including `[H]` history, `database`/`boundary`/`control`, ER crow's-foot), themes, click-shape-to-code navigation, and 100% taint-free SVG/PNG export.
> 3. **PPL Paradigm Alignment (`9_FP_LP.pdf`):** Explicitly demonstrates **Functional Programming (FP)** (immutable data, pure handlers/layouts, recursion, `pipe`/`compose`/`curry`/`map`/`filter`/`reduce`/`any`/`all`) and **Logic Programming (LP)** (a declarative Knowledge Base of **Facts, Horn Rules, and Queries** powered by **Unification, Backtracking, and Cycle-Safe Tabling**).
> 4. **Balanced 3-Way Split (~33% each):** Disjoint file ownership with Phase 0 contracts + generated parser baseline so all 3 branches compile and run unit tests independently from Day 1.

---

## Compiler Pipeline Overview

```text
Human-Friendly DSL (Monaco IDE)
  ──► ANTLR4 Lexer & Parser (8 modular .g4 files) ──► Lexical / Syntax Diagnostics
  ──► Recursive AST Builder (Pure FP ParseTreeNode)
  ──► Pure Diagram Handlers (Typed Diagram IR + Symbols + Logic Facts)
  ──► Semantic Validators (FP Combinators + Cycle-Safe LP Inference Engine)
  ──► Custom Layout Engine (Graph Layered Layout + Sequence Timeline Layout ──► SceneGraph)
  ──► Native SVG Renderer (Custom Shapes + Zoom/Pan + Click-to-Code + SVG/PNG Export)
```

---

## Human-Friendly DSL Syntax Summary (All 5 Diagrams)

Every diagram opens with a natural header (`top to bottom` | `left to right` | `theme dark` | `autonumber`) and closes nested blocks with `end` (zero semicolons, braces, brackets, `@`, or `->`):

- **Flowchart (`flowchart "LoginCheck" top to bottom`):**
  `start Start "Open App"`, `decide Check "Valid Password?"`, `step Home "Open Dashboard" style fill "#bbf", stroke "#333"`, `stop Error "Show Error"`, `group Auth "Auth Service" ... end`, `Start goes to Check`, `when Check / yes goes to Home labeled "Success" / no goes to Error labeled "Denied" / end`.
- **State Machine (`statechart "OrderLifecycle" top to bottom`):**
  `initial state Idle called "Idle / Cart"`, `state Paid / on entry "chargeCard()" / on exit "logTransaction()" / end`, `composite state Fulfillment called "Fulfillment" ... end`, `history state LastStep`, `choice state CheckStock`, `fork state Split`, `join state Merge`, `final state Cancelled`, `Idle goes to Paid if total > 0 and verified == true labeled "checkout" doing "sendReceipt()"`.
- **Class Diagram (`classdiagram "ECommerceDomain"`):**
  `package Core ... end`, `interface Auditable ... end`, `abstract class BaseUser implements Auditable ... end`, `class Customer of T extends BaseUser ... end`, `enum OrderStatus has PENDING, PAID, SHIPPED`, members (`public field orders as List of Order`, `public method login(password as String) returns Boolean`), relations (`Customer "1" contains "0..*" Order labeled "places"`, `extends`, `implements`, `aggregates`, `associates`, `depends on`).
- **ER Diagram (`erdiagram "StoreSchema"`):**
  `entity Customer called "Customer Account" / id as int primary auto "Primary Key" / email as varchar(100) unique required / end`, `entity Order / customer_id as int references Customer.id / end`, relations (`Customer one to many Order labeled "places"`, `one to one`, `one to zero or many`, `many to many`).
- **Sequence Diagram (`sequence "PaymentGateway" autonumber`):**
  `actor Client called "Web Client"`, `service API called "API Gateway"`, `database DB called "Orders DB"` (also `boundary`, `control`), `Client sends API labeled "POST /checkout"`, `DB replies API labeled "order_id"`, `activate API` / `deactivate API`, `alt "Approved" ... else "Declined" ... end`, `par "Notify" ... and "Audit" ... end`, `loop "Retry 3x" ... end`, `opt "Has Coupon" ... end`, `note over Client, API saying "Encrypted"`.

---

## Phase 0: Shared Contracts, Baseline Grammar & Test Setup (Branch: `main` — Pre-Split)

Merge one green baseline commit on `main` (passing `npm run build` and `npm test`) before creating feature branches so all 3 members compile and test independently:

1. **Remove Mermaid, Fix Tooling & Add CLI Test Runner (`package.json`, `tsconfig.app.json`)**
   - Remove `"mermaid"` from `dependencies`.
   - Change `"lint"` from `"eslint ."` to `"oxlint"`.
   - Add `"test"` script (`vitest run` or Node 24 `node --experimental-strip-types --test`) so LP inference, semantic rules, and layout engines can be unit-tested on CLI without waiting for UI integration.
   - Respect `tsconfig.app.json` (`"erasableSyntaxOnly": true`, `"verbatimModuleSyntax": true`): avoid TS `enum` and `constructor(private x: T)`, and use `import type` for type-only imports.
2. **Lock Immutable Compiler, IR, Scene Graph & Example Contracts (`src/compiler/ast.ts`, `src/renderer/sceneTypes.ts`, `src/examples/types.ts`)**
   - **`CompilerDiagnostic`:** `readonly type: 'LEXICAL' | 'SYNTAX' | 'SEMANTIC'`, `readonly severity: 'error' | 'warning'`, `readonly line: number`, `readonly column: number`, `readonly endColumn?: number`, `readonly message: string`.
   - **`SymbolEntry`:** `readonly name: string`, `readonly kind: string`, `readonly scope: string`, `readonly line: number`, `readonly column: number`, `readonly metadata?: Readonly<Record<string, unknown>>`.
   - **`LogicFact`:** `readonly predicate: string`, `readonly args: readonly string[]`, `readonly line?: number`, `readonly column?: number`.
   - **`DiagramIR` (Replaces Mermaid string):** Immutable typed IR (`diagramType`, `title`, `direction`, `theme`, `autonumber?`, `readonly nodes: readonly IRNode[]`, `readonly edges: readonly IREdge[]`, `readonly groups: readonly IRGroup[]`, `readonly sequenceItems?: readonly IRSequenceItem[]`, each carrying `sourceLine`/`sourceColumn`).
   - **`SceneGraph` (`src/renderer/sceneTypes.ts`):** Positioned layout output (`width`, `height`, `theme`, `readonly shapes`, `readonly connectors`, `readonly containers`, `readonly lifelines?`, each preserving `sourceLine` for click-to-code).
   - **`CompilationResult`:** `readonly success: boolean` (`diagnostics.every(d => d.severity !== 'error')`), `readonly diagramType`, `readonly diagramIR?`, `readonly sceneGraph?`, `readonly parseTreeRoot?`, `readonly diagnostics`, `readonly symbolTable`, `readonly logicFacts`.
   - **Pure Handler & Validator Contracts:** Define `HandlerOutput` (`nodes`, `edges`, `groups`, `sequenceItems`, `symbols`, `diagnostics`, `facts`), `HandlerContext` (including shared pure helpers for `transition` and `note`), and `ValidatorFn`.
   - **Stubs for Cross-Branch Imports:** Commit typed interfaces/minimal stubs for `src/compiler/fp/combinators.ts` and `src/compiler/logic/logicEngine.ts`, plus `src/examples/types.ts` (`ExampleCase`), and update `compiler.ts`/`App.tsx` minimally so `main` stays green.
3. **Lock Baseline Human-Friendly `.g4` Modules & `src/generated/` (Milestone 0.5 — Led by Anh The)**
   - Generate and commit the initial 8 modular `.g4` grammars and `src/generated/` onto `main` before Anh Dinh and Anh Gia implement handlers so all ANTLR context types (`WhenBranchContext`, `AndBranchContext`, `NoteStatementContext`, etc.) exist on every branch from Day 1.

---

## Workload Overview

| Member | Branch | Compiler, Grammar & Paradigm Ownership | Layout / Renderer / UI / Tests |
| :--- | :--- | :--- | :--- |
| **Anh The** | `feature/grammar-graph-layout` | • 8 Modular Human-Friendly `.g4` Grammars + `src/generated/`<br>• **Pure FP Handlers:** `stateHandler.ts`, `flowchartHandler.ts`<br>• **FP + LP Validator (`graphValidator.ts`):** Rules 4 & 5 + post-pass endpoint checks | • **Custom Graph Layout Engine (`graphLayout.ts`)** for State, Flowchart, Class & ER<br>• Formal EBNF & Token Table<br>• `stateFlowExamples.ts` + CLI unit tests |
| **Anh Dinh** | `feature/compiler-lp-oop-er` | • **Cycle-Safe LP Core (`logicEngine.ts`):** Unification, Backtracking & **Tabling**<br>• **FP Pipeline (`compiler.ts`, `combinators.ts`):** `pipe`/`compose`/`curry`, `SymbolTable.ts`, `SyntaxErrorListener.ts`<br>• **Pure Class & ER Handlers + Rules 1, 2, 3** | • Shared `transition`/`note` domain helpers<br>• Final pipeline wiring (`DSL -> IR -> SceneGraph`)<br>• `classErExamples.ts` + CLI unit tests |
| **Anh Gia** | `feature/sequence-renderer-ide` | • **Pure FP Sequence Handler (`sequenceHandler.ts`)** (`par`/`and`, `alt`/`else`, roles)<br>• **Branch-Aware FP Rule 6 (`sequenceValidator.ts`)**<br>• **Recursive FP `ParseTreeBuilder.ts`** | • **Sequence Timeline Layout (`sequenceLayout.ts`)**<br>• **Native SVG Renderer (`SvgDiagramCanvas.tsx` + `shapes/`)** (Zoom/Pan, Click-to-Code, SVG/PNG Export)<br>• Modular IDE (`src/components/`, Monaco DSL, KB Inspector) + `sequenceExamples.ts` |

---

## 1. Anh The — Human-Friendly Grammar, Graph Handlers, Reachability Logic & Graph Layout
- **Git Branch:** `feature/grammar-graph-layout`
- **Assigned Paths:**
  - `src/grammar/` & `src/generated/`
  - `src/compiler/handlers/stateHandler.ts`
  - `src/compiler/handlers/flowchartHandler.ts`
  - `src/compiler/validators/graphValidator.ts`
  - `src/renderer/layout/graphLayout.ts`
  - `src/examples/stateFlowExamples.ts`
  - `tests/graph.test.ts`

### A. Modularize Human-Friendly Grammar into 8 `.g4` Files (`src/grammar/`, `src/generated/`)
- **ANTLR4 Import Rule (Critical):** Declare sub-modules using `grammar <ModuleName>;` (NOT `parser grammar`, which fails with `error(126)` on inline `'literal'` tokens). Import all 7 modules + `CommonLexer.g4` in `DiagramDSL.g4`, remove duplicated lexer rules, run `npm run antlr`, and commit `src/generated/`.
- **8 Grammar Modules:**
  1. `CommonLexer.g4`: Shared tokens (`BOOL_LIT`, `ID`, `INT_LIT`, `FLOAT_LIT`, `STRING`, `WS`, `LINE_COMMENT`, `BLOCK_COMMENT`).
  2. `ExpressionRules.g4`: Natural guard expressions (`or`, `and`, `not`, `==`, `!=`, `<`, `<=`, `>`, `>=`, arithmetic, parens, `literal`, `qualifiedName`) and readable `typeRef` (`List of Order`, `T[]`, `varchar(100)`).
  3. `StateRules.g4`: `stateDecl` (`initial`/`final` prefix, `called "Alias"`, `on entry`/`on exit`/`doing` ... `end`), `compositeStateDecl` (`composite state ... end`), `pseudoStateDecl` (`history`/`choice`/`fork`/`join state`), `stateInnerStatement` (including `noteStatement`).
  4. `FlowchartRules.g4`: `nodeDecl` (`start`, `stop`, `step`, `decide`, `input`, `database`, `subroutine`, `circle` + optional `style fill "...", stroke "...", color "..."`), `groupDecl` (`group Name "Label" ... end`), `whenBranch` (`when Cond / yes goes to ... / no goes to ... / end`).
  5. `ClassRules.g4`: `packageDecl` (`package ... end`), `classDecl` (`abstract? class Name (of T)? (extends P)? (implements ...)? ... end`), `interfaceDecl` (`interface Name (extends ...)? ... end`), `enumDecl` (`enum Name has A, B, C`), `classMember` (`public`/`private`/`protected`/`package` + `field`/`method`), `classRelation` (`contains`, `aggregates`, `associates`, `depends on`, `extends`, `implements`).
  6. `ErRules.g4`: `entityDecl` (`entity Name (called "Alias")? ... end`), `erAttribute` (`name as typeRef constraint* comment?`), `erConstraint` (`primary`, `references Entity.attr`, `unique`, `required`, `auto`, `default literal`), `erRelation` (`one to one`, `one to many`, `one to zero or many`, `many to many`).
  7. `SequenceRules.g4`: `participantDecl` (`actor`/`service`/`participant`/`boundary`/`control`/`database` + `called "Alias"`), `activationStmt` (`activate`/`deactivate`), `loopBlock`, `optBlock`, `altBlock` + `elseBranch`, `parBlock` + separate **`andBranch`** rule (preventing overwrite bug), `sequenceInnerStatement` (including nested `parBlock` and `noteStatement`), all closed with `end`.
  8. `DiagramDSL.g4`: Root `program` (`diagramHeader statement* EOF`), `headerOption` (`top to bottom`/`left to right`/`bottom to top`/`right to left`, `theme <name>`, `autonumber`), `commonTransition` (`A goes to B ...` / `A sends B ...` / `A replies B ...`), and `noteStatement` (`note (left of | right of | over) targets+=ID (',' targets+=ID)* saying STRING`).

### B. Pure Functional State & Flowchart Handlers (`stateHandler.ts`, `flowchartHandler.ts`)
- Implement both handlers as **pure functions** returning immutable `HandlerOutput` (`IRNode`, `IREdge`, `IRGroup`, `symbols`, `diagnostics`, `facts`):
  - **`stateHandler.ts`:** Emit `IRNode`s for simple states, composite states (with `called "Alias"`), and pseudo-states (`history`, `choice`, `fork`, `join`); emit LP facts `node(Name, Kind)`, `initial(Name)` (from `initial state` and implicit start), `final(Name)`, `contains(Parent, Child)`, and `edge(From, To)`.
  - **`flowchartHandler.ts`:** Emit `IRNode`s (with parsed `style` map via FP `reduce`), `IRGroup`s (`group`), and `IREdge`s (`when` yes/no branches + `goes to`); emit LP facts `node(Name, Shape)`, `contains(Group, Child)`, `branchCond(Cond, Line, Col)`, and `edge(From, To)`.

### C. Semantic Rules 4 & 5 + Post-Pass Reference Checks (`graphValidator.ts`)
- **Post-Pass Undeclared Endpoints (Supports Forward References):** Verify all `edge`/`branch` endpoints exist in the full `SymbolTable` after traversal.
- **Rule 4 — Branch Condition Check (Flowchart):** Query `branchCond(Cond, Line, Col)` against `node(Cond, Shape)` using FP `all`/`any`; report `SEMANTIC` error at exact `(line, column)` if `Cond` is missing or `Shape !== 'decision'`.
- **Rule 5 — Reachability & Isolation Check (Cycle-Safe LP):**
  - **State Machine:** Use right-recursive, cycle-safe LP rules (`reachable(X) :- initial(X).`, `reachable(Y) :- initial(X), path(X, Y).`, plus parent-child containment `reachable(Sub) :- reachable(Parent), contains(Parent, Sub).` and `reachable(Parent) :- contains(Parent, Sub), reachable(Sub).`). Fall back to `connected(X)` if no `initial` state is declared.
  - **Flowchart:** Query `connected(X)` (`edge(X, _)` or `edge(_, X)`) strictly on leaf `FlowNode`s (never falsely flagging `group` containers). Emit `SEMANTIC` **`warning`** diagnostics (never blocking rendering).

### D. Custom Layered Graph Layout Engine (`src/renderer/layout/graphLayout.ts`)
- Implement a pure FP layout function `(ir: DiagramIR) => SceneGraph` for **State, Flowchart, Class, and ER** diagrams:
  - Measure text/compartment dimensions deterministically (node labels, class fields/methods, ER attribute rows).
  - Assign topological ranks (BFS/longest-path handling cycles safely) respecting `direction` (`TB`/`BT`/`LR`/`RL`), compute coordinates with padding, expand bounding boxes for `IRGroup` containers (`group`, `composite state`, `package`), and route orthogonal/curved connectors with label midpoints.

### E. Examples, Formal Spec & Tests (`stateFlowExamples.ts`, `tests/graph.test.ts`)
- Write 2 valid Human-Friendly examples (`statechart` with `history state` & `composite state`; `flowchart` with `style`, `theme`, `group`, `when`) + error cases (Lexical, Syntax, Domain mismatch, Non-decision `when`, Undeclared endpoint, Isolated/Unreachable warning).
- Write formal **EBNF**, operator precedence table, and **Token Table** for the report, plus CLI unit tests verifying grammar, Rules 4–5 (including cyclic state loops & composite states), and `graphLayout`.

---

## 2. Anh Dinh — Cycle-Safe LP Engine, FP Pipeline Core, Class & ER Lead
- **Git Branch:** `feature/compiler-lp-oop-er`
- **Assigned Paths:**
  - `src/compiler/fp/combinators.ts`
  - `src/compiler/logic/logicEngine.ts`
  - `src/compiler/SymbolTable.ts`
  - `src/compiler/SyntaxErrorListener.ts`
  - `src/compiler/compiler.ts`
  - `src/compiler/handlers/classHandler.ts`
  - `src/compiler/handlers/erHandler.ts`
  - `src/compiler/validators/oopErValidator.ts`
  - `src/examples/classErExamples.ts`
  - `tests/lp-oop-er.test.ts`

### A. FP Combinators & Cycle-Safe Prolog-Style Logic Engine (`combinators.ts`, `logicEngine.ts`)
- **`combinators.ts` (FP Forms from `9_FP_LP.pdf`):** Typed `pipe`, `compose` ($f \circ g$), `curry` (e.g., `checkDomain(allowed)(construct, line, col)`), `map`, `filter`, `reduce`, `any`, `all`, plus guarded `whenNoSyntaxErrors` (short-circuits semantic/layout steps on lexical/syntax errors while preserving the parse tree).
- **`logicEngine.ts` (Cycle-Safe LP Core from `9_FP_LP.pdf`):** Zero-dependency **Knowledge Base + Inference Engine** supporting:
  - **Facts:** e.g., `fact('extends', ['Customer', 'BaseUser'], line, col)`, `fact('edge', ['Idle', 'Paid'])`.
  - **Right-Recursive Horn Rules:** e.g., `ancestor(X, Y) :- extends(X, Y).` and `ancestor(X, Y) :- extends(X, Z), ancestor(Z, Y).`
  - **Unification, Backtracking & Tabling (Cycle-Cutting):** Pattern matching with variable bindings (`?X`, `?Y`, `?Z`) + canonical `visitedGoals` tracking per derivation branch so cyclic graphs (`A extends B extends A` or `Idle -> Paid -> Idle`) **always terminate cleanly** without stack overflow.

### B. Core Compiler Pipeline & Shared Helpers (`SymbolTable.ts`, `SyntaxErrorListener.ts`, `compiler.ts`)
- **`SymbolTable.ts` (Persistent Scope Tree):** Differentiate **diagram-global IDs** (states, nodes, classes, interfaces, enums, entities, participants) from **container-scoped members** (`Class::field`, `Class::method`, `Entity::attr` so `Customer.id` and `Order.id` never falsely collide), while retaining nested scopes and exact `(line, column, metadata)`.
- **`SyntaxErrorListener.ts`:** Attach dedicated `'LEXICAL'` listener to `DiagramDSLLexer` and `'SYNTAX'` listener to `DiagramDSLParser` with exact `line`, `column`, and `endColumn`.
- **`compiler.ts` (Pure FP Pipeline):** Orchestrate `pipe(lexAndParse, buildParseTree, runPureHandlers, runValidators, runLayoutEngine)` (dispatching `graphLayout` for State/Flowchart/Class/ER and `sequenceLayout` for Sequence); provide shared pure helpers for `commonTransition` and `noteStatement` (enforcing domain rules: `note over A, B` valid only in `sequence`; `note left of`/`right of` single target in `state`; rejected in `flowchart`/`er`).

### C. Pure Class & ER Handlers + Semantic Rules 1, 2, 3 (`classHandler.ts`, `erHandler.ts`, `oopErValidator.ts`)
- **`classHandler.ts` & `erHandler.ts`:** Pure functions emitting `DiagramIR` (class compartments with stereotypes, generics `of T`, fields/methods; ER tables with `called "Alias"` and `PK`/`FK`/`UK` badges) and LP facts (`concreteClass`, `abstractClass`, `extends`, `implements`, `declaresMethod`, `entity`, `entityAttr`, `fkRef`).
- **Rule 1 — Transitive Interface Contract Verification (LP Query):**
  - Check **concrete classes only** (`!isAbstract`), supporting transitive `class extends`, transitive `interface extends`, and transitive `providesMethod(C, Sig)` (so a method implemented on `BaseUser` satisfies `Customer`'s contract!). Normalize signatures to `name(paramTypes):returnType` (ignoring parameter names) and report missing methods at the class's `(line, column)`.
- **Rule 2 — Foreign Key Target Resolution (ER):** Verify every `references TargetEntity.targetAttr` resolves to an existing `TargetEntity`, existing `targetAttr`, and a `primary` or `unique` constraint (supporting forward references).
- **Rule 3 — Inheritance Cycle & Kind Check (Cycle-Safe LP `ancestor(X, X)`):** Query `?- ancestor(X, X)` across `class extends`, `interface extends`, and inheritance relations; deduplicate cycle reports at real `(line, column)`; validate inheritance kinds (`class` cannot extend `interface`/`enum`) and undeclared targets.

### D. Examples & Unit Tests (`classErExamples.ts`, `tests/lp-oop-er.test.ts`)
- Write 2 valid Human-Friendly examples (`classdiagram` with `BaseUser`/`Customer` implementing `getCreatedAt()`, and `erdiagram`) + error cases (Missing interface method, Broken FK, Missing `primary`, Self/Multi-step inheritance cycle, Invalid `extends` kind, Duplicate symbol).
- Write CLI unit tests covering `logicEngine` termination on cycles, `combinators`, and Rules 1–3.

---

## 3. Anh Gia — Sequence Engine, Native SVG Renderer & Frontend IDE Lead
- **Git Branch:** `feature/sequence-renderer-ide`
- **Assigned Paths:**
  - `src/compiler/handlers/sequenceHandler.ts`
  - `src/compiler/validators/sequenceValidator.ts`
  - `src/compiler/ParseTreeBuilder.ts`
  - `src/renderer/layout/sequenceLayout.ts`
  - `src/renderer/shapes/` & `src/renderer/SvgDiagramCanvas.tsx`
  - `src/examples/sequenceExamples.ts` & `src/examples/index.ts`
  - `src/components/` & `src/App.tsx`
  - `tests/sequence.test.ts`

### A. Pure FP Sequence Engine, Branch-Aware Rule 6 & Recursive AST (`sequenceHandler.ts`, `sequenceValidator.ts`, `ParseTreeBuilder.ts`)
- **`sequenceHandler.ts`:** Pure function emitting `DiagramIR` (`participants` preserving `actor`, `service`/`participant`, `boundary`, `control`, `database` + `called "Alias"`, and nested `IRSequenceItem` tree for `sends`/`replies`/`loses`, `activate`/`deactivate`, `loop`, `opt`, `alt`/`elseBranch`, `par`/`andBranch`, and `note over A, B`); enforce `checkDomain(['sequence'], ...)`.
- **Rule 6 — Branch-Aware Activation Balance & Participant Verification (`sequenceValidator.ts`):**
  - Use **structured FP `reduce`** over `IRSequenceItem` trees — forking immutable depth maps across `alt`/`else`/`opt` branches so `alt ... activate API ... else ... activate API ... end` does not double-count depth. Emit `SEMANTIC` **error** on `deactivate` at depth `0`, `SEMANTIC` **warning** for active participants left open at end, and `SEMANTIC` **error** for undeclared participants in `activate`/`deactivate`/`note`/messages (post-pass).
- **`ParseTreeBuilder.ts` (Pure Recursion):** Recursively map ANTLR's live `ParseTree` (`ParserRuleContext` / `TerminalNode`) into immutable `ParseTreeNode` trees.
- **Examples & Registry (`sequenceExamples.ts`, `src/examples/index.ts`, `tests/sequence.test.ts`):** Write the valid Human-Friendly Sequence example (`autonumber`, `actor`, `service`, `database`, `alt`/`else`, `par`/`and`, `activate`/`deactivate`, `note over`) + error cases, export the combined registry, and add CLI unit tests for Rule 6 & `sequenceLayout`.

### B. Sequence Timeline Layout & Native SVG Renderer (`sequenceLayout.ts`, `shapes/`, `SvgDiagramCanvas.tsx`)
- **`sequenceLayout.ts`:** Pure FP layout `(ir: DiagramIR) => SceneGraph` computing participant columns, dashed vertical lifelines, message arrow rows (with optional autonumbering), activation highlight bars, note boxes (spanning single or multiple lifelines), and nested `alt`/`else`/`par`/`and`/`loop`/`opt` fragment frames.
- **Native React `<svg>` Renderer (`src/renderer/shapes/`, `SvgDiagramCanvas.tsx`):**
  - Render all 5 diagram families natively in pure SVG (zero Mermaid, zero `<foreignObject>`):
    - Flowchart/State shapes (`start`/`stop` pill, `decide` diamond, `step` rounded rect, `input` parallelogram, `database` cylinder, `subroutine` double-border rect, `circle`, `history` `[H]` circle, `choice` diamond, `fork`/`join` bar, `initial` filled dot, `final` bullseye, dashed/solid containers).
    - Class compartments (stereotype header, fields/methods divider, UML arrowheads: hollow triangle, filled/hollow diamond, dashed arrow) & ER entity tables (`PK`/`FK`/`UK` badges, crow's-foot cardinality markers).
    - Sequence primitives (UML `actor` stick-figure, `boundary`/`control`/`database` icons, lifelines, activation bars, fragment tabs).
  - Support dynamic `theme` palettes (`default`, `neutral`, `dark`, `forest`, `base`), **Zoom/Pan/Reset**, **Click-on-Shape -> Jump to DSL Line**, clear error state when `result.success === false`, and **100% Taint-Free SVG & `2x` PNG Export** directly from the native SVG DOM.

### C. Modular Frontend IDE (`src/components/`, `src/App.tsx`)
- **Modular Components:** Split `App.tsx` into `Navbar.tsx` (5 valid Human-Friendly presets + categorized Error Demo dropdown + status badge + SVG/PNG export), `EditorPanel.tsx`, `DiagnosticsAndSymbols.tsx`, `ParseTreeViewer.tsx`, `SvgDiagramCanvas.tsx`, and a **Diagram IR (JSON)** tab (replacing Mermaid IR).
- **Custom Monaco DSL (`src/components/monacoDslLanguage.ts`):** Register `diagram-dsl` in `beforeMount` (HMR-safe) with complete Monarch tokenizer for all Human-Friendly keywords (`flowchart`, `statechart`, `classdiagram`, `erdiagram`, `sequence`, `start`, `decide`, `step`, `stop`, `when`, `goes to`, `labeled`, `end`, `entity`, `references`, `sends`, `replies`, `theme`, `autonumber`, etc.) + block autocomplete snippets.
- **IDE Interactions & LP Inspector:**
  - **Collapsible Parse Tree (`ParseTreeViewer.tsx`):** Rule vs. Token badges + Expand/Collapse All.
  - **Click-to-Jump, Filters & LP Facts View (`DiagnosticsAndSymbols.tsx`):** Click any diagnostic or symbol to jump Monaco to `(line, column)`; filter Symbol Table by search/`kind`/`scope`; toggle a **"Logic Facts (KB)"** view showing `result.logicFacts` live during the demo.
