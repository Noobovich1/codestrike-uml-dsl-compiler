# Design: Task 2 (Part A) — Pure FP Sequence Handler

**Date:** 2026-12-11
**Branch:** `feature/sequence-renderer-ide`
**Scope:** `src/compiler/handlers/sequenceHandler.ts` + unit tests in `tests/sequence.test.ts`.

---

## 1. Context & Grammar Notes

- **Grammar (`src/grammar/DiagramDSL.g4` & `src/grammar/SequenceRules.g4`):**
  - `databaseDecl` is at `statement` level (`'database' name=ID label=STRING? styleAnnotation?`) and is shared with `flowchart`.
  - `sequenceStatement` covers `participantDecl`, `activationStmt`, `loopBlock`, `optBlock`, `altBlock` (+ `elseBranch*`), and `parBlock` (+ `andBranch*`).
  - `sequenceInnerStatement` covers `commonTransition`, `activationStmt`, `noteStatement`, `loopBlock`, `optBlock`, `altBlock`, and `parBlock`.
- **Contracts (`src/compiler/core/ast.ts`):**
  - `HandlerContext` provides `diagramType`, `currentScope`, `parentId?`, `handleTransition`, and `handleNote`.
  - All handlers are pure functions returning `HandlerOutput` (`nodes`, `edges`, `groups`, `sequenceItems`, `symbols`, `diagnostics`, `facts`).

## 2. Design Decisions

### 2.1 Public API of `sequenceHandler.ts`
- `handleSequenceStatement(ctx: HandlerContext, stmt: SequenceStatementContext): HandlerOutput`
- `handleSequenceDatabaseDecl(ctx: HandlerContext, decl: DatabaseDeclContext): HandlerOutput`
- `handleSequenceInnerStatement(ctx: HandlerContext, inner: SequenceInnerStatementContext): HandlerOutput`
- `mergeHandlerOutputs(outputs: readonly HandlerOutput[]): HandlerOutput`

### 2.2 Construct Mapping
1. **`participantDecl`:**
   - Domain check: `checkDomain(['sequence'])(ctx.diagramType, role, line, column)`.
   - Emits `IRNode` (`id: name`, `label: alias || name`, `kind: role`, `sourceLine`, `sourceColumn`), `SymbolEntry` (`name`, `kind: role`, `scope: ctx.currentScope`, `line`, `column`, `metadata: alias ? { alias } : undefined`), and `LogicFact` (`{ predicate: 'participant', args: [name, role], line, column }`).
2. **`databaseDecl`:**
   - Domain check: `checkDomain(['sequence', 'flowchart'])(ctx.diagramType, 'database', line, column)`.
   - Emits `IRNode` (`id: name`, `label: label || name`, `kind: 'database'`, `sourceLine`, `sourceColumn`), `SymbolEntry` (`name`, `kind: 'database'`, ...), and `LogicFact` (`{ predicate: 'participant', args: [name, 'database'], line, column }`) when `ctx.diagramType === 'sequence'`.
3. **`activationStmt`:**
   - Domain check: `checkDomain(['sequence'])(ctx.diagramType, action, line, column)`.
   - Emits `IRSequenceActivation` (`kind: 'activate' | 'deactivate'`, `participant`, `sourceLine`, `sourceColumn`).
4. **`loopBlock` / `optBlock` / `altBlock` / `parBlock`:**
   - Domain check: `checkDomain(['sequence'])(ctx.diagramType, operator, line, column)`.
   - Recursively evaluates each branch's `sequenceInnerStatement[]` via `map` + `mergeHandlerOutputs`, placing the branch's `sequenceItems` into `IRSequenceFragmentBranch.items` while propagating nested `diagnostics`, `symbols`, `facts`, `nodes`, `edges`, and `groups` upward.
5. **`commonTransition` & `noteStatement` inside `sequenceInnerStatement`:**
   - Delegates to `ctx.handleTransition(TransitionInput)` and `ctx.handleNote(NoteInput)` so `sequenceHandler.ts` remains decoupled from `compiler.ts` (Part B).
   - Normalizes `notePosition` text (`'leftof'` -> `'left of'`, `'rightof'` -> `'right of'`, `'over'` -> `'over'`).
