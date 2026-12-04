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
  type DiagramTypeContext,
  type HeaderOptionContext,
  type DirectionOptionContext,
  type StatementContext,
  type StateStatementContext,
  type StateDeclContext,
  type CompositeDeclContext,
  type PseudoDeclContext,
  type FlowchartStatementContext,
  type NodeDeclContext,
  type GroupDeclContext,
  type FlowEdgeContext,
  type ClassStatementContext,
  type PackageDeclContext,
  type ClassDeclContext,
  type InterfaceDeclContext,
  type EnumDeclContext,
  type ClassRelationContext,
  type ErStatementContext,
  type EntityDeclContext,
  type ErRelationContext,
  type SequenceStatementContext,
  type ParticipantDeclContext,
  type ActivationStmtContext,
  type LoopBlockContext,
  type OptBlockContext,
  type AltBlockContext,
  type ParBlockContext,
  type CommonTransitionContext,
  type NoteStatementContext,
  type ExprContext,
} from '../../generated/DiagramDSLParser';
import { DiagramDSLVisitor } from '../../generated/DiagramDSLVisitor';
import type {
  CompilationResult,
  CompilerDiagnostic,
  DiagramDirection,
  DiagramKind,
  DiagramIR,
  DiagramTheme,
  HandlerOutput,
  SymbolEntry,
} from './ast';
import { EMPTY_HANDLER_OUTPUT, checkDomain } from './fp/combinators';
import {
  handleStateHandler,
} from './handlers/stateHandler';
import {
  handleFlowchartHandler,
} from './handlers/flowchartHandler';
import { graphValidator } from './validators/graphValidator';

class SyntaxErrorListener extends BaseErrorListener {
  public errors: CompilerDiagnostic[] = [];

  public override syntaxError<S extends Token, _T extends ATNSimulator>(
    _recognizer: unknown,
    _offendingSymbol: S | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    _e: RecognitionException | null,
  ): void {
    this.errors.push({
      line,
      column: charPositionInLine + 1,
      message: msg,
      type: 'SYNTAX',
      severity: 'error',
    });
  }
}

const cleanStr = (raw?: string | null): string =>
  raw ? raw.replace(/^"|"$/g, '') : '';

const parseDiagramType = (raw: string): DiagramKind => {
  const map: Record<string, DiagramKind> = {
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
      return 'TB';
    case 'BT':
    case 'bottom to top':
      return 'BT';
    case 'LR':
    case 'left to right':
      return 'LR';
    case 'RL':
    case 'right to left':
      return 'RL';
    case 'vertical':
      return 'TB';
    case 'horizontal':
      return 'LR';
    default:
      return 'TB';
  }
};

const parseTheme = (raw?: string): DiagramTheme => {
  const valid: DiagramTheme[] = ['default', 'neutral', 'dark', 'forest', 'base'];
  return valid.includes(raw as DiagramTheme) ? (raw as DiagramTheme) : 'default';
};

class DiagramBuilderVisitor extends DiagramDSLVisitor<void> {
  public diagramType: DiagramKind = 'state';
  public title = '';
  public direction: DiagramDirection = 'TB';
  public theme: DiagramTheme = 'default';
  public autonumber = false;
  public symbolTable: SymbolEntry[] = [];
  public logicFacts: { predicate: string; args: readonly string[]; line?: number; column?: number }[] = [];
  public diagnostics: CompilerDiagnostic[] = [];
  public handlerOutput: HandlerOutput = EMPTY_HANDLER_OUTPUT;

  public override visitProgram = (ctx: ProgramContext): void => {
    this.visit(ctx.diagramHeader());
    for (const stmt of ctx.statement()) {
      this.visit(stmt);
    }
  };

  public override visitDiagramHeader = (ctx: DiagramHeaderContext): void => {
    const typeCtx = ctx.diagramType();
    this.diagramType = parseDiagramType(typeCtx.getText());
    this.title = cleanStr(ctx.STRING().text);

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
    const domainCheck = (allowed: readonly DiagramKind[], construct: string) =>
      checkDomain(allowed, construct, ctx.start?.line ?? 1, ctx.start?.charPositionInLine ?? 0)(this.diagramType);

    if (ctx.stateStatement()) {
      const d = domainCheck(['state'], 'state statement');
      if (d.length > 0) {
        this.diagnostics.push(...d);
        return;
      }
      const out = handleStateHandler(ctx.stateStatement(), {
        diagramType: this.diagramType,
        currentScope: 'global',
        handleTransition: () => EMPTY_HANDLER_OUTPUT,
        handleNote: () => EMPTY_HANDLER_OUTPUT,
      });
      this.mergeOutput(out);
      return;
    }
    if (ctx.flowchartStatement()) {
      const d = domainCheck(['flowchart'], 'flowchart statement');
      if (d.length > 0) {
        this.diagnostics.push(...d);
        return;
      }
      const out = handleFlowchartHandler(ctx.flowchartStatement(), {
        diagramType: this.diagramType,
        currentScope: 'global',
        handleTransition: () => EMPTY_HANDLER_OUTPUT,
        handleNote: () => EMPTY_HANDLER_OUTPUT,
      });
      this.mergeOutput(out);
      return;
    }
    if (ctx.databaseDecl()) {
      const d = domainCheck(['flowchart', 'sequence'], 'database');
      if (d.length > 0) {
        this.diagnostics.push(...d);
        return;
      }
    }
    if (ctx.classStatement() || ctx.erStatement() || ctx.sequenceStatement()) {
      // Handled by Anh Đình / Anh Gia in their branches; emit diagnostics placeholder.
      return;
    }
    if (ctx.commonTransition()) {
      const d = domainCheck(['state', 'flowchart', 'sequence'], 'transition');
      if (d.length > 0) {
        this.diagnostics.push(...d);
        return;
      }
    }
    if (ctx.noteStatement()) {
      const d = domainCheck(['state', 'flowchart', 'sequence'], 'note');
      if (d.length > 0) {
        this.diagnostics.push(...d);
        return;
      }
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
    this.symbolTable = this.handlerOutput.symbols;
    this.logicFacts = this.handlerOutput.facts;
    this.diagnostics = [...this.diagnostics, ...out.diagnostics];
  };
}

export function compileDSL(sourceCode: string): CompilationResult {
  const errorListener = new SyntaxErrorListener();

  const inputStream = CharStream.fromString(sourceCode);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(errorListener);

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(errorListener);

  const tree = parser.program();
  const parseTreeString = tree.toStringTree(parser.ruleNames, parser);

  const visitor = new DiagramBuilderVisitor();
  if (errorListener.errors.length === 0) {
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

  const validatorDiagnostics = graphValidator({
    diagramIR,
    symbolTable: visitor.symbolTable,
    logicFacts: visitor.logicFacts,
  });

  const allDiagnostics = [
    ...errorListener.errors,
    ...visitor.diagnostics,
    ...validatorDiagnostics,
  ];

  return {
    success: allDiagnostics.every((d) => d.severity !== 'error'),
    diagramType: visitor.diagramType,
    diagramIR,
    parseTreeRoot: {
      name: 'program',
      kind: 'rule',
      text: parseTreeString,
      children: [],
    },
    diagnostics: allDiagnostics,
    symbolTable: visitor.symbolTable,
    logicFacts: visitor.logicFacts,
  };
}
