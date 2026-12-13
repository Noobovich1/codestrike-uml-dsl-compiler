import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  ListTree,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import type { CompilationResult } from '../compiler/core/ast';
import {
  collectUniqueSymbolValues,
  filterSymbols,
  formatLogicFact,
} from './ideHelpers';

export type BottomPanelTab = 'diagnostics' | 'symbols' | 'facts';

export interface DiagnosticsAndSymbolsProps {
  readonly result: CompilationResult;
  readonly onJumpToLine: (line: number, column?: number) => void;
  readonly initialTab?: BottomPanelTab;
  readonly activeTab?: BottomPanelTab;
  readonly onTabChange?: (tab: BottomPanelTab) => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
  readonly heightPx?: number;
}

const TAB_ORDER: readonly BottomPanelTab[] = ['diagnostics', 'symbols', 'facts'];

export function DiagnosticsAndSymbols({
  result,
  onJumpToLine,
  initialTab = 'diagnostics',
  activeTab: controlledTab,
  onTabChange,
  isCollapsed = false,
  onToggleCollapse,
  heightPx = 220,
}: DiagnosticsAndSymbolsProps) {
  const [internalTab, setInternalTab] = useState<BottomPanelTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKind, setSelectedKind] = useState('all');
  const [selectedScope, setSelectedScope] = useState('all');
  const tabRefs = useRef<Partial<Record<BottomPanelTab, HTMLButtonElement | null>>>({});

  const activeTab = controlledTab ?? internalTab;

  const selectTab = (tab: BottomPanelTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
    if (isCollapsed && onToggleCollapse) {
      onToggleCollapse();
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: BottomPanelTab) => {
    const idx = TAB_ORDER.indexOf(current);
    let nextTab: BottomPanelTab | undefined;
    if (e.key === 'ArrowRight') {
      nextTab = TAB_ORDER[(idx + 1) % TAB_ORDER.length];
    } else if (e.key === 'ArrowLeft') {
      nextTab = TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length];
    } else if (e.key === 'Home') {
      nextTab = TAB_ORDER[0];
    } else if (e.key === 'End') {
      nextTab = TAB_ORDER[TAB_ORDER.length - 1];
    }
    if (nextTab) {
      e.preventDefault();
      selectTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    }
  };

  const { kinds, scopes } = useMemo(
    () => collectUniqueSymbolValues(result.symbolTable),
    [result.symbolTable],
  );

  // Auto-normalize sticky filter values if current symbol table no longer contains them
  const effectiveKind =
    selectedKind !== 'all' && !kinds.includes(selectedKind) ? 'all' : selectedKind;
  const effectiveScope =
    selectedScope !== 'all' && !scopes.includes(selectedScope) ? 'all' : selectedScope;

  const hasActiveFilter =
    searchQuery.trim().length > 0 || effectiveKind !== 'all' || effectiveScope !== 'all';

  const filteredSymbols = useMemo(
    () =>
      filterSymbols(result.symbolTable, {
        query: searchQuery,
        kind: effectiveKind,
        scope: effectiveScope,
      }),
    [result.symbolTable, searchQuery, effectiveKind, effectiveScope],
  );

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedKind('all');
    setSelectedScope('all');
  };

  return (
    <section
      className="ide-inspector"
      style={{ height: isCollapsed ? '37px' : `${heightPx}px` }}
    >
      <div className="ide-inspector-bar">
        <div className="ide-inspector-tabs" role="tablist" aria-label="Compiler inspector">
          <button
            ref={(el) => {
              tabRefs.current.diagnostics = el;
            }}
            id="inspector-tab-diagnostics"
            type="button"
            role="tab"
            tabIndex={activeTab === 'diagnostics' ? 0 : -1}
            aria-selected={activeTab === 'diagnostics'}
            aria-controls="inspector-panel-diagnostics"
            className="ide-inspector-tab"
            data-active={activeTab === 'diagnostics' ? 'true' : 'false'}
            onClick={() => selectTab('diagnostics')}
            onKeyDown={(e) => handleTabKeyDown(e, 'diagnostics')}
          >
            <AlertTriangle size={12} aria-hidden="true" />
            <span>Diagnostics</span>
            <span className="ide-count-badge">{result.diagnostics.length}</span>
          </button>

          <button
            ref={(el) => {
              tabRefs.current.symbols = el;
            }}
            id="inspector-tab-symbols"
            type="button"
            role="tab"
            tabIndex={activeTab === 'symbols' ? 0 : -1}
            aria-selected={activeTab === 'symbols'}
            aria-controls="inspector-panel-symbols"
            className="ide-inspector-tab"
            data-active={activeTab === 'symbols' ? 'true' : 'false'}
            onClick={() => selectTab('symbols')}
            onKeyDown={(e) => handleTabKeyDown(e, 'symbols')}
          >
            <ListTree size={12} aria-hidden="true" />
            <span>Symbol Table</span>
            <span className="ide-count-badge">{result.symbolTable.length}</span>
          </button>

          <button
            ref={(el) => {
              tabRefs.current.facts = el;
            }}
            id="inspector-tab-facts"
            type="button"
            role="tab"
            tabIndex={activeTab === 'facts' ? 0 : -1}
            aria-selected={activeTab === 'facts'}
            aria-controls="inspector-panel-facts"
            className="ide-inspector-tab"
            data-active={activeTab === 'facts' ? 'true' : 'false'}
            onClick={() => selectTab('facts')}
            onKeyDown={(e) => handleTabKeyDown(e, 'facts')}
          >
            <Database size={12} aria-hidden="true" />
            <span>Logic Facts (KB)</span>
            <span className="ide-count-badge">{result.logicFacts.length}</span>
          </button>
        </div>

        {onToggleCollapse && (
          <button
            type="button"
            className="ide-btn"
            style={{ height: '24px', padding: '0 7px' }}
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand inspector (Ctrl+J)' : 'Collapse inspector (Ctrl+J)'}
            title={isCollapsed ? 'Expand inspector (Ctrl+J)' : 'Collapse inspector (Ctrl+J)'}
          >
            {isCollapsed ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          </button>
        )}
      </div>

      {!isCollapsed && (
        <div
          id={`inspector-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`inspector-tab-${activeTab}`}
          className="ide-inspector-body"
        >
          {activeTab === 'diagnostics' && (
            <div>
              {result.diagnostics.length === 0 ? (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    color: 'var(--pass-ink)',
                    fontSize: '12.5px',
                  }}
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Lexical, Syntax, and Semantic checks passed with 0 issues.</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {result.diagnostics.map((diag, idx) => {
                    const isWarning = diag.severity === 'warning';
                    return (
                      <button
                        key={`${diag.type}-${diag.line}-${diag.column}-${idx}`}
                        type="button"
                        className="ide-row-btn"
                        onClick={() => onJumpToLine(diag.line, diag.column)}
                        style={{
                          color: isWarning ? 'var(--warn-ink)' : 'var(--err-ink)',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                          {isWarning ? (
                            <AlertTriangle size={13} style={{ flexShrink: 0 }} aria-hidden="true" />
                          ) : (
                            <XCircle size={13} style={{ flexShrink: 0 }} aria-hidden="true" />
                          )}
                          <span>
                            [{diag.type}] {diag.message}
                          </span>
                        </span>
                        <span className="ide-row-coord">
                          Ln {diag.line}:{diag.column}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'symbols' && (
            <div>
              <div className="ide-filter-bar">
                <div className="ide-input-wrap">
                  <Search size={12} color="#9a9da3" aria-hidden="true" />
                  <input
                    type="text"
                    className="ide-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter symbols by name, kind, or scope..."
                    aria-label="Search symbols"
                  />
                </div>

                <select
                  aria-label="Filter by symbol kind"
                  className="ide-mini-select"
                  value={effectiveKind}
                  onChange={(e) => setSelectedKind(e.target.value)}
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
                  className="ide-mini-select"
                  value={effectiveScope}
                  onChange={(e) => setSelectedScope(e.target.value)}
                >
                  <option value="all">All scopes</option>
                  {scopes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {hasActiveFilter && (
                  <button
                    type="button"
                    className="ide-btn"
                    style={{ height: '28px', padding: '0 8px' }}
                    onClick={clearFilters}
                  >
                    <X size={12} aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {filteredSymbols.length === 0 ? (
                <div style={{ color: 'var(--shell-muted)', fontSize: '12px', padding: '4px 2px' }}>
                  {result.symbolTable.length === 0
                    ? 'No symbols populated yet for the current compiler pass.'
                    : 'No symbols match the current filter.'}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {filteredSymbols.map((sym, idx) => (
                    <button
                      key={`${sym.scope}-${sym.name}-${sym.line}-${idx}`}
                      type="button"
                      className="ide-row-btn"
                      onClick={() => onJumpToLine(sym.line, sym.column)}
                    >
                      <span>
                        <strong style={{ color: 'var(--shell-ink)' }}>{sym.name}</strong>{' '}
                        <span style={{ color: 'var(--shell-muted)' }}>[{sym.kind}]</span>{' '}
                        <span style={{ color: 'var(--shell-subtle)' }}>in {sym.scope}</span>
                      </span>
                      <span className="ide-row-coord">
                        Ln {sym.line}:{sym.column}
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
                <div style={{ color: 'var(--shell-muted)', fontSize: '12px', padding: '4px 2px' }}>
                  No Prolog logic facts emitted for this compilation pass.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {result.logicFacts.map((fact, idx) => (
                    <button
                      key={`${fact.predicate}-${idx}`}
                      type="button"
                      className="ide-row-btn"
                      disabled={fact.line === undefined}
                      onClick={() => {
                        if (fact.line !== undefined) {
                          onJumpToLine(fact.line, fact.column);
                        }
                      }}
                    >
                      <span style={{ color: 'var(--fact-ink)' }}>
                        {formatLogicFact(fact)}
                      </span>
                      {fact.line !== undefined && (
                        <span className="ide-row-coord">
                          Ln {fact.line}
                          {fact.column !== undefined ? `:${fact.column}` : ''}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
