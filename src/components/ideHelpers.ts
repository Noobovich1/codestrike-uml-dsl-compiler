import type {
  CompilerDiagnostic,
  LogicFact,
  ParseTreeNode,
  SymbolEntry,
} from '../compiler/core/ast';

export interface SymbolFilter {
  readonly query: string;
  readonly kind: string;
  readonly scope: string;
}

export interface MonacoMarkerLike {
  readonly startLineNumber: number;
  readonly startColumn: number;
  readonly endLineNumber: number;
  readonly endColumn: number;
  readonly message: string;
  readonly severity: number;
}

export function filterSymbols(
  symbols: readonly SymbolEntry[],
  filter: SymbolFilter,
): readonly SymbolEntry[] {
  const q = filter.query.trim().toLowerCase();
  return symbols.filter((sym) => {
    if (filter.kind !== 'all' && sym.kind !== filter.kind) {
      return false;
    }
    if (filter.scope !== 'all' && sym.scope !== filter.scope) {
      return false;
    }
    if (q.length > 0) {
      const haystack = `${sym.name} ${sym.kind} ${sym.scope}`.toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });
}

export function collectUniqueSymbolValues(symbols: readonly SymbolEntry[]): {
  readonly kinds: readonly string[];
  readonly scopes: readonly string[];
} {
  const kinds = [...new Set(symbols.map((s) => s.kind))].sort();
  const scopes = [...new Set(symbols.map((s) => s.scope))].sort();
  return { kinds, scopes };
}

export function formatLogicFact(fact: LogicFact): string {
  return `${fact.predicate}(${fact.args.join(', ')})`;
}

export function buildMonacoMarkers(
  diagnostics: readonly CompilerDiagnostic[],
  severityMap: { readonly error: number; readonly warning: number },
): readonly MonacoMarkerLike[] {
  return diagnostics.map((diag) => ({
    startLineNumber: Math.max(1, diag.line),
    startColumn: Math.max(1, diag.column),
    endLineNumber: Math.max(1, diag.line),
    endColumn: Math.max(
      Math.max(1, diag.column) + 1,
      diag.endColumn ?? diag.column + 10,
    ),
    message: `[${diag.type}] ${diag.message}`,
    severity: diag.severity === 'warning' ? severityMap.warning : severityMap.error,
  }));
}

export function collectExpandablePaths(
  node: ParseTreeNode | undefined,
  path: string = '0',
): readonly string[] {
  if (!node || node.children.length === 0) {
    return [];
  }
  const childPaths = node.children.flatMap((child, idx) =>
    collectExpandablePaths(child, `${path}.${idx}`),
  );
  return [path, ...childPaths];
}

export function collectExpandablePathsUpToDepth(
  node: ParseTreeNode | undefined,
  maxDepth: number,
  depth: number = 0,
  path: string = '0',
): readonly string[] {
  if (!node || node.children.length === 0 || depth >= maxDepth) {
    return [];
  }
  const childPaths = node.children.flatMap((child, idx) =>
    collectExpandablePathsUpToDepth(child, maxDepth, depth + 1, `${path}.${idx}`),
  );
  return [path, ...childPaths];
}

export function countParseTreeNodes(node: ParseTreeNode | undefined): number {
  if (!node) {
    return 0;
  }
  return 1 + node.children.reduce((sum, child) => sum + countParseTreeNodes(child), 0);
}
