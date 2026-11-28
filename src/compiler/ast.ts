export interface CompilerError {
  line: number;
  column: number;
  message: string;
  type: 'SYNTAX' | 'SEMANTIC';
}

export interface SymbolEntry {
  name: string;
  kind: string;
  scope: string;
  line: number;
}

export interface CompilationResult {
  success: boolean;
  diagramType: string;
  mermaidCode: string;
  parseTree: string;
  errors: CompilerError[];
  symbolTable: SymbolEntry[];
}