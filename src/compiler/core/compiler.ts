import {
  CharStream,
  CommonTokenStream,
  BaseErrorListener,
  type RecognitionException,
  type Token,
  type ATNSimulator,
} from 'antlr4ng';
import { DiagramDSLLexer } from '../../generated/DiagramDSLLexer';
import {
  DiagramDSLParser,
  type ProgramContext,
  type DiagramHeaderContext,
  type StatementContext,
  type NoteStatementContext,
} from '../../generated/DiagramDSLParser';
import { DiagramDSLVisitor } from '../../generated/DiagramDSLVisitor';
import type {
  CompilationResult,
  CompilerDiagnostic,
  DiagnosticType,
  DiagramDirection,
  DiagramKind,
  DiagramIR,
  DiagramTheme,
  HandlerContext,
  HandlerOutput,
  IREdge,
  IRNode,
  IRSequenceNote,
  LogicFact,
  NoteInput,
  SymbolEntry,
  TransitionInput,
} from './ast';
import { EMPTY_HANDLER_OUTPUT } from './ast';
import { checkDomain, pipe, whenNoSyntaxErrors } from '../fp/combinators';
import { fact } from '../logic/logicEngine';
import { handleStateHandler } from '../handlers/stateHandler';
import {
  handleFlowDatabaseDecl,
  handleFlowchartHandler,
} from '../handlers/flowchartHandler';
import { graphValidator } from '../validators/graphValidator';
import { graphLayout } from '../../renderer/layout/graphLayout';
import type { SceneGraph } from '../../renderer/sceneTypes';

class TypedSyntaxErrorListener extends BaseErrorListener {
  public readonly errors: CompilerDiagnostic[] = [];
  private readonly diagnosticType: DiagnosticType;

  public constructor(diagnosticType: DiagnosticType) {
    super();
    this.diagnosticType = diagnosticType;
  }

  public override syntaxError<S extends Token, _T extends ATNSimulator>(
    _recognizer: unknown,
    offendingSymbol: S | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    _e: RecognitionException | null,
  ): void {
    const startCol = charPositionInLine + 1;
    const tokenLen = offendingSymbol?.text?.length ?? 1;
    this.errors.push({
      line,
      column: startCol,
      endColumn: startCol + Math.max(1, tokenLen),
      message: msg,
      type: this.diagnosticType,
      severity: 'error',
    });
  }
}

const cleanStr = (raw?: string | null): string =>
  raw ? raw.replace(/^"|"$/g, '') : '';

const parseDiagramType = (raw: string): DiagramKind => {
  const map: Readonly<Record<string, DiagramKind>> = {
    flowchart: 'flowchart',
    statechart: 'state',
    classdiagram: 'class',
    erdiagram: 'er',
    sequence: 'sequence',
  };
  return map[raw] ?? 'state';
};

const parseDirection = (raw?: string): DiagramDirection => {
  switch (raw) {
    case 'TB':
    case 'top to bottom':
    case 'toptobottom':
    case 'vertical':
      return 'TB';
    case 'BT':
    case 'bottom to top':
    case 'bottomtotop':
      return 'BT';
    case 'LR':
    case 'left to right':
    case 'lefttoright':
    case 'horizontal':
      return 'LR';
    case 'RL':
    case 'right to left':
    case 'righttoleft':
      return 'RL';
    default:
      return 'TB';
  }
};

const parseTheme = (raw?: string): DiagramTheme => {
  const valid: readonly DiagramTheme[] = [
    'default',
    'neutral',
    'dark',
    'forest',
    'base',
  ];
  return valid.includes(raw as DiagramTheme) ? (raw as DiagramTheme) : 'default';
};

const parseNotePosition = (
  ctx: NoteStatementContext,
): 'left of' | 'right of' | 'over' => {
  const raw = ctx.notePosition().getText();
  if (raw === 'leftof') return 'left of';
  if (raw === 'rightof') return 'right of';
  return 'over';
};

export const createTransitionHandler =
  (diagramType: DiagramKind) =>
  (input: TransitionInput): HandlerOutput => {
    const diagnostics = checkDomain(['state', 'flowchart', 'sequence'])(
      diagramType,
      'transition',
      input.line,
      input.column,
    );

    const edge: IREdge = {
      id: `${input.from}${input.dashed ? '-->' : '->'}${input.to}@${input.line}:${input.column}`,
      from: input.from,
      to: input.to,
      kind: 'transition',
      ...(input.dashed ? { dashed: true } : {}),
      ...(input.label ? { label: input.label } : {}),
      ...(input.guard ? { guard: input.guard } : {}),
      ...(input.action ? { action: input.action } : {}),
      sourceLine: input.line,
      sourceColumn: input.column,
    };

    const facts: readonly LogicFact[] = [
      fact('edge', [input.from, input.to], input.line, input.column),
    ];

    return {
      ...EMPTY_HANDLER_OUTPUT,
      edges: [edge],
      diagnostics,
      facts,
    };
  };

export const createNoteHandler =
  (diagramType: DiagramKind) =>
  (input: NoteInput): HandlerOutput => {
    const domainDiagnostics = checkDomain(['state', 'sequence'])(
      diagramType,
      'note',
      input.line,
      input.column,
    );
    if (domainDiagnostics.length > 0) {
      return {
        ...EMPTY_HANDLER_OUTPUT,
        diagnostics: domainDiagnostics,
      };
    }

    if (diagramType === 'state' && input.position === 'over') {
      return {
        ...EMPTY_HANDLER_OUTPUT,
        diagnostics: [
          {
            type: 'SEMANTIC',
            severity: 'error',
            line: input.line,
            column: input.column,
            message: `Domain Error: 'note over' is only valid inside a 'sequence' diagram.`,
          },
        ],
      };
    }

    if (diagramType === 'state' && input.targets.length !== 1) {
      return {
        ...EMPTY_HANDLER_OUTPUT,
        diagnostics: [
          {
            type: 'SEMANTIC',
            severity: 'error',
            line: input.line,
            column: input.column,
            message: `'note ${input.position}' in statechart must target a single state.`,
          },
        ],
      };
    }

    if (diagramType === 'sequence') {
      const seqNote: IRSequenceNote = {
        kind: 'note',
        position: input.position,
        targets: input.targets,
        text: input.text,
        sourceLine: input.line,
        sourceColumn: input.column,
      };
      return {
        ...EMPTY_HANDLER_OUTPUT,
        sequenceItems: [seqNote],
      };
    }

    const target = input.targets[0] ?? '';
    const noteNode: IRNode = {
      id: `__note_${input.line}_${input.column}`,
      label: input.text,
      kind: 'note',
      metadata: {
        position: input.position,
        targets: input.targets,
      },
      sourceLine: input.line,
      sourceColumn: input.column,
    };

    const noteEdge: IREdge = {
      id: `__note_link_${input.line}_${input.column}`,
      from: noteNode.id,
      to: target,
      kind: 'note-link',
      dashed: true,
      sourceLine: input.line,
      sourceColumn: input.column,
    };

    return {
      ...EMPTY_HANDLER_OUTPUT,
      nodes: [noteNode],
      edges: [noteEdge],
      facts: [
        fact('note', [input.position, ...input.targets], input.line, input.column),
      ],
    };
  };

class DiagramBuilderVisitor extends DiagramDSLVisitor<void> {
  public diagramType: DiagramKind = 'state';
  public title = '';
  public direction: DiagramDirection = 'TB';
  public theme: DiagramTheme = 'default';
  public autonumber = false;
  public handlerOutput: HandlerOutput = EMPTY_HANDLER_OUTPUT;

  private makeHandlerContext(scope = 'global', parentId?: string): HandlerContext {
    return {
      diagramType: this.diagramType,
      currentScope: scope,
      ...(parentId ? { parentId } : {}),
      handleTransition: createTransitionHandler(this.diagramType),
      handleNote: createNoteHandler(this.diagramType),
    };
  }

  public override visitProgram = (ctx: ProgramContext): void => {
    this.visit(ctx.diagramHeader());
    for (const stmt of ctx.statement()) {
      this.visit(stmt);
    }
  };

  public override visitDiagramHeader = (ctx: DiagramHeaderContext): void => {
    const typeCtx = ctx.diagramType();
    this.diagramType = parseDiagramType(typeCtx.getText());
    this.title = cleanStr(ctx.STRING().getText());

    for (const opt of ctx.headerOption()) {
      const dir = opt.directionOption();
      if (dir) {
        this.direction = parseDirection(dir.getText());
        continue;
      }
      const themeName = opt._themeName;
      if (themeName) {
        this.theme = parseTheme(themeName.getText());
        continue;
      }
      if (opt.getText().includes('autonumber')) {
        this.autonumber = true;
      }
    }
  };

  public override visitStatement = (ctx: StatementContext): void => {
    const line = ctx.start?.line ?? 1;
    const column = (ctx.start?.column ?? 0) + 1;
    const handlerCtx = this.makeHandlerContext();

    if (ctx.stateStatement()) {
      this.mergeOutput(handleStateHandler(ctx.stateStatement()!, handlerCtx));
      return;
    }

    if (ctx.flowchartStatement()) {
      this.mergeOutput(
        handleFlowchartHandler(ctx.flowchartStatement()!, handlerCtx),
      );
      return;
    }

    if (ctx.databaseDecl()) {
      const dbCtx = ctx.databaseDecl()!;
      if (this.diagramType === 'flowchart') {
        this.mergeOutput(handleFlowDatabaseDecl(dbCtx, handlerCtx));
        return;
      }
      if (this.diagramType === 'sequence') {
        const name = dbCtx._name?.text ?? '';
        const label = cleanStr(dbCtx._label?.text) || name;
        const symbol: SymbolEntry = {
          name,
          kind: 'Sequence(database)',
          scope: 'global',
          line,
          column,
        };
        const node: IRNode = {
          id: name,
          label,
          kind: 'database',
          sourceLine: line,
          sourceColumn: column,
        };
        this.mergeOutput({
          ...EMPTY_HANDLER_OUTPUT,
          nodes: [node],
          symbols: [symbol],
          facts: [fact('participant', [name, 'database'], line, column)],
        });
        return;
      }
      const diagnostics = checkDomain(['flowchart', 'sequence'])(
        this.diagramType,
        'database',
        line,
        column,
      );
      this.mergeOutput({ ...EMPTY_HANDLER_OUTPUT, diagnostics });
      return;
    }

    if (ctx.classStatement() || ctx.erStatement() || ctx.sequenceStatement()) {
      // Handled by Anh Đình / Anh Gia in their branches.
      return;
    }

    if (ctx.commonTransition()) {
      const t = ctx.commonTransition()!;
      this.mergeOutput(
        handlerCtx.handleTransition({
          from: t._from_?.text ?? '',
          to: t._to?.text ?? '',
          dashed: t._arrow?.text === '-->',
          guard: t._guard?.getText(),
          label: cleanStr(t._label?.text) || undefined,
          action: cleanStr(t._action?.text) || undefined,
          line,
          column,
        }),
      );
      return;
    }

    if (ctx.noteStatement()) {
      const n = ctx.noteStatement()!;
      this.mergeOutput(
        handlerCtx.handleNote({
          position: parseNotePosition(n),
          targets: n.ID().map((idNode) => idNode.getText()),
          text: cleanStr(n.STRING().getText()),
          line,
          column,
        }),
      );
    }
  };

  private mergeOutput(out: HandlerOutput): void {
    this.handlerOutput = {
      nodes: [...this.handlerOutput.nodes, ...out.nodes],
      edges: [...this.handlerOutput.edges, ...out.edges],
      groups: [...this.handlerOutput.groups, ...out.groups],
      sequenceItems: [...this.handlerOutput.sequenceItems, ...out.sequenceItems],
      symbols: [...this.handlerOutput.symbols, ...out.symbols],
      diagnostics: [...this.handlerOutput.diagnostics, ...out.diagnostics],
      facts: [...this.handlerOutput.facts, ...out.facts],
    };
  }
}

interface PipelineState {
  readonly diagramIR: DiagramIR;
  readonly symbolTable: readonly SymbolEntry[];
  readonly logicFacts: readonly LogicFact[];
  readonly diagnostics: readonly CompilerDiagnostic[];
  readonly sceneGraph?: SceneGraph;
}

const runSemanticValidation = (state: PipelineState): PipelineState => {
  const validatorDiagnostics = graphValidator({
    diagramIR: state.diagramIR,
    symbolTable: state.symbolTable,
    logicFacts: state.logicFacts,
  });

  return {
    ...state,
    diagnostics: [...state.diagnostics, ...validatorDiagnostics],
  };
};

const runLayoutPass = (state: PipelineState): PipelineState => {
  const { diagramType } = state.diagramIR;
  if (
    diagramType === 'state' ||
    diagramType === 'flowchart' ||
    diagramType === 'class' ||
    diagramType === 'er'
  ) {
    return {
      ...state,
      sceneGraph: graphLayout(state.diagramIR),
    };
  }
  return state;
};

export function compileDSL(sourceCode: string): CompilationResult {
  const lexicalListener = new TypedSyntaxErrorListener('LEXICAL');
  const syntaxListener = new TypedSyntaxErrorListener('SYNTAX');

  const inputStream = CharStream.fromString(sourceCode);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(lexicalListener);

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(syntaxListener);

  const tree = parser.program();
  const parseTreeString = tree.toStringTree(parser.ruleNames, parser);

  const syntaxDiagnostics = [...lexicalListener.errors, ...syntaxListener.errors];

  const visitor = new DiagramBuilderVisitor();
  if (syntaxDiagnostics.length === 0) {
    visitor.visit(tree);
  }

  const diagramIR: DiagramIR = {
    diagramType: visitor.diagramType,
    title: visitor.title,
    direction: visitor.direction,
    theme: visitor.theme,
    ...(visitor.autonumber ? { autonumber: true } : {}),
    nodes: visitor.handlerOutput.nodes,
    edges: visitor.handlerOutput.edges,
    groups: visitor.handlerOutput.groups,
    sequenceItems: visitor.handlerOutput.sequenceItems,
  };

  const initialState: PipelineState = {
    diagramIR,
    symbolTable: visitor.handlerOutput.symbols,
    logicFacts: visitor.handlerOutput.facts,
    diagnostics: [...syntaxDiagnostics, ...visitor.handlerOutput.diagnostics],
  };

  const finalState = pipe(
    initialState,
    whenNoSyntaxErrors(runSemanticValidation),
    whenNoSyntaxErrors((state) =>
      state.diagnostics.some((d) => d.severity === 'error')
        ? state
        : runLayoutPass(state),
    ),
  );

  return {
    success: finalState.diagnostics.every((d) => d.severity !== 'error'),
    diagramType: visitor.diagramType,
    diagramIR: finalState.diagramIR,
    ...(finalState.sceneGraph ? { sceneGraph: finalState.sceneGraph } : {}),
    parseTreeRoot: {
      name: 'program',
      kind: 'rule',
      text: parseTreeString,
      children: [],
    },
    diagnostics: finalState.diagnostics,
    symbolTable: finalState.symbolTable,
    logicFacts: finalState.logicFacts,
  };
}
