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

Every diagram opens with a compact header (`top to bottom` / `TB` | `left to right` / `LR` | `theme dark` | `autonumber`) and closes nested blocks with `end` (zero semicolons or braces; full spec in `docs/dsl-syntax.md`):

- **Flowchart (`flowchart "LoginCheck" TB`):**
  `start Start "Open App"`, `decide Check "Valid Password?"`, `step Home "Open Dashboard" style fill "#bbf", stroke "#333"`, `stop Error "Show Error"`, `group Auth "Auth Service" ... end`, `Start -> Check`, `Check -[yes]-> Home : "Success"`, `Check -[no]-> Error : "Denied"`.
- **State Machine (`statechart "OrderLifecycle" TB`):**
  `initial Idle "Idle / Cart"`, `state Paid / entry "chargeCard()" / exit "logTransaction()" / end`, `composite Fulfillment "Fulfillment" ... end`, `history LastStep`, `choice CheckStock`, `fork Split`, `join Merge`, `final Cancelled`, `Idle -> Paid if total > 0 and verified == true : "checkout" do "sendReceipt()"`.
- **Class Diagram (`classdiagram "ECommerceDomain"`):**
  `package Core ... end`, `interface Auditable ... end`, `abstract class BaseUser implements Auditable ... end`, `class Customer<T> extends BaseUser ... end`, `enum OrderStatus: PENDING, PAID, SHIPPED`, members (`public orders: List<Order>`, `public login(password: String): Boolean`), relations (`Customer "1" contains "0..*" Order : "places"`, `extends`, `implements`, `aggregates`, `associates`, `depends`).
- **ER Diagram (`erdiagram "StoreSchema"`):**
  `entity Customer "Customer Account" / id: int primary auto "Primary Key" / email: varchar(100) unique required / end`, `entity Order / customer_id: int ref Customer.id / end`, relations (`Customer 1-N Order : "places"`, `1-1`, `1-0..N`, `N-M`).
- **Sequence Diagram (`sequence "PaymentGateway" autonumber`):**
  `actor Client "Web Client"`, `participant API "API Gateway"`, `database DB "Orders DB"` (also `boundary`, `control`), `Client -> API : "POST /checkout"`, `DB --> API : "order_id"`, `activate API` / `deactivate API`, `alt "Approved" ... else "Declined" ... end`, `par "Notify" ... and "Audit" ... end`, `loop "Retry 3x" ... end`, `opt "Has Coupon" ... end`, `note over Client, API : "Encrypted"`.

---

## Phase 0: Shared Contracts, Baseline Grammar & Test Setup (Branch: `main` — Pre-Split)

Merge one green baseline commit on `main` (passing `npm run build` and `npm test`) before creating feature branches so all 3 members compile and test independently:

- [x] **1. Remove Mermaid, Fix Tooling & Add CLI Test Runner (`package.json`, `tsconfig.app.json`)**
  - [x] Remove `"mermaid"` from `dependencies`.
  - [x] Change `"lint"` from `"eslint ."` to `"oxlint"`.
  - [x] Add `"test"` script (`vitest run` or Node 24 `node --experimental-strip-types --test`) so LP inference, semantic rules, and layout engines can be unit-tested on CLI without waiting for UI integration.
  - [x] Respect `tsconfig.app.json` (`"erasableSyntaxOnly": true`, `"verbatimModuleSyntax": true`): avoid TS `enum` and `constructor(private x: T)`, and use `import type` for type-only imports.
- [x] **2. Lock Immutable Compiler, IR, Scene Graph & Example Contracts (`src/compiler/core/ast.ts`, `src/renderer/sceneTypes.ts`, `src/examples/types.ts`)**
  - [x] **`CompilerDiagnostic`:** `readonly type: 'LEXICAL' | 'SYNTAX' | 'SEMANTIC'`, `readonly severity: 'error' | 'warning'`, `readonly line: number`, `readonly column: number`, `readonly endColumn?: number`, `readonly message: string`.
  - [x] **`SymbolEntry`:** `readonly name: string`, `readonly kind: string`, `readonly scope: string`, `readonly line: number`, `readonly column: number`, `readonly metadata?: Readonly<Record<string, unknown>>`.
  - [x] **`LogicFact`:** `readonly predicate: string`, `readonly args: readonly string[]`, `readonly line?: number`, `readonly column?: number`.
  - [x] **`DiagramIR` (Replaces Mermaid string):** Immutable typed IR (`diagramType`, `title`, `direction`, `theme`, `autonumber?`, `readonly nodes: readonly IRNode[]`, `readonly edges: readonly IREdge[]`, `readonly groups: readonly IRGroup[]`, `readonly sequenceItems?: readonly IRSequenceItem[]`, each carrying `sourceLine`/`sourceColumn`).
  - [x] **`SceneGraph` (`src/renderer/sceneTypes.ts`):** Positioned layout output (`width`, `height`, `theme`, `readonly shapes`, `readonly connectors`, `readonly containers`, `readonly lifelines?`, each preserving `sourceLine` for click-to-code).
  - [x] **`CompilationResult`:** `readonly success: boolean` (`diagnostics.every(d => d.severity !== 'error')`), `readonly diagramType`, `readonly diagramIR?`, `readonly sceneGraph?`, `readonly parseTreeRoot?`, `readonly diagnostics`, `readonly symbolTable`, `readonly logicFacts`.
  - [x] **Pure Handler & Validator Contracts:** Define `HandlerOutput` (`nodes`, `edges`, `groups`, `sequenceItems`, `symbols`, `diagnostics`, `facts`), `HandlerContext` (including shared pure helpers for `transition` and `note`), and `ValidatorFn`.
  - [x] **Stubs for Cross-Branch Imports:** Commit typed interfaces/minimal stubs for `src/compiler/fp/combinators.ts` and `src/compiler/logic/logicEngine.ts`, plus `src/examples/types.ts` (`ExampleCase`), and update `compiler.ts`/`App.tsx` minimally so `main` stays green.
- [x] **3. Lock Baseline Human-Friendly `.g4` Modules & `src/generated/` (Milestone 0.5 — Led by Anh Thế)**
  - [x] Generate and commit the initial 8 modular `.g4` grammars and `src/generated/` onto `main` before Anh Đình and Anh Gia implement handlers so all ANTLR context types (`WhenBranchContext`, `AndBranchContext`, `NoteStatementContext`, etc.) exist on every branch from Day 1.

---

## Workload Overview

| Member | Branch | Compiler, Grammar & Paradigm Ownership | Layout / Renderer / UI / Tests |
| :--- | :--- | :--- | :--- |
| **Anh Thế** | `feature/grammar-graph-layout` | • 8 Modular Human-Friendly `.g4` Grammars + `src/generated/`<br>• **Pure FP Handlers:** `stateHandler.ts`, `flowchartHandler.ts`<br>• **FP + LP Validator (`graphValidator.ts`):** Rules 4 & 5 + post-pass endpoint checks | • **Custom Graph Layout Engine (`graphLayout.ts`)** for State, Flowchart, Class & ER<br>• Formal EBNF & Token Table<br>• `stateFlowExamples.ts` + CLI unit tests |
| **Anh Đình** | `feature/compiler-lp-oop-er` | • **Cycle-Safe LP Core (`logicEngine.ts`):** Unification, Backtracking & **Tabling**<br>• **FP Pipeline (`compiler.ts`, `combinators.ts`):** `pipe`/`compose`/`curry`, `SymbolTable.ts`, `SyntaxErrorListener.ts`<br>• **Pure Class & ER Handlers + Rules 1, 2, 3** | • Shared `transition`/`note` domain helpers<br>• Final pipeline wiring (`DSL -> IR -> SceneGraph`)<br>• `classErExamples.ts` + CLI unit tests |
| **Anh Gia** | `feature/sequence-renderer-ide` | • **Pure FP Sequence Handler (`sequenceHandler.ts`)** (`par`/`and`, `alt`/`else`, roles)<br>• **Branch-Aware FP Rule 6 (`sequenceValidator.ts`)**<br>• **Recursive FP `ParseTreeBuilder.ts`** | • **Sequence Timeline Layout (`sequenceLayout.ts`)**<br>• **Native SVG Renderer (`SvgDiagramCanvas.tsx` + `shapes/`)** (Zoom/Pan, Click-to-Code, SVG/PNG Export)<br>• Modular IDE (`src/components/`, Monaco DSL, KB Inspector) + `sequenceExamples.ts` |

---

## 1. Anh Thế — Human-Friendly Grammar, Graph Handlers, Reachability Logic & Graph Layout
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
- [x] **ANTLR4 Import Rule (Critical):** Declare sub-modules using `grammar <ModuleName>;` (NOT `parser grammar`, which fails with `error(126)` on inline `'literal'` tokens). Import all 7 modules + `CommonLexer.g4` in `DiagramDSL.g4`, remove duplicated lexer rules, run `npm run antlr`, and commit `src/generated/`.
- **8 Grammar Modules:**
  - [x] `CommonLexer.g4`: Shared tokens (`BOOL_LIT`, `ID`, `INT_LIT`, `FLOAT_LIT`, `STRING`, `WS`, `LINE_COMMENT`, `BLOCK_COMMENT`).
  - [x] `ExpressionRules.g4`: Natural guard expressions (`or`, `and`, `not`, `==`, `!=`, `<`, `<=`, `>`, `>=`, arithmetic, parens, `literal`, `qualifiedName`) and `typeRef` (`List<Order>`, `T[]`, `varchar(100)`).
  - [x] `StateRules.g4`: `stateDecl` (`initial`/`final` prefix, optional `"Alias"`, `entry`/`exit`/`do` ... `end`), `compositeDecl` (`composite ID ... end`), `pseudoDecl` (`history`/`choice`/`fork`/`join`), `stateInnerStatement` (including `noteStatement`).
  - [x] `FlowchartRules.g4`: `nodeDecl` (`start`, `stop`, `step`, `decide`, `input`, `database`, `subroutine`, `circle` + optional `style fill "...", stroke "...", color "..."`), `groupDecl` (`group Name "Label" ... end`), `flowEdge` (`ID -> ID` and `ID -[branch]-> ID` + optional `: "label"`).
  - [x] `ClassRules.g4`: `packageDecl` (`package ... end`), `classDecl` (`abstract? class Name (<T>)? (extends P)? (implements ...)? ... end`), `interfaceDecl` (`interface Name (extends ...)? ... end`), `enumDecl` (`enum Name: A, B, C`), `classMember` (`public`/`private`/`protected`/`package`/`+`/`-`/`#`/`~` + `name: Type` or `name(...): Type`), `classRelation` (`contains`, `aggregates`, `associates`, `depends`, `extends`, `implements`).
  - [x] `ErRules.g4`: `entityDecl` (`entity Name ("Alias")? ... end`), `erAttribute` (`name: typeRef constraint* comment?`), `erConstraint` (`primary`, `ref Entity.attr`, `unique`, `required`, `auto`, `default literal`), `erRelation` (`1-1`, `1-N`, `1-0..N`, `N-M`).
  - [x] `SequenceRules.g4`: `participantDecl` (`actor`/`participant`/`boundary`/`control`/`database` + optional `"Alias"`), `activationStmt` (`activate`/`deactivate`), `loopBlock`, `optBlock`, `altBlock` + `elseBranch`, `parBlock` + separate **`andBranch`** rule (preventing overwrite bug), `sequenceInnerStatement` (including nested `parBlock` and `noteStatement`), all closed with `end`.
  - [x] `DiagramDSL.g4`: Root `program` (`diagramHeader statement* EOF`), `headerOption` (`top to bottom`/`left to right`/`bottom to top`/`right to left`/`TB`/`LR`/`BT`/`RL`/`vertical`/`horizontal`, `theme <name>`, `autonumber`), `commonTransition` (`A -> B ...` / `A --> B ...`), and `noteStatement` (`note (left of | right of | over) targets+=ID (',' targets+=ID)* : STRING`).

### B. Pure Functional State & Flowchart Handlers (`stateHandler.ts`, `flowchartHandler.ts`)
- [x] **`stateHandler.ts`:** Emit `IRNode`s for simple states, composite states (with optional `"Alias"`), and pseudo-states (`history`, `choice`, `fork`, `join`); emit LP facts `node(Name, Kind)`, `initial(Name)`, `final(Name)`, `contains(Parent, Child)`, and `edge(From, To)`. *(Đã xong trên `feature/grammar-graph-layout` @ `85b5ecf`)*
- [x] **`flowchartHandler.ts`:** Emit `IRNode`s (with parsed `style` map via FP `reduce`), `IRGroup`s (`group`), and `IREdge`s (`-[branch]->` + `->`); emit LP facts `node(Name, Shape)`, `contains(Group, Child)`, `branchCond(Cond, Line, Col)`, and `edge(From, To)`. *(Đã xong trên `feature/grammar-graph-layout` @ `85b5ecf`)*

### C. Semantic Rules 4 & 5 + Post-Pass Reference Checks (`graphValidator.ts`)
- [x] **Post-Pass Undeclared Endpoints (Supports Forward References):** Verify all `edge`/`branch` endpoints exist in the full `SymbolTable` after traversal. *(Đã xong trên `feature/grammar-graph-layout` @ `85b5ecf`)*
- [x] **Rule 4 — Branch Condition Check (Flowchart):** Query `branchCond(Cond, Line, Col)` against `node(Cond, Shape)` using FP `all`/`any`; report `SEMANTIC` error at exact `(line, column)` if `Cond` is missing or `Shape !== 'decision'`. *(Đã xong trên `feature/grammar-graph-layout` @ `85b5ecf`)*
- [x] **Rule 5 — Reachability & Isolation Check (Cycle-Safe LP):** *(Đã xong trên `feature/grammar-graph-layout` @ `85b5ecf`)*
  - [x] **State Machine:** Use right-recursive, cycle-safe LP rules (`reachable(X) :- initial(X).`, `reachable(Y) :- initial(X), path(X, Y).`, plus parent-child containment `reachable(Sub) :- reachable(Parent), contains(Parent, Sub).` and `reachable(Parent) :- contains(Parent, Sub), reachable(Sub).`). Fall back to `connected(X)` if no `initial` state is declared.
  - [x] **Flowchart:** Query `connected(X)` (`edge(X, _)` or `edge(_, X)`) strictly on leaf `FlowNode`s (never falsely flagging `group` containers). Emit `SEMANTIC` **`warning`** diagnostics (never blocking rendering).

### D. Custom Layered Graph Layout Engine (`src/renderer/layout/graphLayout.ts`)
- [x] Implement a pure FP layout function `(ir: DiagramIR) => SceneGraph` for **State, Flowchart, Class, and ER** diagrams:
  - [x] Measure text/compartment dimensions deterministically (node labels, class fields/methods, ER attribute rows).
  - [x] Assign topological ranks (BFS/longest-path handling cycles safely) respecting `direction` (`TB`/`BT`/`LR`/`RL`), compute coordinates with padding, expand bounding boxes for `IRGroup` containers (`group`, `composite state`, `package`), and route orthogonal/curved connectors with label midpoints.

### E. Examples, Formal Spec & Tests (`stateFlowExamples.ts`, `tests/graph.test.ts`)
- [x] Write 2 valid Human-Friendly examples (`statechart` with `history state` & `composite state`; `flowchart` with `style`, `theme`, `group`, `when`) + error cases (Lexical, Syntax, Domain mismatch, Non-decision `when`, Undeclared endpoint, Isolated/Unreachable warning).
- [x] Write formal **EBNF**, operator precedence table, and **Token Table** (`docs/dsl-syntax.md`).
- [x] Write CLI unit tests (`tests/graph.test.ts`) verifying grammar, Rules 4–5 (including cyclic state loops & composite states), and `graphLayout` (`19/19` passing).

---

## 2. Anh Đình — Cycle-Safe LP Engine, FP Pipeline Core, Class & ER Lead
- **Git Branch:** `feature/compiler-lp-oop-er`
- **Assigned Paths:**
  - `src/compiler/fp/combinators.ts`
  - `src/compiler/logic/logicEngine.ts`
  - `src/compiler/core/SymbolTable.ts`
  - `src/compiler/core/SyntaxErrorListener.ts`
  - `src/compiler/core/compiler.ts`
  - `src/compiler/handlers/classHandler.ts`
  - `src/compiler/handlers/erHandler.ts`
  - `src/compiler/validators/oopErValidator.ts`
  - `src/examples/classErExamples.ts`
  - `tests/lp-oop-er.test.ts`

### A. FP Combinators & Cycle-Safe Prolog-Style Logic Engine (`combinators.ts`, `logicEngine.ts`)
- [x] **`combinators.ts` (FP Forms from `9_FP_LP.pdf`):** Typed `pipe`, `compose` ($f \circ g$), `curry` (e.g., `checkDomain(allowed)(construct, line, col)`), `map`, `filter`, `reduce`, `any`, `all`, plus guarded `whenNoSyntaxErrors` (short-circuits semantic/layout steps on lexical/syntax errors while preserving the parse tree). *(Đã merge vào `main` @ `0e29742`)*
- [x] **`logicEngine.ts` (Cycle-Safe LP Core from `9_FP_LP.pdf`):** Zero-dependency **Knowledge Base + Inference Engine** supporting: *(Đã merge vào `main` @ `0e29742`)*
  - [x] **Facts:** e.g., `fact('extends', ['Customer', 'BaseUser'], line, col)`, `fact('edge', ['Idle', 'Paid'])`.
  - [x] **Right-Recursive Horn Rules:** e.g., `ancestor(X, Y) :- extends(X, Y).` and `ancestor(X, Y) :- extends(X, Z), ancestor(Z, Y).`
  - [x] **Unification, Backtracking & Tabling (Cycle-Cutting):** Pattern matching with variable bindings (`?X`, `?Y`, `?Z`) + canonical `visitedGoals` tracking per derivation branch so cyclic graphs (`A extends B extends A` or `Idle -> Paid -> Idle`) **always terminate cleanly** without stack overflow.

### B. Core Compiler Pipeline & Shared Helpers (`SymbolTable.ts`, `SyntaxErrorListener.ts`, `compiler.ts`)
- [x] **`SymbolTable.ts` (Persistent Scope Tree):** Differentiate **diagram-global IDs** (states, nodes, classes, interfaces, enums, entities, participants) from **container-scoped members** (`Class::field`, `Class::method`, `Entity::attr` so `Customer.id` and `Order.id` never falsely collide), while retaining nested scopes and exact `(line, column, metadata)`. *(Đã merge vào `main` @ `0e29742`)*
- [x] **`SyntaxErrorListener.ts`:** Attach dedicated `'LEXICAL'` listener to `DiagramDSLLexer` and `'SYNTAX'` listener to `DiagramDSLParser` with exact `line`, `column`, and `endColumn`. *(Đã merge vào `main` @ `0e29742`)*
- [x] **`compiler.ts` (Pure FP Pipeline):** Orchestrate `pipe(lexAndParse, buildParseTree, runPureHandlers, runValidators, runLayoutEngine)` (đã nối đầy đủ cả 5 domain: `stateHandler`, `flowchartHandler`, `classHandler`, `erHandler`, `sequenceHandler`, `graphValidator`, `oopErValidator`, `sequenceValidator`, `graphLayout`, `sequenceLayout`); provide shared pure helpers for `commonTransition` and `noteStatement` (enforcing domain rules: `note over A, B` valid only in `sequence`; `note left of`/`right of` single target in `state`; rejected in `flowchart`/`er`). *(Đã hoàn tất tích hợp trên `integration/merge-grammar-graph-layout`)*

### C. Pure Class & ER Handlers + Semantic Rules 1, 2, 3 (`classHandler.ts`, `erHandler.ts`, `oopErValidator.ts`)
- [x] **`classHandler.ts` & `erHandler.ts`:** Pure functions emitting `DiagramIR` (class compartments with stereotypes, generics `<T>`, fields/methods; ER tables with `"Alias"` and `PK`/`FK`/`UK` badges) and LP facts (`concreteClass`, `abstractClass`, `extends`, `implements`, `declaresMethod`, `entity`, `entityAttr`, `fkRef`). *(Đã merge vào `main` @ `0e29742`)*
- [x] **Rule 1 — Transitive Interface Contract Verification (LP Query):** Check **concrete classes only** (`!isAbstract`), supporting transitive `class extends`, transitive `interface extends`, and transitive `providesMethod(C, Sig)` (so a method implemented on `BaseUser` satisfies `Customer`'s contract!). Normalize signatures to `name(paramTypes):returnType` (ignoring parameter names) and report missing methods at the class's `(line, column)`. *(Đã merge vào `main` @ `0e29742`)*
- [x] **Rule 2 — Foreign Key Target Resolution (ER):** Verify every `ref TargetEntity.targetAttr` resolves to an existing `TargetEntity`, existing `targetAttr`, and a `primary` or `unique` constraint (supporting forward references). *(Đã merge vào `main` @ `0e29742`)*
- [x] **Rule 3 — Inheritance Cycle & Kind Check (Cycle-Safe LP `ancestor(X, X)`):** Query `?- ancestor(X, X)` across `class extends`, `interface extends`, and inheritance relations; deduplicate cycle reports at real `(line, column)`; validate inheritance kinds (`class` cannot extend `interface`/`enum`) and undeclared targets. *(Đã merge vào `main` @ `0e29742`)*

### D. Examples & Unit Tests (`classErExamples.ts`, `tests/lp-oop-er.test.ts`)
- [x] Write 2 valid Human-Friendly examples (`classdiagram` with `BaseUser`/`Customer` implementing `getCreatedAt()`, and `erdiagram`) + error cases (Missing interface method, Broken FK, Missing `primary`, Self/Multi-step inheritance cycle, Invalid `extends` kind, Duplicate symbol). *(Đã merge vào `main` @ `0e29742`)*
- [x] Write CLI unit tests covering `logicEngine` termination on cycles, `combinators`, and Rules 1–3 (`28/28` passing). *(Đã merge vào `main` @ `0e29742`)*

---

## 3. Anh Gia — Sequence Engine, Native SVG Renderer & Frontend IDE Lead
- **Git Branch:** `feature/sequence-renderer-ide`
- **Assigned Paths:**
  - `src/compiler/handlers/sequenceHandler.ts`
  - `src/compiler/validators/sequenceValidator.ts`
  - `src/compiler/core/ParseTreeBuilder.ts`
  - `src/renderer/layout/sequenceLayout.ts`
  - `src/renderer/shapes/` & `src/renderer/SvgDiagramCanvas.tsx`
  - `src/examples/sequenceExamples.ts` & `src/examples/index.ts`
  - `src/components/` & `src/App.tsx`
  - `tests/sequence.test.ts`

### A. Pure FP Sequence Engine, Branch-Aware Rule 6 & Recursive AST (`sequenceHandler.ts`, `sequenceValidator.ts`, `ParseTreeBuilder.ts`)
- [x] **`sequenceHandler.ts`:** Pure function emitting `DiagramIR` (`participants` preserving `actor`, `participant`, `boundary`, `control`, `database` + optional `"Alias"`, and nested `IRSequenceItem` tree for `->`/`-->`, `activate`/`deactivate`, `loop`, `opt`, `alt`/`elseBranch`, `par`/`andBranch`, and `note over A, B`); enforce `checkDomain(['sequence'], ...)`.
- [x] **Rule 6 — Branch-Aware Activation Balance & Participant Verification (`sequenceValidator.ts`):**
  - [x] Use **structured FP `reduce`** over `IRSequenceItem` trees — forking immutable depth maps across `alt`/`else`/`opt` branches so `alt ... activate API ... else ... activate API ... end` does not double-count depth. Emit `SEMANTIC` **error** on `deactivate` at depth `0`, `SEMANTIC` **warning** for active participants left open at end, and `SEMANTIC` **error** for undeclared participants in `activate`/`deactivate`/`note`/messages (post-pass).
- [x] **`ParseTreeBuilder.ts` (Pure Recursion):** Recursively map ANTLR's live `ParseTree` (`ParserRuleContext` / `TerminalNode`) into immutable `ParseTreeNode` trees.
- [x] **Sequence Examples & CLI Unit Tests (`sequenceExamples.ts`, `tests/sequence.test.ts`, `tests/renderer.test.ts`, `tests/ide.test.ts`):** Write valid Human-Friendly Sequence presets (`autonumber`, `actor`, `participant`, `boundary`, `control`, `database`, `alt`/`else`, `par`/`and`, `loop`, `opt`, `activate`/`deactivate`, `note over`) + error/warning cases, and add CLI unit + E2E integration tests covering `ParseTreeBuilder`, `sequenceHandler`, Rule 6, `sequenceLayout`, SVG renderer, IDE components, and live `compileDSL` across Sequence + Class/ER (`57/57` passing, `85/85` total).
- [x] **Combined Example Registry (`src/examples/index.ts`):**
  - [x] **Giai đoạn 1 (B1):** Export unified registry combining `classErExamples.ts` (2 valid + 6 error demos), `sequenceExamples.ts` (2 valid + 3 error/warning demos), và 2 fallback Flowchart/State từ `defaultExamples.ts`, nối vào `App.tsx`/`Navbar.tsx`.
  - [x] **Giai đoạn 2 (B2):** Thay 2 fallback Flowchart/State bằng `stateFlowExamples.ts` (tổng 6 valid presets đủ 5 domain + 15 error/warning demos; `104/104` tests passing).

### B. Sequence Timeline Layout & Native SVG Renderer (`sequenceLayout.ts`, `shapes/`, `SvgDiagramCanvas.tsx`)
- [x] **`sequenceLayout.ts`:** Pure FP layout `(ir: DiagramIR) => SceneGraph` computing participant columns, dashed vertical lifelines, message arrow rows (with optional autonumbering), activation highlight bars, note boxes (spanning single or multiple lifelines), and nested `alt`/`else`/`par`/`and`/`loop`/`opt` fragment frames.
- [x] **Native React `<svg>` Renderer (`src/renderer/shapes/`, `SvgDiagramCanvas.tsx`):**
  - [x] Render all 5 diagram families natively in pure SVG (zero Mermaid, zero `<foreignObject>`):
    - [x] Flowchart/State shapes (`start`/`stop` pill, `decide` diamond, `step` rounded rect, `input` parallelogram, `database` cylinder, `subroutine` double-border rect, `circle`, `history` `[H]` circle, `choice` diamond, `fork`/`join` bar, `initial` filled dot, `final` bullseye, dashed/solid containers).
    - [x] Class compartments (stereotype header, fields/methods divider, UML arrowheads: hollow triangle, filled/hollow diamond, dashed arrow) & ER entity tables (`PK`/`FK`/`UK` badges, crow's-foot cardinality markers).
    - [x] Sequence primitives (UML `actor` stick-figure, `boundary`/`control`/`database` icons, lifelines, activation bars, fragment tabs).
  - [x] Support dynamic `theme` palettes (`default`, `neutral`, `dark`, `forest`, `base`), **Zoom/Pan/Reset** (chuẩn `viewBox` CTM + bàn phím), **Click-on-Shape -> Jump to DSL Line**, clear error state when `result.success === false`, and **100% Taint-Free SVG & `2x` PNG Export** directly from the native SVG DOM.

### C. Modular Frontend IDE (`src/components/`, `src/App.tsx`)
- [x] **Modular Components:** Split `App.tsx` into `Navbar.tsx` (5 valid Human-Friendly presets + categorized Error Demo dropdown + Live Compiler Pipeline Strip + status badge + SVG/PNG export + Docs reference drawer), `EditorPanel.tsx` (`localStorage` drafts + Reset with Undo), `DiagnosticsAndSymbols.tsx`, `ParseTreeViewer.tsx`, `SvgDiagramCanvas.tsx`, and a **Diagram IR (JSON)** tab (replacing Mermaid IR), redesigned under the Ulm Technical Atelier UI system with draggable split panes and full keyboard/ARIA support.
- [x] **Custom Monaco DSL (`src/components/monacoDslLanguage.ts`):** Register `diagram-dsl` in `beforeMount` (HMR-safe) with custom `codestrike-ulm-dark` theme, complete Monarch tokenizer for all Human-Friendly keywords (`flowchart`, `statechart`, `classdiagram`, `erdiagram`, `sequence`, `start`, `decide`, `step`, `stop`, `end`, `entity`, `ref`, `theme`, `autonumber`, etc.) + block autocomplete snippets.
- [x] **IDE Interactions & LP Inspector:**
  - [x] **Collapsible Parse Tree (`ParseTreeViewer.tsx`):** Rule vs. Token badges + default depth `0..2` + Expand/Collapse All.
  - [x] **Click-to-Jump, Filters & LP Facts View (`DiagnosticsAndSymbols.tsx`):** Click any diagnostic, symbol, or logic fact to jump Monaco to `(line, column)`; filter Symbol Table by search/`kind`/`scope` (+ Clear filters); toggle **"Logic Facts (KB)"** view showing `result.logicFacts` live during the demo.
