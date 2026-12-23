import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { Code2, Eye, X } from 'lucide-react';
import { compileDSL } from './compiler/core/compiler';
import type { CompilationResult, DiagramTheme } from './compiler/core/ast';
import { ALL_EXAMPLES, DEFAULT_EXAMPLE } from './examples';
import {
  DiagnosticsAndSymbols,
  type BottomPanelTab,
} from './components/DiagnosticsAndSymbols';
import { EditorPanel, type EditorJumpTarget } from './components/EditorPanel';
import { Navbar, type PipelineStage } from './components/Navbar';
import { ParseTreeViewer } from './components/ParseTreeViewer';
import type { ExampleCase } from './examples/types';
import { getThemePalette } from './renderer/shapes';
import { SvgDiagramCanvas } from './renderer/SvgDiagramCanvas';
import { downloadSvg, exportSvgToPng } from './renderer/svgExport';

type RightPanelTab = 'diagram' | 'parsetree' | 'ir';
type MobilePane = 'code' | 'preview';

interface ToastState {
  readonly tone: 'ok' | 'err';
  readonly message: string;
  readonly undoAction?: () => void;
}

const RIGHT_TAB_ORDER: readonly RightPanelTab[] = ['diagram', 'parsetree', 'ir'];
const MIN_SPLIT_PERCENT = 28;
const MAX_SPLIT_PERCENT = 72;
const MIN_INSPECTOR_PX = 140;
const MAX_INSPECTOR_PX = 420;
const DRAFT_STORAGE_PREFIX = 'codestrike-dsl-draft:';
const ACTIVE_EXAMPLE_STORAGE_KEY = 'codestrike-active-example';

function loadInitialExample(fallback: ExampleCase): ExampleCase {
  try {
    const savedId = window.localStorage.getItem(ACTIVE_EXAMPLE_STORAGE_KEY);
    if (savedId) {
      const match = ALL_EXAMPLES.find((e) => e.id === savedId);
      if (match) {
        return match;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

function loadDraft(example: ExampleCase): string {
  try {
    const saved = window.localStorage.getItem(`${DRAFT_STORAGE_PREFIX}${example.id}`);
    return saved !== null ? saved : example.code;
  } catch {
    return example.code;
  }
}

function saveDraft(exampleId: string, code: string, originalCode: string): void {
  try {
    const key = `${DRAFT_STORAGE_PREFIX}${exampleId}`;
    if (code === originalCode) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, code);
    }
  } catch {
    // Ignore storage quota / SSR errors
  }
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
    return true;
  }
  return Boolean(target.closest('.monaco-editor'));
}

export default function App() {
  const initialExample = useMemo(() => loadInitialExample(DEFAULT_EXAMPLE), []);

  const [activeExampleId, setActiveExampleId] = useState<string>(initialExample.id);
  const [code, setCode] = useState<string>(() => loadDraft(initialExample));
  const [rightTab, setRightTab] = useState<RightPanelTab>('diagram');
  const [bottomTab, setBottomTab] = useState<BottomPanelTab>('diagnostics');
  const [mobilePane, setMobilePane] = useState<MobilePane>('code');
  const [activeStage, setActiveStage] = useState<PipelineStage | undefined>('svg');
  const [canvasThemeOverride, setCanvasThemeOverride] = useState<DiagramTheme | undefined>(
    undefined,
  );
  const [inspectorMode, setInspectorMode] = useState<'auto' | 'open' | 'collapsed'>('auto');
  const [inspectorHeight, setInspectorHeight] = useState<number>(220);
  const [splitPercent, setSplitPercent] = useState<number>(48);
  const [isDraggingSplit, setIsDraggingSplit] = useState<boolean>(false);
  const [isDraggingInspector, setIsDraggingInspector] = useState<boolean>(false);
  const [jumpTarget, setJumpTarget] = useState<EditorJumpTarget | null>(null);
  const [isReferenceOpen, setIsReferenceOpen] = useState<boolean>(false);
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const leftPaneRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const diagCursorRef = useRef<number>(0);
  const rightTabRefs = useRef<Partial<Record<RightPanelTab, HTMLButtonElement | null>>>({});
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeDrawerBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerReturnFocusRef = useRef<HTMLElement | null>(null);

  const activeExample = useMemo(
    () => ALL_EXAMPLES.find((e) => e.id === activeExampleId) ?? DEFAULT_EXAMPLE,
    [activeExampleId],
  );
  const isDirty = code !== activeExample.code;

  // F18: Defer compilation so Monaco typing stays responsive on large inputs
  const deferredCode = useDeferredValue(code);
  const result: CompilationResult = useMemo(
    () => compileDSL(deferredCode),
    [deferredCode],
  );

  // F8: Pure derived inspector collapse state (auto-expands when diagnostics exist)
  const isInspectorCollapsed =
    inspectorMode === 'collapsed' ||
    (inspectorMode === 'auto' && result.diagnostics.length === 0);

  // F2 + F13: Persist per-preset drafts and active preset in localStorage
  useEffect(() => {
    saveDraft(activeExample.id, code, activeExample.code);
  }, [activeExample.code, activeExample.id, code]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_EXAMPLE_STORAGE_KEY, activeExampleId);
    } catch {
      // Ignore storage errors
    }
  }, [activeExampleId]);

  // F9: Auto-dismiss non-error toasts
  useEffect(() => {
    if (!toast || toast.tone === 'err') {
      return;
    }
    const delay = toast.undoAction ? 5500 : 3500;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // F4: Focus management, focus trap, and focus restoration for Reference Drawer
  const closeReferenceDrawer = useCallback(() => {
    setIsReferenceOpen(false);
    const prev = drawerReturnFocusRef.current;
    drawerReturnFocusRef.current = null;
    if (prev && typeof prev.focus === 'function') {
      window.requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const openReferenceDrawer = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      drawerReturnFocusRef.current = document.activeElement;
    }
    setIsReferenceOpen(true);
  }, []);

  useEffect(() => {
    if (isReferenceOpen) {
      closeDrawerBtnRef.current?.focus();
    }
  }, [isReferenceOpen]);

  const handleDrawerKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeReferenceDrawer();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) {
        return;
      }
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) {
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [closeReferenceDrawer],
  );

  const handleCodeChange = useCallback((next: string) => {
    setCode(next);
    setToast(null);
  }, []);

  const handleSelectExample = useCallback((example: ExampleCase) => {
    setActiveExampleId(example.id);
    setCode(loadDraft(example));
    setInspectorMode('auto');
    setToast(null);
  }, []);

  // F2: Reset with one-click Undo recovery
  const handleResetToPreset = useCallback(() => {
    const previousCode = code;
    const presetId = activeExample.id;
    const presetCode = activeExample.code;
    setCode(presetCode);
    saveDraft(presetId, presetCode, presetCode);
    setToast({
      tone: 'ok',
      message: 'Reverted to preset',
      undoAction: () => {
        setActiveExampleId(presetId);
        setCode(previousCode);
        saveDraft(presetId, previousCode, presetCode);
        setToast(null);
      },
    });
  }, [activeExample.code, activeExample.id, code]);

  const handleJumpToLine = useCallback((line: number, column?: number) => {
    setMobilePane('code');
    setJumpTarget((prev) => ({
      line,
      column,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }, []);

  const openDiagnosticsPanel = useCallback(() => {
    setMobilePane('code');
    setBottomTab('diagnostics');
    setInspectorMode('open');
    setActiveStage('lex');
  }, []);

  // F1: Explicit, 1-to-1 pipeline stage routing
  const handleSelectStage = useCallback((stage: PipelineStage) => {
    setActiveStage(stage);
    switch (stage) {
      case 'lex':
        setMobilePane('code');
        setBottomTab('diagnostics');
        setInspectorMode('open');
        break;
      case 'parse':
        setMobilePane('preview');
        setRightTab('parsetree');
        break;
      case 'ir':
        setMobilePane('preview');
        setRightTab('ir');
        break;
      case 'lp':
        setMobilePane('code');
        setBottomTab('facts');
        setInspectorMode('open');
        break;
      case 'svg':
        setMobilePane('preview');
        setRightTab('diagram');
        break;
    }
  }, []);

  const handleRightTabSelect = useCallback((tab: RightPanelTab) => {
    setMobilePane('preview');
    setRightTab(tab);
    setActiveStage(tab === 'parsetree' ? 'parse' : tab === 'ir' ? 'ir' : 'svg');
  }, []);

  const handleBottomTabSelect = useCallback((tab: BottomPanelTab) => {
    setBottomTab(tab);
    if (tab === 'diagnostics') {
      setActiveStage('lex');
    } else if (tab === 'facts') {
      setActiveStage('lp');
    } else {
      // F7: Clear activeStage when Symbol Table (not a pipeline stage) is selected
      setActiveStage(undefined);
    }
  }, []);

  // F5: WAI-ARIA roving tabIndex + DOM focus on Arrow/Home/End
  const handleRightTabKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>, current: RightPanelTab) => {
      const idx = RIGHT_TAB_ORDER.indexOf(current);
      let nextTab: RightPanelTab | undefined;
      if (e.key === 'ArrowRight') {
        nextTab = RIGHT_TAB_ORDER[(idx + 1) % RIGHT_TAB_ORDER.length];
      } else if (e.key === 'ArrowLeft') {
        nextTab = RIGHT_TAB_ORDER[(idx - 1 + RIGHT_TAB_ORDER.length) % RIGHT_TAB_ORDER.length];
      } else if (e.key === 'Home') {
        nextTab = RIGHT_TAB_ORDER[0];
      } else if (e.key === 'End') {
        nextTab = RIGHT_TAB_ORDER[RIGHT_TAB_ORDER.length - 1];
      }
      if (nextTab) {
        e.preventDefault();
        handleRightTabSelect(nextTab);
        rightTabRefs.current[nextTab]?.focus();
      }
    },
    [handleRightTabSelect],
  );

  // F1 + F11: Global IDE keyboard shortcuts (including `?` outside editable inputs)
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && isReferenceOpen) {
        e.preventDefault();
        closeReferenceDrawer();
        return;
      }
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !isEditableTarget(e.target)) {
        e.preventDefault();
        if (isReferenceOpen) {
          closeReferenceDrawer();
        } else {
          openReferenceDrawer();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setInspectorMode((prev) =>
          prev === 'collapsed' || (prev === 'auto' && result.diagnostics.length === 0)
            ? 'open'
            : 'collapsed',
        );
        return;
      }
      if (e.altKey && e.key === '1') {
        e.preventDefault();
        handleRightTabSelect('diagram');
        return;
      }
      if (e.altKey && e.key === '2') {
        e.preventDefault();
        handleRightTabSelect('parsetree');
        return;
      }
      if (e.altKey && e.key === '3') {
        e.preventDefault();
        handleRightTabSelect('ir');
        return;
      }
      if (e.key === 'F8' && result.diagnostics.length > 0) {
        e.preventDefault();
        const diag = result.diagnostics[diagCursorRef.current % result.diagnostics.length];
        diagCursorRef.current += 1;
        setBottomTab('diagnostics');
        setInspectorMode('open');
        handleJumpToLine(diag.line, diag.column);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    closeReferenceDrawer,
    handleJumpToLine,
    handleRightTabSelect,
    isReferenceOpen,
    openReferenceDrawer,
    result.diagnostics,
  ]);

  // Vertical split-pane drag + keyboard support (F5)
  const handleSplitterPointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingSplit(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [],
  );

  const handleSplitterPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!isDraggingSplit || !workspaceRef.current) {
        return;
      }
      const rect = workspaceRef.current.getBoundingClientRect();
      if (rect.width <= 0) {
        return;
      }
      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.min(MAX_SPLIT_PERCENT, Math.max(MIN_SPLIT_PERCENT, rawPct));
      setSplitPercent(Number(clamped.toFixed(1)));
    },
    [isDraggingSplit],
  );

  const handleSplitterPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      setIsDraggingSplit(false);
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    },
    [],
  );

  const handleSplitterKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => Math.max(MIN_SPLIT_PERCENT, prev - 2));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => Math.min(MAX_SPLIT_PERCENT, prev + 2));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(48);
    }
  }, []);

  // Horizontal inspector drag + keyboard support (F8)
  const handleInspectorSplitterDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingInspector(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [],
  );

  const handleInspectorSplitterMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!isDraggingInspector || !leftPaneRef.current) {
        return;
      }
      const rect = leftPaneRef.current.getBoundingClientRect();
      const nextHeight = rect.bottom - e.clientY;
      setInspectorHeight(
        Math.round(Math.min(MAX_INSPECTOR_PX, Math.max(MIN_INSPECTOR_PX, nextHeight))),
      );
    },
    [isDraggingInspector],
  );

  const handleInspectorSplitterUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      setIsDraggingInspector(false);
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    },
    [],
  );

  const handleInspectorSplitterKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setInspectorHeight((prev) => Math.min(MAX_INSPECTOR_PX, prev + 20));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setInspectorHeight((prev) => Math.max(MIN_INSPECTOR_PX, prev - 20));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setInspectorHeight(220);
      }
    },
    [],
  );

  const exportBaseName = useMemo(() => {
    const raw = result.diagramIR?.title || result.diagramType || 'diagram';
    return raw.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-');
  }, [result.diagramIR?.title, result.diagramType]);

  // F3: Export stays enabled from ANY right tab because SvgDiagramCanvas stays mounted
  const canExport = Boolean(result.success && result.sceneGraph && !isExportingPng);

  const handleExportSvg = useCallback(() => {
    const scene = result.sceneGraph;
    if (!svgRef.current || !scene) {
      return;
    }
    try {
      const palette = getThemePalette(scene.theme);
      const filename = `${exportBaseName}.svg`;
      downloadSvg(svgRef.current, {
        width: scene.width,
        height: scene.height,
        backgroundColor: palette.canvasBg,
        filename,
      });
      setToast({ tone: 'ok', message: `Exported ${filename}` });
    } catch (err: unknown) {
      setToast({
        tone: 'err',
        message: err instanceof Error ? err.message : 'SVG export failed.',
      });
    }
  }, [exportBaseName, result.sceneGraph]);

  const handleExportPng = useCallback(() => {
    const scene = result.sceneGraph;
    if (!svgRef.current || !scene || isExportingPng) {
      return;
    }
    const palette = getThemePalette(canvasThemeOverride ?? scene.theme);
    const filename = `${exportBaseName}.png`;
    setIsExportingPng(true);
    void exportSvgToPng(svgRef.current, {
      width: scene.width,
      height: scene.height,
      scale: 2,
      backgroundColor: palette.canvasBg,
      filename,
    })
      .then(() => {
        setToast({ tone: 'ok', message: `Exported ${filename} (2x)` });
      })
      .catch((err: unknown) => {
        setToast({
          tone: 'err',
          message: err instanceof Error ? err.message : 'PNG export failed.',
        });
      })
      .finally(() => {
        setIsExportingPng(false);
      });
  }, [canvasThemeOverride, exportBaseName, isExportingPng, result.sceneGraph]);

  const handleToggleCanvasDarkMode = useCallback(() => {
    setCanvasThemeOverride((prev) => {
      const current = prev ?? result.sceneGraph?.theme ?? 'default';
      return current === 'dark' ? 'default' : 'dark';
    });
  }, [result.sceneGraph?.theme]);

  const activeFileName = `${exportBaseName}.uml-dsl`;
  const rightMetaLabel =
    result.diagramType === 'sequence'
      ? 'sequence'
      : `${result.diagramType} · ${result.diagramIR?.direction ?? 'TB'}`;
  const errorCount = result.diagnostics.filter((d) => d.severity === 'error').length;
  const warningCount = result.diagnostics.filter((d) => d.severity === 'warning').length;

  return (
    <div className="ide-root">
      <Navbar
        examples={ALL_EXAMPLES}
        activeExampleId={activeExampleId}
        onSelectExample={handleSelectExample}
        result={result}
        onExportSvg={handleExportSvg}
        onExportPng={handleExportPng}
        canExport={canExport}
        activeStage={activeStage}
        onSelectStage={handleSelectStage}
        onStatusClick={openDiagnosticsPanel}
        onOpenReference={openReferenceDrawer}
      />

      {/* Mobile Pane Switcher (visible <= 768px) */}
      <div className="ide-mobile-switcher" role="tablist" aria-label="Workspace view">
        <button
          type="button"
          role="tab"
          aria-selected={mobilePane === 'code'}
          className="ide-mobile-tab"
          data-active={mobilePane === 'code' ? 'true' : 'false'}
          onClick={() => setMobilePane('code')}
        >
          <Code2 size={14} aria-hidden="true" />
          <span>Code</span>
          {errorCount > 0 && (
            <span className="ide-mobile-badge" data-tone="err">
              {errorCount}
            </span>
          )}
          {errorCount === 0 && warningCount > 0 && (
            <span className="ide-mobile-badge" data-tone="warn">
              {warningCount}
            </span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobilePane === 'preview'}
          className="ide-mobile-tab"
          data-active={mobilePane === 'preview' ? 'true' : 'false'}
          onClick={() => setMobilePane('preview')}
        >
          <Eye size={14} aria-hidden="true" />
          <span>Diagram</span>
        </button>
      </div>

      <main className="ide-workspace" ref={workspaceRef} data-mobile-pane={mobilePane}>
        {/* Left Pane: Monaco Editor + Resizable/Collapsible Compiler Inspector */}
        <div
          className="ide-left-pane"
          ref={leftPaneRef}
          style={{ width: `${splitPercent}%` }}
        >
          <EditorPanel
            value={code}
            onChange={handleCodeChange}
            diagnostics={result.diagnostics}
            jumpTarget={jumpTarget}
            fileName={activeFileName}
            presetDescription={activeExample.description}
            isDirty={isDirty}
            onResetToPreset={handleResetToPreset}
          />

          {!isInspectorCollapsed && (
            <div
              role="separator"
              tabIndex={0}
              aria-orientation="horizontal"
              aria-label="Resize compiler inspector height"
              aria-valuemin={MIN_INSPECTOR_PX}
              aria-valuemax={MAX_INSPECTOR_PX}
              aria-valuenow={inspectorHeight}
              className="ide-h-splitter"
              data-dragging={isDraggingInspector ? 'true' : 'false'}
              onPointerDown={handleInspectorSplitterDown}
              onPointerMove={handleInspectorSplitterMove}
              onPointerUp={handleInspectorSplitterUp}
              onPointerCancel={handleInspectorSplitterUp}
              onKeyDown={handleInspectorSplitterKeyDown}
              onDoubleClick={() => setInspectorHeight(220)}
              title="Drag to resize inspector · Double-click to reset"
            />
          )}

          <DiagnosticsAndSymbols
            result={result}
            onJumpToLine={handleJumpToLine}
            activeTab={bottomTab}
            onTabChange={handleBottomTabSelect}
            isCollapsed={isInspectorCollapsed}
            onToggleCollapse={() =>
              setInspectorMode(isInspectorCollapsed ? 'open' : 'collapsed')
            }
            heightPx={inspectorHeight}
          />
        </div>

        {/* Keyboard-accessible vertical split handle */}
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize editor and diagram panes"
          aria-valuemin={MIN_SPLIT_PERCENT}
          aria-valuemax={MAX_SPLIT_PERCENT}
          aria-valuenow={Math.round(splitPercent)}
          className="ide-splitter"
          data-dragging={isDraggingSplit ? 'true' : 'false'}
          onPointerDown={handleSplitterPointerDown}
          onPointerMove={handleSplitterPointerMove}
          onPointerUp={handleSplitterPointerUp}
          onPointerCancel={handleSplitterPointerUp}
          onKeyDown={handleSplitterKeyDown}
          onDoubleClick={() => setSplitPercent(48)}
          title="Drag or use Left/Right arrows to resize · Double-click to reset"
        />

        {/* Right Pane: Warm Alabaster Drafting Surface */}
        <div className="ide-right-pane">
          <div className="ide-paper-bar">
            <div className="ide-paper-tabs" role="tablist" aria-label="Output views">
              {(
                [
                  ['diagram', 'Rendered Diagram (SVG)'],
                  ['parsetree', 'ANTLR Parse Tree (AST)'],
                  ['ir', 'Diagram IR (JSON)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  ref={(el) => {
                    rightTabRefs.current[key] = el;
                  }}
                  id={`output-tab-${key}`}
                  type="button"
                  role="tab"
                  tabIndex={rightTab === key ? 0 : -1}
                  aria-selected={rightTab === key}
                  aria-controls={`output-panel-${key}`}
                  className="ide-paper-tab"
                  data-active={rightTab === key ? 'true' : 'false'}
                  onClick={() => handleRightTabSelect(key)}
                  onKeyDown={(e) => handleRightTabKeyDown(e, key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <span className="ide-paper-meta">{rightMetaLabel}</span>
          </div>

          <div
            id={`output-panel-${rightTab}`}
            role="tabpanel"
            aria-labelledby={`output-tab-${rightTab}`}
            className="ide-paper-scroll"
            style={{
              flex: 1,
              minHeight: 0,
              overflow: rightTab === 'diagram' ? 'hidden' : 'auto',
              padding: rightTab === 'diagram' ? 0 : '16px',
            }}
          >
            {/* F3: Keep SvgDiagramCanvas mounted so global Export works from any output tab */}
            <div
              style={{
                display: rightTab === 'diagram' ? 'block' : 'none',
                width: '100%',
                height: '100%',
              }}
            >
              <SvgDiagramCanvas
                key={activeExampleId}
                result={result}
                onSelectLine={handleJumpToLine}
                onWarningsClick={openDiagnosticsPanel}
                themeOverride={canvasThemeOverride}
                onToggleDarkMode={handleToggleCanvasDarkMode}
                svgRef={svgRef}
              />
            </div>

            {rightTab === 'parsetree' && (
              <ParseTreeViewer
                root={result.parseTreeRoot}
                onJumpToLine={handleJumpToLine}
              />
            )}

            {rightTab === 'ir' && (
              <pre className="ide-code-block ide-code-block--paper">
                {result.diagramIR
                  ? JSON.stringify(result.diagramIR, null, 2)
                  : 'No Diagram IR generated.'}
              </pre>
            )}
          </div>
        </div>
      </main>

      {/* Auto-dismissible Status / Undo / Error Toast (F2, F9) */}
      {toast && (
        <div role="status" aria-live="polite" className="ide-toast" data-tone={toast.tone}>
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              className="ide-btn"
              style={{ height: '22px', padding: '0 8px', fontSize: '11px' }}
              onClick={toast.undoAction}
            >
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            style={{
              border: 'none',
              background: 'transparent',
              color: 'inherit',
              cursor: 'pointer',
              padding: '2px',
              display: 'inline-flex',
            }}
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Focus-trapped DSL Syntax & Keyboard Shortcuts Reference Drawer (F1, F4) */}
      {isReferenceOpen && (
        <div
          className="ide-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="DSL Syntax and Keyboard Reference"
          onClick={closeReferenceDrawer}
          onKeyDown={handleDrawerKeyDown}
        >
          <div
            ref={drawerRef}
            className="ide-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ide-inspector-bar" style={{ padding: '0 14px' }}>
              <strong style={{ fontSize: '13px' }}>DSL Syntax &amp; Shortcuts</strong>
              <button
                ref={closeDrawerBtnRef}
                type="button"
                className="ide-btn"
                style={{ height: '24px', padding: '0 7px' }}
                onClick={closeReferenceDrawer}
                aria-label="Close reference"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
            <div
              className="ide-inspector-body"
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--shell-muted)',
                    marginBottom: '6px',
                  }}
                >
                  Keyboard Shortcuts
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                  }}
                >
                  <div>
                    <strong>?</strong> — Toggle this reference drawer
                  </div>
                  <div>
                    <strong>Ctrl/Cmd + J</strong> — Toggle Compiler Inspector
                  </div>
                  <div>
                    <strong>Alt + 1 / 2 / 3</strong> — Switch Diagram / Parse Tree / IR
                  </div>
                  <div>
                    <strong>F8</strong> — Jump to next diagnostic
                  </div>
                  <div>
                    <strong>Arrows / + / - / 0</strong> — Pan &amp; zoom focused SVG canvas
                  </div>
                  <div>
                    <strong>Esc</strong> — Close this drawer
                  </div>
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--shell-muted)',
                    marginBottom: '6px',
                  }}
                >
                  5 Diagram Headers
                </div>
                <pre className="ide-code-block ide-code-block--dark" style={{ fontSize: '11.5px' }}>
{`flowchart "Title" TB|LR theme default|dark|forest
statechart "Title" TB
classdiagram "Title"
erdiagram "Title"
sequence "Title" autonumber`}
                </pre>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--shell-muted)',
                    marginBottom: '6px',
                  }}
                >
                  Quick Constructs (close blocks with end)
                </div>
                <pre className="ide-code-block ide-code-block--dark" style={{ fontSize: '11.5px' }}>
{`// Flowchart: start, step, decide, input, database, group..end
Check -[yes]-> Home : "Success"

// State: initial, state..end, composite..end, history, choice
Idle -> Paid if total > 0 : "checkout" do "receipt()"

// Class: package..end, class, abstract class, interface, enum
Customer "1" contains "0..*" Order : "places"

// ER: entity..end, primary, ref Target.attr, unique, required
Customer 1-N Order : "places"

// Sequence: actor, participant, boundary, control, database
// activate/deactivate, alt..else..end, par..and..end, loop, opt
Client -> API : "POST /checkout"
API --> Client : "200 OK"
note over Client, API : "TLS 1.3"`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
