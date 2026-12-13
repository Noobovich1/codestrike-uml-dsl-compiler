import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type {
  CompilationResult,
  CompilerDiagnostic,
  LogicFact,
  ParseTreeNode,
  SymbolEntry,
} from '../src/compiler/core/ast';
import type { ExampleCase } from '../src/examples/types';
import {
  DSL_KEYWORDS,
  DSL_LANGUAGE_ID,
  DSL_SNIPPETS,
  registerDslLanguage,
} from '../src/components/monacoDslLanguage';
import {
  buildMonacoMarkers,
  collectExpandablePaths,
  collectUniqueSymbolValues,
  filterSymbols,
  formatLogicFact,
} from '../src/components/ideHelpers';
import { Navbar } from '../src/components/Navbar';
import { DiagnosticsAndSymbols } from '../src/components/DiagnosticsAndSymbols';
import { ParseTreeViewer } from '../src/components/ParseTreeViewer';
import { DEFAULT_EXAMPLES } from '../src/components/defaultExamples';

describe('Monaco DSL Language Registration (HMR-safe)', () => {
  it('defines diagram-dsl keywords and snippets covering all 5 UML domains', () => {
    expect(DSL_LANGUAGE_ID).toBe('diagram-dsl');
    for (const kw of [
      'flowchart',
      'statechart',
      'classdiagram',
      'erdiagram',
      'sequence',
      'start',
      'decide',
      'composite',
      'abstract',
      'interface',
      'entity',
      'primary',
      'ref',
      'actor',
      'participant',
      'activate',
      'alt',
      'par',
      'end',
    ]) {
      expect(DSL_KEYWORDS).toContain(kw);
    }

    const snippetLabels = DSL_SNIPPETS.map((s) => s.label);
    expect(snippetLabels).toContain('flowchart');
    expect(snippetLabels).toContain('statechart');
    expect(snippetLabels).toContain('classdiagram');
    expect(snippetLabels).toContain('erdiagram');
    expect(snippetLabels).toContain('sequence');
  });

  it('registers diagram-dsl only once per Monaco instance (HMR-safe)', () => {
    const registeredLanguages: { id: string }[] = [];
    const register = vi.fn((lang: { id: string }) => {
      registeredLanguages.push(lang);
    });
    const setLanguageConfiguration = vi.fn();
    const setMonarchTokensProvider = vi.fn();
    const registerCompletionItemProvider = vi.fn();

    const mockMonaco = {
      languages: {
        getLanguages: () => registeredLanguages,
        register,
        setLanguageConfiguration,
        setMonarchTokensProvider,
        registerCompletionItemProvider,
        CompletionItemKind: { Keyword: 17, Snippet: 27 },
        CompletionItemInsertTextRule: { InsertAsSnippet: 4 },
      },
    };

    registerDslLanguage(mockMonaco as unknown as Parameters<typeof registerDslLanguage>[0]);
    registerDslLanguage(mockMonaco as unknown as Parameters<typeof registerDslLanguage>[0]);

    expect(register).toHaveBeenCalledTimes(1);
    expect(setLanguageConfiguration).toHaveBeenCalledTimes(1);
    expect(setMonarchTokensProvider).toHaveBeenCalledTimes(1);
    expect(registerCompletionItemProvider).toHaveBeenCalledTimes(1);
  });
});

describe('IDE Pure Helpers', () => {
  const symbols: readonly SymbolEntry[] = [
    { name: 'User', kind: 'actor', scope: 'global', line: 2, column: 3 },
    { name: 'API', kind: 'participant', scope: 'global', line: 3, column: 3 },
    { name: 'id', kind: 'attribute', scope: 'Order', line: 6, column: 5 },
  ];

  it('filters symbols by search query, kind, and scope', () => {
    expect(filterSymbols(symbols, { query: 'api', kind: 'all', scope: 'all' })).toHaveLength(1);
    expect(filterSymbols(symbols, { query: '', kind: 'actor', scope: 'all' })).toHaveLength(1);
    expect(filterSymbols(symbols, { query: '', kind: 'all', scope: 'Order' })).toHaveLength(1);
    expect(filterSymbols(symbols, { query: '', kind: 'all', scope: 'all' })).toHaveLength(3);
  });

  it('collects unique sorted kinds and scopes', () => {
    const { kinds, scopes } = collectUniqueSymbolValues(symbols);
    expect(kinds).toEqual(['actor', 'attribute', 'participant']);
    expect(scopes).toEqual(['Order', 'global']);
  });

  it('formats logic facts as Prolog-style predicates', () => {
    const fact: LogicFact = {
      predicate: 'participant',
      args: ['API', 'participant'],
      line: 3,
      column: 3,
    };
    expect(formatLogicFact(fact)).toBe('participant(API, participant)');
  });

  it('builds Monaco markers with correct severity and column ranges', () => {
    const diagnostics: readonly CompilerDiagnostic[] = [
      { type: 'SYNTAX', severity: 'error', line: 4, column: 2, endColumn: 9, message: 'Unexpected token' },
      { type: 'SEMANTIC', severity: 'warning', line: 8, column: 1, message: 'Unclosed activation' },
    ];
    const markers = buildMonacoMarkers(diagnostics, { error: 8, warning: 4 });
    expect(markers).toHaveLength(2);
    expect(markers[0]).toMatchObject({
      startLineNumber: 4,
      startColumn: 2,
      endColumn: 9,
      severity: 8,
      message: '[SYNTAX] Unexpected token',
    });
    expect(markers[1]).toMatchObject({
      startLineNumber: 8,
      startColumn: 1,
      severity: 4,
      message: '[SEMANTIC] Unclosed activation',
    });
  });

  it('collects expandable node paths from a ParseTreeNode tree', () => {
    const tree: ParseTreeNode = {
      name: 'program',
      kind: 'rule',
      line: 1,
      column: 1,
      children: [
        {
          name: 'diagramHeader',
          kind: 'rule',
          line: 1,
          column: 1,
          children: [{ name: 'STRING', kind: 'token', text: '"Demo"', line: 1, column: 10, children: [] }],
        },
        { name: 'EOF', kind: 'token', text: '<EOF>', line: 2, column: 1, children: [] },
      ],
    };
    expect(collectExpandablePaths(tree)).toEqual(['0', '0.0']);
  });
});

describe('IDE Components (Navbar, DiagnosticsAndSymbols, ParseTreeViewer)', () => {
  const sampleResult: CompilationResult = {
    success: true,
    diagramType: 'sequence',
    diagramIR: {
      diagramType: 'sequence',
      title: 'Demo',
      direction: 'TB',
      theme: 'default',
      nodes: [],
      edges: [],
      groups: [],
      sequenceItems: [],
    },
    diagnostics: [
      { type: 'SEMANTIC', severity: 'warning', line: 6, column: 2, message: 'Unclosed activation for API' },
    ],
    symbolTable: [
      { name: 'API', kind: 'participant', scope: 'global', line: 3, column: 3 },
    ],
    logicFacts: [
      { predicate: 'participant', args: ['API', 'participant'], line: 3, column: 3 },
    ],
  };

  it('renders Navbar with valid presets, error demos, status badge, and SVG/PNG export buttons', () => {
    const validCount = DEFAULT_EXAMPLES.filter((e: ExampleCase) => e.category === 'valid').length;
    const errorCount = DEFAULT_EXAMPLES.filter((e: ExampleCase) => e.category === 'error').length;
    expect(validCount).toBe(5);
    expect(errorCount).toBeGreaterThanOrEqual(1);

    const html = renderToStaticMarkup(
      createElement(Navbar, {
        examples: DEFAULT_EXAMPLES,
        activeExampleId: DEFAULT_EXAMPLES[0].id,
        onSelectExample: () => {},
        result: sampleResult,
        onExportSvg: () => {},
        onExportPng: () => {},
        canExport: true,
      }),
    );

    expect(html).toContain('Valid Presets');
    expect(html).toContain('Error Demos');
    expect(html).toContain('1 Warning');
    expect(html).toContain('Export SVG');
    expect(html).toContain('Export PNG');
  });

  it('renders DiagnosticsAndSymbols tabs (Diagnostics, Symbol Table, Logic Facts) with WAI-ARIA roles', () => {
    const html = renderToStaticMarkup(
      createElement(DiagnosticsAndSymbols, {
        result: sampleResult,
        onJumpToLine: () => {},
      }),
    );

    expect(html).toContain('Diagnostics');
    expect(html).toContain('Symbol Table');
    expect(html).toContain('Logic Facts (KB)');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain('Unclosed activation for API');
  });

  it('renders ParseTreeViewer with Rule/Token badges and Expand/Collapse All controls', () => {
    const root: ParseTreeNode = {
      name: 'program',
      kind: 'rule',
      line: 1,
      column: 1,
      children: [
        { name: 'ID', kind: 'token', text: 'API', line: 2, column: 3, children: [] },
      ],
    };

    const html = renderToStaticMarkup(
      createElement(ParseTreeViewer, {
        root,
        onJumpToLine: () => {},
      }),
    );

    expect(html).toContain('Expand All');
    expect(html).toContain('Collapse All');
    expect(html).toContain('RULE');
    expect(html).toContain('TOKEN');
    expect(html).toContain('program');
    expect(html).toContain('API');
  });
});
