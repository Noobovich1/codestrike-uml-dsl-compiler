import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
  type WheelEvent,
} from 'react';
import {
  AlertTriangle,
  Layers,
  Moon,
  RotateCcw,
  Sun,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CompilationResult, DiagramTheme } from '../compiler/core/ast';
import {
  ConnectorRenderer,
  ContainerRenderer,
  LifelineRenderer,
  ShapeRenderer,
  SvgMarkerDefs,
  getThemePalette,
} from './shapes';
import {
  DEFAULT_VIEWPORT,
  panViewport,
  resetViewport,
  zoomAtPoint,
  zoomIn,
  zoomOut,
  type ViewportState,
} from './viewport';

export interface SvgDiagramCanvasProps {
  readonly result: CompilationResult;
  readonly onSelectLine?: (line: number, column?: number) => void;
  readonly onWarningsClick?: () => void;
  readonly themeOverride?: DiagramTheme;
  readonly onToggleDarkMode?: () => void;
  readonly svgRef?: RefObject<SVGSVGElement | null>;
}

const PAN_DRAG_THRESHOLD_PX = 4;
const KEYBOARD_PAN_STEP = 32;

function sanitizeIdPrefix(rawId: string): string {
  return `uml-${rawId.replaceAll(/[^a-zA-Z0-9_-]/g, '')}`;
}

function clientToSvgPoint(
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
): { readonly x: number; readonly y: number } {
  const ctm = svg.getScreenCTM?.();
  if (ctm) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  }
  const rect = svg.getBoundingClientRect();
  return { x: clientX - rect.left, y: clientY - rect.top };
}

export function SvgDiagramCanvas({
  result,
  onSelectLine,
  onWarningsClick,
  themeOverride,
  onToggleDarkMode,
  svgRef: externalSvgRef,
}: SvgDiagramCanvasProps) {
  const internalSvgRef = useRef<SVGSVGElement | null>(null);
  const svgRef = externalSvgRef ?? internalSvgRef;

  const rawId = useId();
  const markerPrefix = sanitizeIdPrefix(rawId);

  const [viewport, setViewport] = useState<ViewportState>(DEFAULT_VIEWPORT);
  const [localThemeOverride, setLocalThemeOverride] = useState<DiagramTheme | undefined>(
    undefined,
  );
  const [isPanning, setIsPanning] = useState(false);
  const panOriginRef = useRef<{ readonly x: number; readonly y: number } | null>(null);
  const dragDistanceRef = useRef<number>(0);

  const scene = result.sceneGraph;
  const activeThemeName = themeOverride ?? localThemeOverride ?? scene?.theme ?? 'default';
  const theme = getThemePalette(activeThemeName);

  const handleToggleTheme = useCallback(() => {
    if (onToggleDarkMode) {
      onToggleDarkMode();
      return;
    }
    setLocalThemeOverride((prev) => {
      const current = prev ?? scene?.theme ?? 'default';
      return current === 'dark' ? 'default' : 'dark';
    });
  }, [onToggleDarkMode, scene?.theme]);

  const blockingErrors = result.diagnostics.filter((d) => d.severity === 'error');
  const warnings = result.diagnostics.filter((d) => d.severity === 'warning');

  const handleZoomIn = useCallback(() => {
    setViewport((prev) => zoomIn(prev));
  }, []);

  const handleZoomOut = useCallback(() => {
    setViewport((prev) => zoomOut(prev));
  }, []);

  const handleReset = useCallback(() => {
    setViewport(resetViewport());
  }, []);

  const handleWheel = useCallback((e: WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const anchor = clientToSvgPoint(e.currentTarget, e.clientX, e.clientY);
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    setViewport((prev) => zoomAtPoint(prev, prev.scale + delta, anchor));
  }, []);

  const handlePointerDown = useCallback((e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) {
      return;
    }
    const svgPt = clientToSvgPoint(e.currentTarget, e.clientX, e.clientY);
    panOriginRef.current = svgPt;
    dragDistanceRef.current = 0;
  }, []);

  const handlePointerMove = useCallback((e: PointerEvent<SVGSVGElement>) => {
    const origin = panOriginRef.current;
    if (!origin) {
      return;
    }
    const current = clientToSvgPoint(e.currentTarget, e.clientX, e.clientY);
    const dx = current.x - origin.x;
    const dy = current.y - origin.y;
    dragDistanceRef.current += Math.hypot(dx, dy);
    if (dragDistanceRef.current > PAN_DRAG_THRESHOLD_PX) {
      if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }
      setIsPanning(true);
    }
    panOriginRef.current = current;
    setViewport((prev) => panViewport(prev, dx, dy));
  }, []);

  const handleCanvasKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) {
      return;
    }
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setViewport((prev) => zoomIn(prev));
    } else if (e.key === '-') {
      e.preventDefault();
      setViewport((prev) => zoomOut(prev));
    } else if (e.key === '0') {
      e.preventDefault();
      setViewport(resetViewport());
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setViewport((prev) => panViewport(prev, KEYBOARD_PAN_STEP, 0));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setViewport((prev) => panViewport(prev, -KEYBOARD_PAN_STEP, 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setViewport((prev) => panViewport(prev, 0, KEYBOARD_PAN_STEP));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setViewport((prev) => panViewport(prev, 0, -KEYBOARD_PAN_STEP));
    }
  }, []);

  const handlePointerUp = useCallback((e: PointerEvent<SVGSVGElement>) => {
    panOriginRef.current = null;
    setIsPanning(false);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  }, []);

  // Guard shape click-to-code so releasing a pan drag does not jump focus (F14)
  const handleGuardedSelectLine = useCallback(
    (line: number, column?: number) => {
      if (dragDistanceRef.current > PAN_DRAG_THRESHOLD_PX) {
        return;
      }
      onSelectLine?.(line, column);
    },
    [onSelectLine],
  );

  // Error screen when compilation fails
  if (!result.success) {
    return (
      <div
        role="alert"
        className="ide-empty-state"
        style={{ background: theme.name === 'dark' ? theme.canvasBg : 'var(--paper-bg)' }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            borderRadius: '8px',
            border: '1px solid #dc2626',
            background: theme.name === 'dark' ? '#1f1215' : '#fef2f2',
            padding: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: theme.name === 'dark' ? '#fca5a5' : '#b91c1c',
              fontWeight: 700,
              fontSize: '14px',
              marginBottom: '8px',
            }}
          >
            <XCircle size={18} aria-hidden="true" />
            <span>
              Compilation Failed ({blockingErrors.length} Error
              {blockingErrors.length === 1 ? '' : 's'})
            </span>
          </div>
          <p
            style={{
              margin: '0 0 12px 0',
              fontSize: '12.5px',
              color: theme.name === 'dark' ? '#cbd5e1' : '#55585e',
            }}
          >
            Resolve the blocking diagnostics below to render the SVG diagram. Click any entry to jump to its DSL line.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {blockingErrors.map((err, idx) => (
              <button
                key={`${err.type}-${err.line}-${err.column}-${idx}`}
                type="button"
                onClick={() => onSelectLine?.(err.line, err.column)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '10px',
                  textAlign: 'left',
                  padding: '7px 10px',
                  borderRadius: '5px',
                  border: '1px solid rgba(220, 38, 38, 0.3)',
                  background: theme.name === 'dark' ? '#2c161a' : '#ffffff',
                  color: theme.name === 'dark' ? '#fecaca' : '#991b1b',
                  fontFamily: theme.monoFontFamily,
                  fontSize: '12px',
                  cursor: onSelectLine ? 'pointer' : 'default',
                }}
              >
                <span>
                  <strong>[{err.type}]</strong> {err.message}
                </span>
                <span style={{ flexShrink: 0, fontVariantNumeric: 'tabular-nums', opacity: 0.85 }}>
                  Ln {err.line}:{err.column}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // User-facing empty state when compilation succeeded without layout geometry (F12)
  if (!scene) {
    const isBlankSource = !result.parseTreeRoot;
    return (
      <div
        className="ide-drafting-surface ide-empty-state"
        style={{ backgroundColor: 'var(--paper-bg)' }}
      >
        <div className="ide-empty-panel">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              marginBottom: '8px',
              color: 'var(--paper-ink)',
            }}
          >
            <Layers size={16} color="#e04f16" aria-hidden="true" />
            <h3 className="ide-empty-title" style={{ margin: 0 }}>
              {isBlankSource ? 'Blank Scratchpad' : 'No Diagram Layout Available'}
            </h3>
          </div>
          <p className="ide-empty-desc">
            {isBlankSource ? (
              <>
                Start typing a diagram header (<code>flowchart</code>, <code>statechart</code>,{' '}
                <code>classdiagram</code>, <code>erdiagram</code>, or <code>sequence</code>) in
                the editor, or pick a preset from the top bar.
              </>
            ) : (
              <>
                The DSL compiled cleanly, but no visual layout was produced for this pass. Inspect
                the <strong>ANTLR Parse Tree (AST)</strong> or <strong>Diagram IR (JSON)</strong>{' '}
                tabs to review compiler output.
              </>
            )}
          </p>
        </div>
      </div>
    );
  }

  const isDarkUi = theme.name === 'dark';
  const diagramLabel = result.diagramIR?.title
    ? `${result.diagramIR.title} (${result.diagramType} diagram)`
    : `${result.diagramType} diagram`;

  return (
    <div
      tabIndex={0}
      aria-label={`${diagramLabel} canvas — use arrow keys to pan, plus or minus to zoom, 0 to reset`}
      onKeyDown={handleCanvasKeyDown}
      className="ide-drafting-surface"
      data-dark={isDarkUi ? 'true' : 'false'}
      style={{ backgroundColor: theme.canvasBg }}
    >
      {/* Floating Zoom / Pan / Reset Toolbar (Export lives canonically in Navbar — F4) */}
      <div className="ide-canvas-toolbar" data-dark={isDarkUi ? 'true' : 'false'}>
        <button
          type="button"
          className="ide-canvas-btn"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          title="Zoom Out"
        >
          <ZoomOut size={13} aria-hidden="true" />
        </button>
        <span className="ide-zoom-readout" aria-label={`Zoom level ${Math.round(viewport.scale * 100)} percent`}>
          {Math.round(viewport.scale * 100)}%
        </span>
        <button
          type="button"
          className="ide-canvas-btn"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          title="Zoom In"
        >
          <ZoomIn size={13} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="ide-canvas-btn"
          onClick={handleReset}
          aria-label="Reset zoom and pan"
          title="Reset View"
        >
          <RotateCcw size={13} aria-hidden="true" />
        </button>
        <span
          aria-hidden="true"
          style={{
            width: '1px',
            height: '16px',
            background: isDarkUi ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.14)',
            margin: '0 2px',
          }}
        />
        <button
          type="button"
          className="ide-canvas-btn"
          onClick={handleToggleTheme}
          aria-label={isDarkUi ? 'Switch canvas to light mode' : 'Switch canvas to dark mode'}
          aria-pressed={isDarkUi}
          title={isDarkUi ? 'Light Canvas' : 'Dark Canvas'}
        >
          {isDarkUi ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
        </button>
      </div>

      {/* Clickable non-blocking warning indicator (F7) */}
      {warnings.length > 0 && (
        <button
          type="button"
          onClick={onWarningsClick}
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            zIndex: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: '6px',
            background: isDarkUi ? '#36250f' : '#fef3c7',
            border: '1px solid #d97706',
            color: isDarkUi ? '#fcd34d' : '#92400e',
            fontSize: '12px',
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            cursor: onWarningsClick ? 'pointer' : 'default',
          }}
          title="Click to inspect warnings in Diagnostics"
        >
          <AlertTriangle size={13} aria-hidden="true" />
          <span>
            {warnings.length} Warning{warnings.length === 1 ? '' : 's'}
          </span>
        </button>
      )}

      <span className="ide-canvas-hint" aria-hidden="true">
        Scroll to zoom · Drag to pan · Click shapes to jump
      </span>

      {/* Native React SVG Surface — transparent background lets drafting dot grid show through (F6) */}
      <svg
        ref={svgRef}
        role="group"
        aria-label={diagramLabel}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        viewBox={`0 0 ${scene.width} ${scene.height}`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          display: 'block',
          cursor: isPanning ? 'grabbing' : 'grab',
          touchAction: 'none',
        }}
      >
        <SvgMarkerDefs idPrefix={markerPrefix} theme={theme} />

        <g
          data-viewport-layer="true"
          transform={`translate(${viewport.translateX}, ${viewport.translateY}) scale(${viewport.scale})`}
        >
          {/* Layer 1: Containers */}
          {scene.containers.map((container) => (
            <ContainerRenderer
              key={container.id}
              container={container}
              theme={theme}
              onSelectLine={handleGuardedSelectLine}
            />
          ))}

          {/* Layer 2: Sequence Lifelines & Activation Bars */}
          {(scene.lifelines ?? []).map((lifeline) => (
            <LifelineRenderer
              key={lifeline.id}
              lifeline={lifeline}
              theme={theme}
              onSelectLine={handleGuardedSelectLine}
            />
          ))}

          {/* Layer 3: Shapes */}
          {scene.shapes.map((shape) => (
            <ShapeRenderer
              key={shape.id}
              shape={shape}
              theme={theme}
              onSelectLine={handleGuardedSelectLine}
            />
          ))}

          {/* Layer 4: Connectors */}
          {scene.connectors.map((connector) => (
            <ConnectorRenderer
              key={connector.id}
              connector={connector}
              theme={theme}
              markerPrefix={markerPrefix}
              onSelectLine={handleGuardedSelectLine}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
