import {
  CharStream,
  CommonTokenStream,
  type ParserRuleContext,
} from 'antlr4ng';
import { DiagramDSLLexer } from '../../generated/DiagramDSLLexer';
import {
  DiagramDSLParser,
  type CommonTransitionContext,
  type DiagramHeaderContext,
  type NoteStatementContext,
  type ProgramContext,
  type StatementContext,
} from '../../generated/DiagramDSLParser';
import type { SceneGraph } from '../../renderer/sceneTypes';
import { graphLayout } from '../../renderer/layout/graphLayout';
import { layoutSequenceDiagram } from '../../renderer/layout/sequenceLayout';
import {
  EMPTY_HANDLER_OUTPUT,
  type CompilationResult,
  type CompilerDiagnostic,
  type DiagramDirection,
  type DiagramIR,
  type DiagramKind,
  type DiagramTheme,
  type HandlerContext,
  type HandlerOutput,
  type LogicFact,
  type NoteInput,
  type ParseTreeNode,
  type SymbolEntry,
  type TransitionInput,
  type ValidatorInput,
} from './ast';
import { buildParseTree } from './ParseTreeBuilder';
import {
  SymbolTable,
  duplicateSymbolsToDiagnostics,
} from './SymbolTable';
import { createErrorListeners } from './SyntaxErrorListener';
import {
  checkDomain,
  pipe,
  uniqueBy,
  whenNoSyntaxErrors,
} from '../fp/combinators';
import { fact } from '../logic/logicEngine';
import { handleClassStatement } from '../handlers/classHandler';
import { handleErStatement } from '../handlers/erHandler';
import {
  handleFlowDatabaseDecl,
  handleFlowchartStatement,
} from '../handlers/flowchartHandler';
import {
  handleSequenceDatabaseDecl,
  handleSequenceStatement,
  mergeHandlerOutputs,
} from '../handlers/sequenceHandler';
import { handleStateStatement } from '../handlers/stateHandler';
import { graphValidator } from '../validators/graphValidator';
import { validateOopEr } from '../validators/oopErValidator';
import { validateSequence } from '../validators/sequenceValidator';

interface HeaderMetadata {
  readonly diagramType: DiagramKind;
  readonly title: string;
  readonly direction: DiagramDirection;
  readonly theme: DiagramTheme;
  readonly autonumber: boolean;
}

interface PipelineState {
  readonly sourceCode: string;
  readonly parser: DiagramDSLParser;
  readonly tree: ProgramContext;
  readonly diagramType: DiagramKind;
  readonly title: string;
  readonly direction: DiagramDirection;
  readonly theme: DiagramTheme;
  readonly autonumber: boolean;
  readonly parseTreeRoot?: ParseTreeNode;
  readonly diagramIR?: DiagramIR;
  readonly sceneGraph?: SceneGraph;
  readonly diagnostics: readonly CompilerDiagnostic[];
  readonly symbolTable: readonly SymbolEntry[];
  readonly logicFacts: readonly LogicFact[];
}

function cleanStr(raw?: string | null): string {
  if (!raw || raw.startsWith('<missing')) {
    return '';
  }
  return raw.replace(/^"|"$/g, '');
}

function getRulePosition(ctx: ParserRuleContext): {
  readonly line: number;
  readonly column: number;
} {
  const start = ctx.start;
  return {
    line: start?.line ?? 1,
    column: start !== null ? start.column + 1 : 1,
  };
}

function parseDiagramType(raw: string): DiagramKind {
  const map: Readonly<Record<string, DiagramKind>> = {
    flowchart: 'flowchart',
    statechart: 'state',
    classdiagram: 'class',
    erdiagram: 'er',
    sequence: 'sequence',
  };
  return map[raw] ?? 'state';
}

function parseDirection(raw?: string): DiagramDirection {
  switch (raw) {
    case 'TB':
    case 'toptobottom':
    case 'vertical':
      return 'TB';
    case 'BT':
    case 'bottomtotop':
      return 'BT';
    case 'LR':
    case 'lefttoright':
    case 'horizontal':
      return 'LR';
    case 'RL':
    case 'righttoleft':
      return 'RL';
    default:
      return 'TB';
  }
}

function parseTheme(raw?: string): DiagramTheme {
  const valid: readonly DiagramTheme[] = ['default', 'neutral', 'dark', 'forest', 'base'];
  return valid.includes(raw as DiagramTheme) ? (raw as DiagramTheme) : 'default';
}

function extractHeaderMetadata(tree: ProgramContext): HeaderMetadata {
  let diagramType: DiagramKind = 'state';
  let title = '';
  let direction: DiagramDirection = 'TB';
  let theme: DiagramTheme = 'default';
  let autonumber = false;

  const header: DiagramHeaderContext | null = tree.diagramHeader();
  if (!header) {
    return { diagramType, title, direction, theme, autonumber };
  }

  const typeCtx = header.diagramType();
  if (typeCtx) {
    diagramType = parseDiagramType(typeCtx.getText());
  }

  title = cleanStr(header._title?.text ?? header.STRING()?.getText());

  for (const opt of header.headerOption()) {
    const dir = opt.directionOption();
    if (dir) {
      direction = parseDirection(dir.getText());
      continue;
    }
    const themeName = opt._themeName;
    if (themeName) {
      theme = parseTheme(themeName.getText());
      continue;
    }
    if (opt.getText().includes('autonumber')) {
      autonumber = true;
    }
  }

  return { diagramType, title, direction, theme, autonumber };
}

function normalizeNotePosition(raw: string): NoteInput['position'] {
  if (raw.startsWith('left')) {
    return 'left of';
  }
  if (raw.startsWith('right')) {
    return 'right of';
  }
  return 'over';
}

function dedupeAndSortDiagnostics(
  diagnostics: readonly CompilerDiagnostic[],
): readonly CompilerDiagnostic[] {
  return uniqueBy<CompilerDiagnostic, string>(
    (d) => `${d.type}|${d.severity}|${d.line}|${d.column}|${d.message}`,
  )(diagnostics)
    .slice()
    .sort((a, b) => a.line - b.line || a.column - b.column);
}

function createTransitionHandler(
  diagramType: DiagramKind,
): (input: TransitionInput) => HandlerOutput {
  return (input: TransitionInput): HandlerOutput => {
    switch (diagramType) {
      case 'sequence':
        return {
          ...EMPTY_HANDLER_OUTPUT,
          sequenceItems: [
            {
              kind: 'message',
              from: input.from,
              to: input.to,
              label: input.label ?? '',
              dashed: Boolean(input.dashed),
              sourceLine: input.line,
              sourceColumn: input.column,
            },
          ],
        };

      case 'state':
      case 'flowchart':
        return {
          ...EMPTY_HANDLER_OUTPUT,
          edges: [
            {
              id: `${input.from}->${input.to}@${input.line}:${input.column}`,
              from: input.from,
              to: input.to,
              kind: 'transition',
              ...(input.label ? { label: input.label } : {}),
              ...(input.guard ? { guard: input.guard } : {}),
              ...(input.action ? { action: input.action } : {}),
              dashed: Boolean(input.dashed),
              sourceLine: input.line,
              sourceColumn: input.column,
            },
          ],
          facts: [fact('edge', [input.from, input.to], input.line, input.column)],
        };

      case 'class':
      case 'er':
        return {
          ...EMPTY_HANDLER_OUTPUT,
          diagnostics: checkDomain(['sequence', 'state', 'flowchart'])(
            diagramType,
            'transition (->)',
            input.line,
            input.column,
          ),
        };
    }
  };
}

function createNoteHandler(
  diagramType: DiagramKind,
): (input: NoteInput) => HandlerOutput {
  return (input: NoteInput): HandlerOutput => {
    switch (diagramType) {
      case 'sequence':
        return {
          ...EMPTY_HANDLER_OUTPUT,
          sequenceItems: [
            {
              kind: 'note',
              position: input.position,
              targets: input.targets,
              text: input.text,
              sourceLine: input.line,
              sourceColumn: input.column,
            },
          ],
        };

      case 'state':
        if (
          (input.position === 'left of' || input.position === 'right of') &&
          input.targets.length === 1
        ) {
          const noteId = `note@${input.line}:${input.column}`;
          return {
            ...EMPTY_HANDLER_OUTPUT,
            nodes: [
              {
                id: noteId,
                label: input.text,
                kind: 'note',
                metadata: {
                  position: input.position,
                  targets: input.targets,
                },
                sourceLine: input.line,
                sourceColumn: input.column,
              },
            ],
            edges: [
              {
                id: `note-link@${input.line}:${input.column}`,
                from: noteId,
                to: input.targets[0],
                kind: 'note-link',
                dashed: true,
                sourceLine: input.line,
                sourceColumn: input.column,
              },
            ],
          };
        }
        return {
          ...EMPTY_HANDLER_OUTPUT,
          diagnostics: [
            {
              type: 'SEMANTIC',
              severity: 'error',
              line: input.line,
              column: input.column,
              message:
                "Domain Error: 'note over' / multi-target note is only valid in 'sequence' diagrams.",
            },
          ],
        };

      case 'flowchart':
      case 'class':
      case 'er':
        return {
          ...EMPTY_HANDLER_OUTPUT,
          diagnostics: checkDomain(['sequence', 'state'])(
            diagramType,
            'note',
            input.line,
            input.column,
          ),
        };
    }
  };
}

function dispatchCommonTransition(
  ctx: HandlerContext,
  trans: CommonTransitionContext,
): HandlerOutput {
  const { line, column } = getRulePosition(trans);
  const ids = trans.ID();
  const from = trans._from_?.text ?? ids[0]?.getText() ?? '';
  const to = trans._to?.text ?? ids[1]?.getText() ?? '';
  const arrow = trans._arrow?.text ?? '->';
  const label = cleanStr(trans._label?.text);
  const guard = trans._guard ? trans._guard.getText() : undefined;
  const action = trans._action ? cleanStr(trans._action.text) : undefined;

  return ctx.handleTransition({
    from,
    to,
    dashed: arrow === '-->',
    label: label || undefined,
    guard,
    action,
    line,
    column,
  });
}

function dispatchNoteStatement(
  ctx: HandlerContext,
  note: NoteStatementContext,
): HandlerOutput {
  const { line, column } = getRulePosition(note);
  const position = normalizeNotePosition(note.notePosition().getText());
  const targets =
    note._targets.length > 0
      ? note._targets.map((t) => t.text ?? '').filter(Boolean)
      : note.ID().map((id) => id.getText());
  const text = cleanStr(note._text?.text ?? note.STRING().getText());

  return ctx.handleNote({
    position,
    targets,
    text,
    line,
    column,
  });
}

function dispatchStatement(
  ctx: HandlerContext,
  stmt: StatementContext,
): HandlerOutput {
  const seqStmt = stmt.sequenceStatement();
  if (seqStmt) {
    return handleSequenceStatement(ctx, seqStmt);
  }

  const dbDecl = stmt.databaseDecl();
  if (dbDecl) {
    if (ctx.diagramType === 'sequence') {
      return handleSequenceDatabaseDecl(ctx, dbDecl);
    }
    if (ctx.diagramType === 'flowchart') {
      return handleFlowDatabaseDecl(dbDecl, ctx);
    }
    const pos = getRulePosition(dbDecl);
    return {
      ...EMPTY_HANDLER_OUTPUT,
      diagnostics: checkDomain(['sequence', 'flowchart'])(
        ctx.diagramType,
        'database',
        pos.line,
        pos.column,
      ),
    };
  }

  const classStmt = stmt.classStatement();
  if (classStmt) {
    return handleClassStatement(ctx, classStmt);
  }

  const erStmt = stmt.erStatement();
  if (erStmt) {
    return handleErStatement(ctx, erStmt);
  }

  const trans = stmt.commonTransition();
  if (trans) {
    return dispatchCommonTransition(ctx, trans);
  }

  const note = stmt.noteStatement();
  if (note) {
    return dispatchNoteStatement(ctx, note);
  }

  const stateStmt = stmt.stateStatement();
  if (stateStmt) {
    return handleStateStatement(stateStmt, ctx);
  }

  const flowStmt = stmt.flowchartStatement();
  if (flowStmt) {
    return handleFlowchartStatement(flowStmt, ctx);
  }

  return EMPTY_HANDLER_OUTPUT;
}

/**
 * Stage 1: Tokenize and parse source DSL with dedicated lexical and syntax error listeners.
 */
function lexAndParse(sourceCode: string): PipelineState {
  const { lexicalListener, syntaxListener } = createErrorListeners();

  const inputStream = CharStream.fromString(sourceCode);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(lexicalListener);

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(syntaxListener);

  const tree = parser.program();
  const meta = extractHeaderMetadata(tree);
  const diagnostics = dedupeAndSortDiagnostics([
    ...lexicalListener.diagnostics,
    ...syntaxListener.diagnostics,
  ]);

  return {
    sourceCode,
    parser,
    tree,
    diagramType: meta.diagramType,
    title: meta.title,
    direction: meta.direction,
    theme: meta.theme,
    autonumber: meta.autonumber,
    diagnostics,
    symbolTable: [],
    logicFacts: [],
  };
}

/**
 * Stage 2: Unconditionally materialize the immutable `ParseTreeNode` tree for UI inspection.
 */
function buildParseTreeStage(state: PipelineState): PipelineState {
  return {
    ...state,
    parseTreeRoot: buildParseTree(state.tree, state.parser),
  };
}

/**
 * Stage 3: Execute pure domain-specific AST handlers, symbol table construction, and IR assembly.
 */
function runPureHandlers(state: PipelineState): PipelineState {
  const ctx: HandlerContext = {
    diagramType: state.diagramType,
    currentScope: 'global',
    handleTransition: createTransitionHandler(state.diagramType),
    handleNote: createNoteHandler(state.diagramType),
  };

  const merged = mergeHandlerOutputs(
    state.tree.statement().map((stmt) => dispatchStatement(ctx, stmt)),
  );

  const { duplicates } = SymbolTable.fromEntries(merged.symbols);
  const duplicateDiagnostics = duplicateSymbolsToDiagnostics(duplicates);

  const diagramIR: DiagramIR = {
    diagramType: state.diagramType,
    title: state.title,
    direction: state.direction,
    theme: state.theme,
    autonumber: state.autonumber,
    nodes: merged.nodes,
    edges: merged.edges,
    groups: merged.groups,
    ...(state.diagramType === 'sequence'
      ? { sequenceItems: merged.sequenceItems }
      : {}),
  };

  return {
    ...state,
    diagramIR,
    diagnostics: dedupeAndSortDiagnostics([
      ...state.diagnostics,
      ...merged.diagnostics,
      ...duplicateDiagnostics,
    ]),
    symbolTable: merged.symbols,
    logicFacts: merged.facts,
  };
}

/**
 * Stage 4: Execute domain semantic validators (LP + FP).
 */
function runValidators(state: PipelineState): PipelineState {
  if (!state.diagramIR) {
    return state;
  }

  const validatorInput: ValidatorInput = {
    diagramIR: state.diagramIR,
    symbolTable: state.symbolTable,
    logicFacts: state.logicFacts,
  };

  let validatorDiagnostics: readonly CompilerDiagnostic[] = [];
  switch (state.diagramType) {
    case 'sequence':
      validatorDiagnostics = validateSequence(validatorInput);
      break;
    case 'class':
    case 'er':
      validatorDiagnostics = validateOopEr(validatorInput);
      break;
    case 'state':
    case 'flowchart':
      validatorDiagnostics = graphValidator(validatorInput);
      break;
  }

  return {
    ...state,
    diagnostics: dedupeAndSortDiagnostics([
      ...state.diagnostics,
      ...validatorDiagnostics,
    ]),
  };
}

/**
 * Stage 5: Compute SVG `SceneGraph` layout when no error-severity diagnostics are present.
 */
function runLayoutEngine(state: PipelineState): PipelineState {
  if (!state.diagramIR || state.diagnostics.some((d) => d.severity === 'error')) {
    return state;
  }

  let sceneGraph: SceneGraph | undefined;
  switch (state.diagramType) {
    case 'sequence':
      sceneGraph = layoutSequenceDiagram(state.diagramIR);
      break;
    case 'class':
    case 'er':
    case 'state':
    case 'flowchart':
      sceneGraph = graphLayout(state.diagramIR);
      break;
  }

  return {
    ...state,
    sceneGraph,
  };
}

/**
 * Pure FP compiler pipeline entrypoint:
 * `lexAndParse -> buildParseTreeStage -> runPureHandlers -> runValidators -> runLayoutEngine`.
 */
export function compileDSL(sourceCode: string): CompilationResult {
  if (sourceCode.trim().length === 0) {
    return {
      success: true,
      diagramType: 'flowchart',
      diagnostics: [],
      symbolTable: [],
      logicFacts: [],
    };
  }

  const finalState = pipe(
    sourceCode,
    lexAndParse,
    buildParseTreeStage,
    whenNoSyntaxErrors(runPureHandlers),
    whenNoSyntaxErrors(runValidators),
    whenNoSyntaxErrors(runLayoutEngine),
  );

  return {
    success: finalState.diagnostics.every((d) => d.severity !== 'error'),
    diagramType: finalState.diagramType,
    ...(finalState.diagramIR ? { diagramIR: finalState.diagramIR } : {}),
    ...(finalState.sceneGraph ? { sceneGraph: finalState.sceneGraph } : {}),
    parseTreeRoot: finalState.parseTreeRoot,
    diagnostics: finalState.diagnostics,
    symbolTable: finalState.symbolTable,
    logicFacts: finalState.logicFacts,
  };
}
