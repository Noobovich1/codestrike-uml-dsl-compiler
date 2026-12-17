import {
  BaseErrorListener,
  type ATNSimulator,
  type RecognitionException,
  type Recognizer,
  type Token,
} from 'antlr4ng';
import type { CompilerDiagnostic } from './ast';

export type SyntaxErrorKind = 'LEXICAL' | 'SYNTAX';

function computeEndColumn(
  kind: SyntaxErrorKind,
  startColumn: number,
  offendingSymbol: Token | null,
  msg: string,
): number {
  if (offendingSymbol && offendingSymbol.type !== -1) {
    const tokenText = offendingSymbol.text;
    if (tokenText && tokenText !== '<EOF>') {
      return startColumn + Math.max(1, tokenText.length);
    }
    if (
      typeof offendingSymbol.start === 'number' &&
      typeof offendingSymbol.stop === 'number' &&
      offendingSymbol.stop >= offendingSymbol.start
    ) {
      return startColumn + (offendingSymbol.stop - offendingSymbol.start + 1);
    }
  }

  if (kind === 'LEXICAL') {
    const match = msg.match(/token recognition error at:\s*'([^']*)'/);
    if (match && match[1].length > 0) {
      return startColumn + match[1].length;
    }
  }

  return startColumn + 1;
}

/**
 * Dedicated ANTLR4 error listener capturing either LEXICAL errors (from
 * `DiagramDSLLexer`) or SYNTAX errors (from `DiagramDSLParser`) with exact
 * 1-based `line`, `column`, and `endColumn`.
 */
export class SyntaxErrorListener extends BaseErrorListener {
  readonly kind: SyntaxErrorKind;
  readonly diagnostics: CompilerDiagnostic[] = [];

  constructor(kind: SyntaxErrorKind = 'SYNTAX') {
    super();
    this.kind = kind;
  }

  override syntaxError<S extends Token, T extends ATNSimulator>(
    _recognizer: Recognizer<T>,
    offendingSymbol: S | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    _e: RecognitionException | null,
  ): void {
    const column = Math.max(1, charPositionInLine + 1);
    const endColumn = computeEndColumn(this.kind, column, offendingSymbol, msg);

    this.diagnostics.push({
      type: this.kind,
      severity: 'error',
      line,
      column,
      endColumn,
      message: msg,
    });
  }
}

export class LexicalErrorListener extends SyntaxErrorListener {
  constructor() {
    super('LEXICAL');
  }
}

export function createErrorListeners(): {
  readonly lexicalListener: LexicalErrorListener;
  readonly syntaxListener: SyntaxErrorListener;
} {
  return {
    lexicalListener: new LexicalErrorListener(),
    syntaxListener: new SyntaxErrorListener('SYNTAX'),
  };
}
