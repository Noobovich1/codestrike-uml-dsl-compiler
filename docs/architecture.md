# Project Architecture & Directory Structure

Tài liệu này mô tả cấu trúc thư mục đầy đủ của **CodeStrike UML-DSL Compiler** và vai trò của từng thư mục/file trong kiến trúc pipeline:

```text
Human-Friendly DSL (Monaco IDE)
  ──► ANTLR4 Lexer & Parser (src/grammar/ ──► src/generated/)
  ──► Recursive AST Builder (ParseTreeBuilder.ts)
  ──► Pure Diagram Handlers (src/compiler/handlers/ ──► DiagramIR + Symbols + LogicFacts)
  ──► Semantic Validators (src/compiler/validators/ + fp/ + logic/)
  ──► Custom Layout Engine (src/renderer/layout/ ──► SceneGraph)
  ──► Native SVG Renderer (src/renderer/shapes/ + SvgDiagramCanvas.tsx)
```

---

## Cây thư mục tổng thể

```text
codestrike-uml-dsl-compiler/
├── docs/
├── src/
│   ├── assets/
│   ├── compiler/
│   │   ├── core/
│   │   ├── fp/
│   │   ├── handlers/
│   │   ├── logic/
│   │   └── validators/
│   ├── components/
│   ├── examples/
│   ├── generated/
│   ├── grammar/
│   └── renderer/
│       ├── layout/
│       └── shapes/
├── tests/
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Vai trò chi tiết của từng thư mục

### 1. Root & Cấu hình
- **`docs/`**: Chứa tài liệu đặc tả và thiết kế kiến trúc của dự án:
  - `project-plan.md`: Kế hoạch tổng thể, phân chia 3 nhánh feature và các quy tắc ngữ nghĩa/LP/FP.
  - `dsl-syntax.md`: Đặc tả cú pháp Human-Friendly DSL cho cả 5 loại biểu đồ.
  - `shape-mapping.md`: Quy ước ánh xạ hình khối UML sang SVG.
  - `architecture.md`: Tài liệu cấu trúc thư mục và trách nhiệm từng module.
- **`tests/`**: Bộ unit test chạy qua CLI (`npm test` / Vitest) cho từng mảng công việc:
  - `graph.test.ts` (Anh Thế): Grammar, Rules 4–5 và `graphLayout`.
  - `lp-oop-er.test.ts` (Anh Đình): Cycle-safe LP engine, FP combinators và Rules 1–3.
  - `sequence.test.ts` (Anh Gia): Branch-aware Rule 6 và `sequenceLayout`.

### 2. `src/grammar/` & `src/generated/`
- **`src/grammar/`**: Chứa 8 file grammar ANTLR4 dạng module (do Anh Thế phụ trách):
  - `CommonLexer.g4`: Token dùng chung (`BOOL_LIT`, `ID`, `INT_LIT`, `FLOAT_LIT`, `STRING`, comments, whitespace).
  - `ExpressionRules.g4`: Biểu thức guard (`and`, `or`, `not`, so sánh, số học) và `typeRef`.
  - `StateRules.g4`: Cú pháp State Machine (`state`, `composite`, `history`, `choice`, `fork`, `join`, ...).
  - `FlowchartRules.g4`: Cú pháp Flowchart (`start`, `stop`, `step`, `decide`, `group`, `-[branch]->`, `style`, ...).
  - `ClassRules.g4`: Cú pháp Class Diagram (`package`, `class`, `interface`, `enum`, members, relations).
  - `ErRules.g4`: Cú pháp ER Diagram (`entity`, attributes, constraints `primary`/`ref`/`unique`/`required`, relations).
  - `SequenceRules.g4`: Cú pháp Sequence Diagram (`actor`, `participant`, `database`, `alt`/`else`, `par`/`and`, `loop`, `opt`, `activate`/`deactivate`).
  - `DiagramDSL.g4`: File grammar gốc import toàn bộ 7 module trên, định nghĩa `program`, `diagramHeader`, `commonTransition`, `noteStatement`.
- **`src/generated/`**: Mã nguồn TypeScript (`DiagramDSLLexer.ts`, `DiagramDSLParser.ts`, `DiagramDSLVisitor.ts`, tokens/interp) được sinh tự động từ `npm run antlr`. Không sửa tay các file trong thư mục này.

### 3. `src/compiler/`
Chứa toàn bộ lõi trình biên dịch theo hướng Functional Programming (FP) và Logic Programming (LP):
- **`src/compiler/core/`**: Các module nền tảng và điều phối pipeline:
  - `ast.ts`: Định nghĩa các contract/type bất biến dùng chung toàn dự án (`CompilerDiagnostic`, `SymbolEntry`, `LogicFact`, `ParseTreeNode`, `DiagramIR`, `CompilationResult`, `HandlerOutput`, `HandlerContext`, `ValidatorFn`).
  - `compiler.ts`: Điểm vào chính (`compileDSL`) điều phối pipeline biên dịch từ chuỗi DSL sang `CompilationResult` (`DiagramIR` + `SceneGraph` + diagnostics + symbol table + logic facts).
  - `SymbolTable.ts`: Bảng ký hiệu phân cấp (tách biệt ID toàn cục và member theo scope như `Class::field`, `Entity::attr`).
  - `SyntaxErrorListener.ts`: Bắt lỗi `LEXICAL` và `SYNTAX` từ ANTLR4 Lexer/Parser kèm vị trí dòng/cột chính xác.
  - `ParseTreeBuilder.ts`: Chuyển đổi đệ quy cây `ParseTree` của ANTLR thành cấu trúc `ParseTreeNode` bất biến để hiển thị trên IDE.
- **`src/compiler/fp/`**:
  - `combinators.ts`: Các hàm FP thuần (`pipe`, `compose`, `curry`, `map`, `filter`, `reduce`, `any`, `all`, `whenNoSyntaxErrors`, `checkDomain`).
- **`src/compiler/logic/`**:
  - `logicEngine.ts`: Knowledge Base & Inference Engine kiểu Prolog (Facts, Horn Rules, Unification, Backtracking và Tabling chống lặp vô hạn trên đồ thị có chu trình).
- **`src/compiler/handlers/`**: Các pure handler chuyển AST từng loại biểu đồ thành `DiagramIR`, `SymbolEntry` và `LogicFact`:
  - `stateHandler.ts`, `flowchartHandler.ts` (Anh Thế)
  - `classHandler.ts`, `erHandler.ts` (Anh Đình)
  - `sequenceHandler.ts` (Anh Gia)
- **`src/compiler/validators/`**: Các hàm kiểm tra ngữ nghĩa (FP + LP):
  - `graphValidator.ts` (Anh Thế): Kiểm tra endpoint chưa khai báo, Rule 4 (nhánh điều kiện Flowchart), Rule 5 (tính liên thông & reachability có chu trình).
  - `oopErValidator.ts` (Anh Đình): Rule 1 (kiểm tra interface contract bắc cầu), Rule 2 (khóa ngoại ER), Rule 3 (chu trình kế thừa & tính hợp lệ của kiểu kế thừa).
  - `sequenceValidator.ts` (Anh Gia): Rule 6 (cân bằng `activate`/`deactivate` theo từng nhánh `alt`/`else`/`opt` và kiểm tra participant chưa khai báo).

### 4. `src/renderer/`
Chứa tầng tính toán bố cục và vẽ SVG thuần (không dùng thư viện ngoài như Mermaid):
- **`src/renderer/sceneTypes.ts`**: Định nghĩa contract `SceneGraph` (`SceneShape`, `SceneConnector`, `SceneContainer`, `SceneLifeline`) kèm `sourceLine` để hỗ trợ click-to-code.
- **`src/renderer/layout/`**:
  - `graphLayout.ts` (Anh Thế): Layout phân tầng (layered graph layout) cho State, Flowchart, Class và ER.
  - `sequenceLayout.ts` (Anh Gia): Layout trục thời gian (timeline layout) cho Sequence Diagram (lifelines, activation bars, message rows, fragment frames, notes).
- **`src/renderer/shapes/`**: Các component SVG primitive cho từng loại shape UML (pill, diamond, cylinder, history `[H]`, class compartment, ER table, actor stick-figure, v.v.).
- **`src/renderer/SvgDiagramCanvas.tsx`**: Canvas SVG React hỗ trợ theme, Zoom/Pan/Reset, click vào hình để nhảy tới dòng code trong editor, và xuất file SVG/PNG.

### 5. `src/components/` & `src/examples/` & `src/assets/`
- **`src/components/`**: Các thành phần giao diện IDE tách từ `App.tsx` (do Anh Gia phụ trách):
  - `Navbar.tsx`: Thanh điều hướng, chọn preset mẫu, lỗi mẫu, trạng thái biên dịch và nút export.
  - `EditorPanel.tsx` & `monacoDslLanguage.ts`: Monaco Editor với syntax highlighting và autocomplete cho Human-Friendly DSL.
  - `DiagnosticsAndSymbols.tsx`: Bảng lỗi/cảnh báo (click nhảy tới dòng), bộ lọc Symbol Table và trình xem Logic Facts (KB).
  - `ParseTreeViewer.tsx`: Hiển thị cây phân tích cú pháp dạng đóng/mở được.
- **`src/examples/`**: Bộ ví dụ hợp lệ và các ca lỗi mẫu cho 5 loại biểu đồ (`types.ts`, `stateFlowExamples.ts`, `classErExamples.ts`, `sequenceExamples.ts`, `index.ts`).
- **`src/assets/`**: Tài nguyên tĩnh (icon, hình ảnh SVG/PNG phục vụ UI).
