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
} from '../../generated/DiagramDSLParser';
import type {
  CompilationResult,
  CompilerDiagnostic,
  DiagramDirection,
  DiagramKind,
  DiagramTheme,
} from './ast';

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
};

const parseTheme = (raw?: string): DiagramTheme => {
  const valid: readonly DiagramTheme[] = ['default', 'neutral', 'dark', 'forest', 'base'];
  return valid.includes(raw as DiagramTheme) ? (raw as DiagramTheme) : 'default';
};

function extractHeaderMetadata(tree: ProgramContext): {
  diagramType: DiagramKind;
  title: string;
  direction: DiagramDirection;
  theme: DiagramTheme;
  autonumber: boolean;
} {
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

  title = cleanStr(header.STRING()?.getText());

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

/**
 * Milestone 0.5 baseline compiler entrypoint.
 * Full FP pipeline, handlers, validators, and layout engines are wired in feature branches.
 */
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
  const meta = errorListener.errors.length === 0
    ? extractHeaderMetadata(tree)
    : {
        diagramType: 'state' as DiagramKind,
        title: '',
        direction: 'TB' as DiagramDirection,
        theme: 'default' as DiagramTheme,
        autonumber: false,
      };

  const diagnostics = errorListener.errors;

  return {
    success: diagnostics.every((d) => d.severity !== 'error'),
    diagramType: meta.diagramType,
    diagramIR: {
      diagramType: meta.diagramType,
      title: meta.title,
      direction: meta.direction,
      theme: meta.theme,
      autonumber: meta.autonumber,
      nodes: [],
      edges: [],
      groups: [],
    },
    parseTreeRoot: {
      name: 'program',
      kind: 'rule',
      text: parseTreeString,
      children: [],
    },
    diagnostics,
    symbolTable: [],
    logicFacts: [],
  };
}
