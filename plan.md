**Anh The: Grammar Architecture & Test Suite Lead
Git Branch: feature/grammar
Assigned Directories: src/grammar/ and src/examples/

1. Refactor Monolithic Grammar into Modular Files (src/grammar/)
Split the single DiagramDSL.g4 file into 8 modular .g4 files using ANTLR4's import mechanism:

 CommonLexer.g4: Define all shared lexer tokens (ID, STRING, INT_LIT, FLOAT_LIT, BOOL_LIT, WS, LINE_COMMENT, BLOCK_COMMENT).
 ExpressionRules.g4: Define guard expression rules (expr with operator precedence for logical ||, &&, !, relational ==, !=, <, <=, >, >=, and arithmetic operators) and type references (typeRef, generics List<T>, parameterized SQL types varchar(100)).
 StateRules.g4: Define State Machine grammar rules (stateDecl, compositeStateDecl, pseudoStateDecl, stateModifier, stateBehavior).
 FlowchartRules.g4: Define Flowchart grammar rules (nodeDecl, nodeShape, subgraphDecl, conditionalFlow, styleAnnotation).
 ClassRules.g4: Define Class Diagram grammar rules (packageDecl, classDecl, interfaceDecl, enumDecl, classMember, classRelation).
 ErRules.g4: Define ER Diagram grammar rules (entityDecl, erAttribute, erConstraints, erRelation, erCardinality).
 SequenceRules.g4: Define Sequence Diagram grammar rules (participantDecl, activationStmt, loopBlock, altBlock, optBlock, parBlock).
 DiagramDSL.g4: Root grammar file that imports the modules above and defines program, directive, commonTransition, and noteStatement.
2. Build the Validation & Error Test Suite (src/examples/)
 Create validExamples.ts: Write 5 comprehensive example programs demonstrating all language features across the 5 diagram types.
 Create errorExamples.ts: Write at least 10 test cases that intentionally trigger specific lexical, syntax, and semantic errors (e.g., circular inheritance, missing primary key, broken foreign key reference, undeclared state transition, domain mismatch) for live demonstration during the final presentation.
 Write the formal language specification (Context-Free Grammar / EBNF notation and token table) for the final report.


**Anh Dinh: Compiler, Symbol Table & Semantic Analyzer Lead
Git Branch: feature/compiler-semantics
Assigned Directory: src/compiler/

Currently, src/compiler/compiler.ts contains all logic in a single file and leaves several grammar constructs unvisited. Member 2 is responsible for modularizing the compiler and implementing multi-pass semantic analysis.

1. Modularize the Compiler Architecture (src/compiler/)
 Create SymbolTable.ts: Implement a dedicated ScopedSymbolTable class using a scope stack (enterScope, exitScope, declare, lookup, getAll) to properly track nested scopes (global, package, subgraph, composite state, class, entity).
 Create SyntaxErrorListener.ts: Extract the custom ANTLR4 BaseErrorListener into its own module and format syntax error messages clearly.
 Create src/compiler/handlers/ and split diagram-specific AST visitation and code generation into 5 dedicated modules:
 stateHandler.ts
 flowchartHandler.ts
 classHandler.ts
 erHandler.ts
 sequenceHandler.ts
 Refactor compiler.ts into a clean orchestrator that invokes the handlers and runs post-traversal validation passes.
2. Implement Missing Compiler Visitors & Code Generation
 Flowchart @style(...) Annotations: Implement visitor logic for styleAnnotation on flowchart nodes (e.g., @style(fill: "#bbf", stroke: "#333")) and generate the corresponding Mermaid style NodeId fill:#bbf,stroke:#333 target code.
 Sequence par ... and ... Parallel Blocks: Implement visitParBlock to support parallel execution fragments (par / and / end) in Sequence diagrams.
 Compiler @theme Directive: Parse the @theme directive in visitDirective and pass the selected theme back through CompilationResult.
3. Implement 5 Advanced Semantic Analysis Rules
 Rule 1 - Interface Contract Verification (Class Diagram): When a non-abstract class uses implements InterfaceName, verify that the class declares all methods required by InterfaceName. Report a semantic error if any method is missing.
 Rule 2 - Foreign Key Target Resolution (ER Diagram): When an attribute specifies [fk -> TargetEntity.targetAttr], verify in a post-traversal pass that TargetEntity exists in the Symbol Table and that targetAttr is declared inside TargetEntity.
 Rule 3 - Inheritance Cycle & Self-Inheritance Detection (Class Diagram): Detect and report direct self-inheritance (class A extends A) as well as multi-step inheritance cycles (A extends B and B extends A).
 Rule 4 - Branch Condition Node Type Check (Flowchart): In a branch ConditionNode { yes -> ... no -> ... } statement, verify that ConditionNode was declared with the [decision] shape modifier.
 Rule 5 - Isolated/Unreachable Node Detection (State & Flowchart): Track incoming and outgoing transitions for all declared states/nodes and report a semantic warning/error if a declared state or node has zero connections.


**Anh Gia: Frontend IDE, Monaco Language & Visualizer Lead
Git Branch: feature/frontend-ide
Assigned Directories: src/components/ and src/App.tsx

Currently, src/App.tsx is a single file using Java syntax highlighting as a placeholder, displaying the Parse Tree as raw unformatted text, and lacking canvas controls. Member 3 is responsible for turning the UI into a full Compiler IDE.

1. Refactor UI into Modular React Components (src/components/)
 Create Navbar.tsx: Top navigation bar with diagram preset selector, an "Error Test Cases" dropdown for the demo, and export buttons.
 Create EditorPanel.tsx: Wrapper around Monaco Editor managing error markers and cursor navigation.
 Create DiagnosticsAndSymbols.tsx: Bottom split panel displaying compiler errors/warnings and the Symbol Table inspector.
 Create DiagramCanvas.tsx: Interactive SVG rendering viewport.
 Create ParseTreeViewer.tsx: Visual Abstract Syntax Tree / Parse Tree inspector.
 Refactor src/App.tsx to assemble these components cleanly.
2. Custom DSL Language Support in Monaco Editor (src/components/monacoDslLanguage.ts)
 Register a custom language ID (diagram-dsl) in Monaco instead of using defaultLanguage="java".
 Define a Monarch tokenizer to highlight DSL keywords (diagram, state, composite, flowchart, subgraph, branch, class, interface, enum, entity, actor, participant, loop, alt, else, opt, par), modifiers (initial, final, decision, pk, fk, unique), directives (@direction, @theme, @autonumber), and arrows (->, -->, <|--, *--, ||--o{).
 Register autocomplete code snippets (registerCompletionItemProvider) so typing state, class, entity, subgraph, or alt suggests structured block templates.
3. Build the Interactive AST Viewer & Canvas Controls
 Collapsible Parse Tree Explorer (ParseTreeViewer.tsx): Parse ANTLR's Lisp-style (rule (child ...)) string into a recursive tree data structure and render an interactive, collapsible tree view with distinct visual badges for Parser Rules vs. Terminal Tokens.
 Click-to-Jump Error Navigation (DiagnosticsAndSymbols.tsx): Make every error row in the Compiler Diagnostics panel clickable so that clicking an error scrolls the Monaco Editor to that exact line and column (editor.revealLineInCenter and editor.setPosition).
 Symbol Table Search & Scope Filter (DiagnosticsAndSymbols.tsx): Add a search input and scope/kind filter to the Symbol Table panel so symbols can be filtered in real time.
 Canvas Zoom, Pan & PNG Export (DiagramCanvas.tsx): Add Zoom In (+), Zoom Out (-), and Reset Zoom (100%) controls to the diagram canvas, and implement an Export PNG feature (using HTML5 <canvas> rasterization) alongside the existing SVG export.