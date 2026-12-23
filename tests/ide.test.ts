import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App';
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
import { SvgDiagramCanvas } from '../src/renderer/SvgDiagramCanvas';
import { compileDSL } from '../src/compiler/core/compiler';
import {
  ALL_EXAMPLES,
  DEFAULT_EXAMPLE,
  ERROR_EXAMPLES,
  VALID_EXAMPLES,
} from '../src/examples';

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
    const validCount = ALL_EXAMPLES.filter((e: ExampleCase) => e.category === 'valid').length;
    const errorCount = ALL_EXAMPLES.filter((e: ExampleCase) => e.category === 'error').length;
    expect(validCount).toBe(6);
    expect(errorCount).toBe(15);

    const html = renderToStaticMarkup(
      createElement(Navbar, {
        examples: ALL_EXAMPLES,
        activeExampleId: DEFAULT_EXAMPLE.id,
        onSelectExample: () => {},
        result: sampleResult,
        onExportSvg: () => {},
        onExportPng: () => {},
        canExport: true,
      }),
    );

    expect(html).toContain('CsUML');
    expect(html).not.toContain('CodeStrike UML-DSL');
    expect(html).toContain('Valid Presets');
    expect(html).toContain('Error Demos');
    expect(html).toContain('Error Demo — Missing Interface Method (Rule 1)');
    expect(html).toContain('Error Demo — Broken FK Target (Rule 2)');
    expect(html).toContain('Error Demo — Inheritance Cycle (Rule 3)');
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

describe('Example Registry (src/examples/index.ts) & Live compileDSL Integration', () => {
  it('merges all 5 domains in VALID_EXAMPLES and all 15 State/Flow + Class/ER + Sequence demos in ERROR_EXAMPLES with unique IDs', () => {
    expect(ALL_EXAMPLES.length).toBe(VALID_EXAMPLES.length + ERROR_EXAMPLES.length);
    expect(VALID_EXAMPLES.length).toBe(6);
    expect(ERROR_EXAMPLES.length).toBe(15);
    expect(DEFAULT_EXAMPLE.id).toBe('blank-scratchpad');
    expect(DEFAULT_EXAMPLE.code).toBe('');

    const ids = ALL_EXAMPLES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);

    const validDomains = new Set(VALID_EXAMPLES.map((e) => e.diagramType));
    expect(validDomains).toEqual(new Set(['flowchart', 'state', 'class', 'er', 'sequence']));

    const stateFlowErrors = ERROR_EXAMPLES.filter(
      (e) => e.diagramType === 'flowchart' || e.diagramType === 'state',
    );
    const classErErrors = ERROR_EXAMPLES.filter(
      (e) => e.diagramType === 'class' || e.diagramType === 'er',
    );
    const sequenceErrors = ERROR_EXAMPLES.filter((e) => e.diagramType === 'sequence');
    expect(stateFlowErrors).toHaveLength(6);
    expect(classErErrors).toHaveLength(6);
    expect(sequenceErrors).toHaveLength(3);
  });

  it('compiles all valid presets across all 5 domains cleanly via compileDSL into SceneGraph', () => {
    expect(VALID_EXAMPLES).toHaveLength(6);

    for (const ex of VALID_EXAMPLES) {
      const res = compileDSL(ex.code);
      expect(res.success, `${ex.id} should compile cleanly`).toBe(true);
      expect(res.diagnostics.filter((d) => d.severity === 'error')).toHaveLength(0);
      if (ex.id === 'blank-scratchpad') {
        expect(res.sceneGraph).toBeUndefined();
        continue;
      }
      expect(res.parseTreeRoot).toBeDefined();
      expect(res.diagramIR).toBeDefined();
      expect(res.symbolTable.length).toBeGreaterThan(0);
      expect(res.logicFacts.length).toBeGreaterThan(0);
      expect(res.sceneGraph, `${ex.id} should produce a SceneGraph`).toBeDefined();
    }
  });

  it('produces expected diagnostics for every State/Flow, Class/ER, and Sequence error/warning demo', () => {
    const warningIds = new Set([
      'sequence-warning-unclosed-activation',
      'warning-rule5-unreachable-isolated',
    ]);

    for (const ex of ERROR_EXAMPLES) {
      const res = compileDSL(ex.code);
      expect(res.parseTreeRoot).toBeDefined();
      if (warningIds.has(ex.id)) {
        expect(res.success, `${ex.id} warning should not block rendering`).toBe(true);
        expect(res.sceneGraph, `${ex.id} should still render SceneGraph`).toBeDefined();
        expect(
          res.diagnostics.some((d) => d.type === 'SEMANTIC' && d.severity === 'warning'),
        ).toBe(true);
      } else if (ex.id === 'error-lexical-char') {
        expect(res.success).toBe(false);
        expect(res.diagnostics.some((d) => d.type === 'LEXICAL' && d.severity === 'error')).toBe(
          true,
        );
      } else if (ex.id === 'error-syntax-missing-end') {
        expect(res.success).toBe(false);
        expect(res.diagnostics.some((d) => d.type === 'SYNTAX' && d.severity === 'error')).toBe(
          true,
        );
      } else {
        expect(res.success, `${ex.id} should fail compilation`).toBe(false);
        expect(
          res.diagnostics.some((d) => d.type === 'SEMANTIC' && d.severity === 'error'),
          `${ex.id} should report a SEMANTIC error`,
        ).toBe(true);
      }
    }
  });

  it('renders live Sequence presets end-to-end through compileDSL into SvgDiagramCanvas', () => {
    const payment = VALID_EXAMPLES.find((e) => e.id === 'sequence-payment-gateway')!;
    const paymentRes = compileDSL(payment.code);
    const paymentSvg = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: paymentRes, onSelectLine: () => {} }),
    );
    expect(paymentSvg).toContain('<svg');
    expect(paymentSvg).toContain('Web Client');
    expect(paymentSvg).toContain('API Gateway');
    expect(paymentSvg).toContain('Orders DB');
    expect(paymentSvg).toContain('alt');
    expect(paymentSvg).toContain('par');
    expect(paymentSvg).toContain('Encrypted over TLS 1.3');

    const retryRes = compileDSL(`sequence "RetryAndCache" autonumber
  actor User "Client App"
  participant Service "Order Service"
  database Cache "Redis Cache"
  User -> Service : "GET /orders"
  activate Service
  Service -> Service : "validateRequest()"
  opt "Cache Enabled"
    Service -> Cache : "GET orders_key"
    Cache --> Service : "cache_miss"
  end
  loop "Up to 3 retries"
    Service -> Cache : "SET orders_key"
    activate Cache
    Cache --> Service : "OK"
    deactivate Cache
  end
  Service --> User : "200 OK"
  deactivate Service`);
    const retrySvg = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: retryRes, onSelectLine: () => {} }),
    );
    expect(retrySvg).toContain('<svg');
    expect(retrySvg).toContain('opt');
    expect(retrySvg).toContain('loop');
    expect(retrySvg).toContain('validateRequest()');

    const warningEx = ERROR_EXAMPLES.find((e) => e.id === 'sequence-warning-unclosed-activation')!;
    const warningRes = compileDSL(warningEx.code);
    const warningSvg = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: warningRes, onSelectLine: () => {} }),
    );
    expect(warningSvg).toContain('<svg');
    expect(warningSvg).toContain('1 Warning');

    const errorEx = ERROR_EXAMPLES.find((e) => e.id === 'sequence-error-undeclared')!;
    const errorRes = compileDSL(errorEx.code);
    const errorHtml = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: errorRes, onSelectLine: () => {} }),
    );
    expect(errorHtml).toContain('Compilation Failed');
    expect(errorHtml).toContain('SEMANTIC');
  });

  it('populates IDE panels (Symbol Table, Logic Facts, Parse Tree, Diagnostics) for live Class & ER presets', () => {
    const classEx = VALID_EXAMPLES.find((e) => e.id === 'class-ecommerce-domain')!;
    const classRes = compileDSL(classEx.code);
    const { scopes: classScopes } = collectUniqueSymbolValues(classRes.symbolTable);
    expect(classScopes).toContain('Customer');
    expect(filterSymbols(classRes.symbolTable, { query: '', kind: 'all', scope: 'Customer' }).length).toBeGreaterThan(0);

    const classSymbolsHtml = renderToStaticMarkup(
      createElement(DiagnosticsAndSymbols, {
        result: classRes,
        onJumpToLine: () => {},
        activeTab: 'symbols',
      }),
    );
    expect(classSymbolsHtml).toContain('Customer');
    expect(classSymbolsHtml).toContain('BaseEntity');

    const classFactsHtml = renderToStaticMarkup(
      createElement(DiagnosticsAndSymbols, {
        result: classRes,
        onJumpToLine: () => {},
        activeTab: 'facts',
      }),
    );
    expect(classFactsHtml).toContain('extends(');

    const erEx = VALID_EXAMPLES.find((e) => e.id === 'er-store-schema')!;
    const erRes = compileDSL(erEx.code);
    const { scopes: erScopes } = collectUniqueSymbolValues(erRes.symbolTable);
    expect(erScopes).toContain('Customer');
    expect(erScopes).toContain('Order');

    const erParseHtml = renderToStaticMarkup(
      createElement(ParseTreeViewer, {
        root: erRes.parseTreeRoot,
        onJumpToLine: () => {},
      }),
    );
    expect(erParseHtml).toContain('program');

    const rule1Ex = ERROR_EXAMPLES.find((e) => e.id === 'class-error-missing-interface-method')!;
    const rule1Res = compileDSL(rule1Ex.code);
    const rule1DiagHtml = renderToStaticMarkup(
      createElement(DiagnosticsAndSymbols, {
        result: rule1Res,
        onJumpToLine: () => {},
        activeTab: 'diagnostics',
      }),
    );
    expect(rule1DiagHtml).toContain('SEMANTIC');
    expect(rule1DiagHtml).toContain('Invoice');
  });

  it('uses CsUML web title and app brand favicon instead of default Vite logo', () => {
    const rootDir = resolve(__dirname, '..');
    const html = readFileSync(resolve(rootDir, 'index.html'), 'utf-8');
    const favicon = readFileSync(resolve(rootDir, 'public/favicon.svg'), 'utf-8');

    expect(html).toContain('<title>CsUML</title>');
    expect(html).toContain('href="/favicon.svg"');
    expect(favicon).toContain('#e04f16');
    expect(favicon).not.toContain('#863bff');
  });

  it('renders mobile workspace pane switcher and touch-panning SVG canvas', () => {
    const appHtml = renderToStaticMarkup(createElement(App));
    expect(appHtml).toContain('aria-label="Workspace view"');
    expect(appHtml).toContain('data-mobile-pane="code"');
    expect(appHtml).toContain('Code');
    expect(appHtml).toContain('Diagram');

    const payment = VALID_EXAMPLES.find((e) => e.id === 'sequence-payment-gateway')!;
    const paymentRes = compileDSL(payment.code);
    const svgHtml = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: paymentRes, onSelectLine: () => {} }),
    );
    expect(svgHtml).toContain('touch-action:none');
  });
});
