import { CharStream, CommonTokenStream, BaseErrorListener, RecognitionException, Token, ATNSimulator } from 'antlr4ng';
import { DiagramDSLLexer } from '../generated/DiagramDSLLexer';
import { DiagramDSLParser, ProgramContext, StateDeclContext, TransitionContext } from '../generated/DiagramDSLParser';
import { DiagramDSLVisitor } from '../generated/DiagramDSLVisitor';
import type { CompilationResult, CompilerError, SymbolEntry } from './ast';

// 1. Custom Syntax Error Listener (Catches Grammar/Lexing Errors)
class SyntaxErrorListener extends BaseErrorListener {
  public errors: CompilerError[] = [];

  public override syntaxError<S extends Token, _T extends ATNSimulator>(
    _recognizer: unknown,
    _offendingSymbol: S | null,
    line: number,
    charPositionInLine: number,
    msg: string,
    _e: RecognitionException | null
  ): void {
    this.errors.push({
      line,
      column: charPositionInLine + 1,
      message: msg,
      type: 'SYNTAX',
    });
  }
}

// 2. Semantic Visitor & Code Generator
class CustomVisitor extends DiagramDSLVisitor<void> {
  public symbolTable = new Map<string, SymbolEntry>();
  public errors: CompilerError[] = [];
  public mermaidLines: string[] = [];
  public diagramType = 'state';

  public override visitProgram = (ctx: ProgramContext): void => {
    this.diagramType = ctx.diagramType().getText();
    if (this.diagramType === 'state') {
      this.mermaidLines.push('stateDiagram-v2');
    }
    this.visitChildren(ctx);
  };

  public override visitStateDecl = (ctx: StateDeclContext): void => {
    const id = ctx.ID(0)!.getText();
    const line = ctx.start?.line ?? 1;

    // Semantic Check 1: Duplicate Declaration
    if (this.symbolTable.has(id)) {
      this.errors.push({
        line,
        column: (ctx.start?.column ?? 0) + 1,
        message: `Duplicate state declaration: '${id}' is already defined.`,
        type: 'SEMANTIC',
      });
      return;
    }

    this.symbolTable.set(id, { name: id, kind: 'State', line });

    const modifier = ctx._modifier?.text;
    if (modifier === 'initial') {
      this.mermaidLines.push(`    [*] --> ${id}`);
    }
  };

  public override visitTransition = (ctx: TransitionContext): void => {
    const from = ctx._from_!.text!;
    const to = ctx._to!.text!;
    const label = ctx._label ? ` : ${ctx._label.text?.replace(/"/g, '')}` : '';
    const line = ctx.start?.line ?? 1;

    // Semantic Check 2: Undeclared State Reference
    if (!this.symbolTable.has(from)) {
      this.errors.push({
        line,
        column: (ctx._from_?.column ?? 0) + 1,
        message: `Undeclared state '${from}'. Declare it with 'state ${from}' first.`,
        type: 'SEMANTIC',
      });
    }
    if (!this.symbolTable.has(to)) {
      this.errors.push({
        line,
        column: (ctx._to?.column ?? 0) + 1,
        message: `Undeclared state '${to}'. Declare it with 'state ${to}' first.`,
        type: 'SEMANTIC',
      });
    }

    this.mermaidLines.push(`    ${from} --> ${to}${label}`);
  };
}

// 3. Main Compile Function (Called by Frontend)
export function compileDSL(sourceCode: string): CompilationResult {
  const errorListener = new SyntaxErrorListener();

  // Step A: Lexing
  const inputStream = CharStream.fromString(sourceCode);
  const lexer = new DiagramDSLLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(errorListener);

  // Step B: Parsing
  const tokenStream = new CommonTokenStream(lexer);
  const parser = new DiagramDSLParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(errorListener);

  const tree = parser.program();

  // Step C: Semantic Analysis & Code Gen
  const visitor = new CustomVisitor();
  if (errorListener.errors.length === 0) {
    visitor.visit(tree);
  }

  const allErrors = [...errorListener.errors, ...visitor.errors];

  return {
    success: allErrors.length === 0,
    diagramType: visitor.diagramType,
    mermaidCode: visitor.mermaidLines.join('\n'),
    errors: allErrors,
    symbolTable: Array.from(visitor.symbolTable.values()),
  };
}