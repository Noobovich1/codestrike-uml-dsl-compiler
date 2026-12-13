import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileJson,
  ListTree,
  Search,
  XCircle,
} from 'lucide-react';
import type { CompilationResult } from '../compiler/core/ast';
import {
  collectUniqueSymbolValues,
  filterSymbols,
  formatLogicFact,
} from './ideHelpers';

export type BottomPanelTab = 'diagnostics' | 'symbols' | 'facts' | 'ir';

export interface DiagnosticsAndSymbolsProps {
  readonly result: CompilationResult;
  readonly onJumpToLine: (line: number, column?: number) => void;
  readonly initialTab?: BottomPanelTab;
}

export function DiagnosticsAndSymbols({
  result,
  onJumpToLine,
  initialTab = 'diagnostics',
}: DiagnosticsAndSymbolsProps) {
  const [activeTab, setActiveTab] = useState<BottomPanelTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKind, setSelectedKind] = useState('all');
  const [selectedScope, setSelectedScope] = useState('all');

  const { kinds, scopes } = useMemo(
    () => collectUniqueSymbolValues(result.symbolTable),
    [result.symbolTable],
  );

  const filteredSymbols = useMemo(
    () =>
      filterSymbols(result.symbolTable, {
        query: searchQuery,
        kind: selectedKind,
        scope: selectedScope,
      }),
    [result.symbolTable, searchQuery, selectedKind, selectedScope],
  );

  const tabButtonStyle = (isActive: boolean) =>
    ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 10px',
      fontSize: '11.5px',
      fontWeight: 600,
      borderRadius: '5px',
      border: 'none',
      cursor: 'pointer',
      background: isActive ? '#334155' : 'transparent',
      color: isActive ? '#f8fafc' : '#94a3b8',
    }) as const;

  return (
    <section
      style={{
        height: '250px',
        background: '#1e293b',
        borderTop: '1px solid #334155',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}
    >
      {/* Tab Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '6px 10px',
          borderBottom: '1px solid #334155',
          background: '#0f172a',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab('diagnostics')}
          style={tabButtonStyle(activeTab === 'diagnostics')}
        >
          <AlertTriangle size={13} />
          <span>Diagnostics ({result.diagnostics.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('symbols')}
          style={tabButtonStyle(activeTab === 'symbols')}
        >
          <ListTree size={13} />
          <span>Symbol Table ({result.symbolTable.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('facts')}
          style={tabButtonStyle(activeTab === 'facts')}
        >
          <Database size={13} />
          <span>Logic Facts (KB) ({result.logicFacts.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('ir')}
          style={tabButtonStyle(activeTab === 'ir')}
        >
          <FileJson size={13} />
          <span>Diagram IR (JSON)</span>
        </button>
      </div>

      {/* Tab Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 12px' }}>
        {activeTab === 'diagnostics' && (
          <div>
            {result.diagnostics.length === 0 ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#4ade80',
                  fontSize: '13px',
                }}
              >
                <CheckCircle2 size={15} />
                <span>Lexical, Syntax, and Semantic checks passed.</span>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {result.diagnostics.map((diag, idx) => {
                  const isWarning = diag.severity === 'warning';
                  return (
                    <button
                      key={`${diag.type}-${diag.line}-${diag.column}-${idx}`}
                      type="button"
                      onClick={() => onJumpToLine(diag.line, diag.column)}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        textAlign: 'left',
                        width: '100%',
                        padding: '6px 8px',
                        borderRadius: '5px',
                        border: '1px solid #334155',
                        background: '#0f172a',
                        color: isWarning ? '#fbbf24' : '#f87171',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                        cursor: 'pointer',
                      }}
                    >
                      {isWarning ? (
                        <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                      ) : (
                        <XCircle size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                      )}
                      <span>
                        [{diag.type}:{diag.severity.toUpperCase()}] Ln {diag.line}, Col{' '}
                        {diag.column}: {diag.message}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'symbols' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* Search & Filters */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 8px',
                  borderRadius: '5px',
                  border: '1px solid #475569',
                  background: '#0f172a',
                  flex: '1 1 160px',
                }}
              >
                <Search size={13} color="#94a3b8" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search symbols..."
                  aria-label="Search symbols"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#f8fafc',
                    fontSize: '12px',
                    width: '100%',
                  }}
                />
              </div>

              <select
                aria-label="Filter by symbol kind"
                value={selectedKind}
                onChange={(e) => setSelectedKind(e.target.value)}
                style={{
                  padding: '5px 8px',
                  fontSize: '12px',
                  borderRadius: '5px',
                  border: '1px solid #475569',
                  background: '#0f172a',
                  color: '#f8fafc',
                }}
              >
                <option value="all">All kinds</option>
                {kinds.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by symbol scope"
                value={selectedScope}
                onChange={(e) => setSelectedScope(e.target.value)}
                style={{
                  padding: '5px 8px',
                  fontSize: '12px',
                  borderRadius: '5px',
                  border: '1px solid #475569',
                  background: '#0f172a',
                  color: '#f8fafc',
                }}
              >
                <option value="all">All scopes</option>
                {scopes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {filteredSymbols.length === 0 ? (
              <div style={{ color: '#94a3b8', fontSize: '12.5px' }}>
                No symbols match the current filter.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {filteredSymbols.map((sym, idx) => (
                  <button
                    key={`${sym.scope}-${sym.name}-${sym.line}-${idx}`}
                    type="button"
                    onClick={() => onJumpToLine(sym.line, sym.column)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      padding: '5px 8px',
                      borderRadius: '5px',
                      border: '1px solid #334155',
                      background: '#0f172a',
                      color: '#38bdf8',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                      cursor: 'pointer',
                    }}
                  >
                    <span>
                      <strong>{sym.name}</strong>{' '}
                      <span style={{ color: '#cbd5e1' }}>[{sym.kind}]</span>
                    </span>
                    <span style={{ color: '#94a3b8' }}>
                      scope: {sym.scope} · Ln {sym.line}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'facts' && (
          <div>
            {result.logicFacts.length === 0 ? (
              <div style={{ color: '#94a3b8', fontSize: '12.5px' }}>
                No Logic Facts emitted for this compilation.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {result.logicFacts.map((fact, idx) => (
                  <button
                    key={`${fact.predicate}-${idx}`}
                    type="button"
                    disabled={fact.line === undefined}
                    onClick={() => {
                      if (fact.line !== undefined) {
                        onJumpToLine(fact.line, fact.column);
                      }
                    }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      padding: '5px 8px',
                      borderRadius: '5px',
                      border: '1px solid #334155',
                      background: '#0f172a',
                      color: '#a78bfa',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                      cursor: fact.line !== undefined ? 'pointer' : 'default',
                    }}
                  >
                    <span>{formatLogicFact(fact)}</span>
                    {fact.line !== undefined && (
                      <span style={{ color: '#94a3b8' }}>Ln {fact.line}</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'ir' && (
          <pre
            style={{
              margin: 0,
              fontFamily: 'monospace',
              fontSize: '12px',
              color: '#e2e8f0',
              background: '#0f172a',
              padding: '10px',
              borderRadius: '6px',
              overflowX: 'auto',
            }}
          >
            {result.diagramIR
              ? JSON.stringify(result.diagramIR, null, 2)
              : 'No Diagram IR generated (fix syntax/lexical errors first).'}
          </pre>
        )}
      </div>
    </section>
  );
}
