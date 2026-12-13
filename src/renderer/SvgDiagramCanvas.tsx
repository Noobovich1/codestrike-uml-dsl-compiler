import {
  useCallback,
  useId,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
  type WheelEvent,
} from 'react';
import {
  AlertTriangle,
  Download,
  Image as ImageIcon,
  RotateCcw,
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
import { downloadSvg, exportSvgToPng } from './svgExport';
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
  readonly themeOverride?: DiagramTheme;
  readonly exportFileName?: string;
  readonly svgRef?: RefObject<SVGSVGElement | null>;
}

function sanitizeIdPrefix(rawId: string): string {
  return `uml-${rawId.replaceAll(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function SvgDiagramCanvas({
  result,
  onSelectLine,
  themeOverride,
  exportFileName,
  svgRef: externalSvgRef,
}: SvgDiagramCanvasProps) {
  const internalSvgRef = useRef<SVGSVGElement | null>(null);
  const svgRef = externalSvgRef ?? internalSvgRef;

  const rawId = useId();
  const markerPrefix = sanitizeIdPrefix(rawId);

  const [viewport, setViewport] = useState<ViewportState>(DEFAULT_VIEWPORT);
  const [isPanning, setIsPanning] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const panOriginRef = useRef<{ readonly x: number; readonly y: number } | null>(null);

  const scene = result.sceneGraph;
  const activeThemeName = themeOverride ?? scene?.theme ?? 'default';
  const theme = getThemePalette(activeThemeName);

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
    const rect = e.currentTarget.getBoundingClientRect();
    const anchor = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    setViewport((prev) => zoomAtPoint(prev, prev.scale + delta, anchor));
  }, []);

  const handlePointerDown = useCallback((e: PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) {
      return;
    }
    panOriginRef.current = { x: e.clientX, y: e.clientY };
    setIsPanning(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e: PointerEvent<SVGSVGElement>) => {
    const origin = panOriginRef.current;
    if (!origin) {
      return;
    }
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    panOriginRef.current = { x: e.clientX, y: e.clientY };
    setViewport((prev) => panViewport(prev, dx, dy));
  }, []);

  const handlePointerUp = useCallback((e: PointerEvent<SVGSVGElement>) => {
    panOriginRef.current = null;
    setIsPanning(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  }, []);

  const baseName =
    exportFileName ??
    (result.diagramIR?.title
      ? result.diagramIR.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')
      : result.diagramType);

  const handleExportSvg = useCallback(() => {
    if (!svgRef.current || !scene) {
      return;
    }
    setExportError(null);
    downloadSvg(svgRef.current, {
      width: scene.width,
      height: scene.height,
      backgroundColor: theme.canvasBg,
      filename: `${baseName}.svg`,
    });
  }, [baseName, scene, svgRef, theme.canvasBg]);

  const handleExportPng = useCallback(() => {
    if (!svgRef.current || !scene) {
      return;
    }
    setExportError(null);
    void exportSvgToPng(svgRef.current, {
      width: scene.width,
      height: scene.height,
      scale: 2,
      backgroundColor: theme.canvasBg,
      filename: `${baseName}.png`,
    }).catch((err: unknown) => {
      setExportError(err instanceof Error ? err.message : 'PNG export failed.');
    });
  }, [baseName, scene, svgRef, theme.canvasBg]);

  // Error screen when compilation fails
  if (!result.success) {
    return (
      <div
        role="alert"
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          background: theme.canvasBg,
          color: theme.textPrimary,
          boxSizing: 'border-box',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            maxWidth: '540px',
            width: '100%',
            borderRadius: '10px',
            border: '1px solid #ef4444',
            background: theme.name === 'dark' ? '#1f1215' : '#fef2f2',
            padding: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: theme.name === 'dark' ? '#fca5a5' : '#b91c1c',
              fontWeight: 700,
              fontSize: '15px',
              marginBottom: '12px',
            }}
          >
            <XCircle size={20} />
            <span>
              Compilation Failed ({blockingErrors.length} Error
              {blockingErrors.length === 1 ? '' : 's'})
            </span>
          </div>
          <p
            style={{
              margin: '0 0 12px 0',
              fontSize: '13px',
              color: theme.textSecondary,
            }}
          >
            Fix the blocking diagnostics below to render the diagram. Click an error to jump to its DSL line.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {blockingErrors.map((err, idx) => (
              <button
                key={`${err.type}-${err.line}-${err.column}-${idx}`}
                type="button"
                onClick={() => onSelectLine?.(err.line, err.column)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  background: theme.name === 'dark' ? '#2c161a' : '#ffffff',
                  color: theme.name === 'dark' ? '#fecaca' : '#991b1b',
                  fontFamily: theme.monoFontFamily,
                  fontSize: '12px',
                  cursor: onSelectLine ? 'pointer' : 'default',
                }}
              >
                <strong>[{err.type}]</strong> Ln {err.line}, Col {err.column}: {err.message}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Empty state when compilation succeeded without a scene graph
  if (!scene) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: theme.canvasBg,
          color: theme.textSecondary,
          fontSize: '14px',
        }}
      >
        No diagram elements to render.
      </div>
    );
  }

  const isDarkUi = theme.name === 'dark';
  const toolbarBg = isDarkUi ? 'rgba(30, 41, 59, 0.92)' : 'rgba(255, 255, 255, 0.92)';
  const toolbarBorder = isDarkUi ? '#334155' : '#cbd5e1';
  const toolbarText = isDarkUi ? '#f1f5f9' : '#0f172a';
  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '5px 8px',
    borderRadius: '6px',
    border: `1px solid ${toolbarBorder}`,
    background: isDarkUi ? '#0f172a' : '#f8fafc',
    color: toolbarText,
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
  } as const;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: theme.canvasBg,
        userSelect: 'none',
      }}
    >
      {/* Floating Toolbar: Zoom / Pan / Reset / Export SVG & 2x PNG */}
      <div
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 8px',
          borderRadius: '8px',
          background: toolbarBg,
          border: `1px solid ${toolbarBorder}`,
          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.12)',
        }}
      >
        <button type="button" onClick={handleZoomOut} title="Zoom Out" style={btnStyle}>
          <ZoomOut size={14} />
        </button>
        <span
          style={{
            minWidth: '44px',
            textAlign: 'center',
            fontSize: '12px',
            fontWeight: 600,
            color: toolbarText,
            fontFamily: theme.monoFontFamily,
          }}
        >
          {Math.round(viewport.scale * 100)}%
        </span>
        <button type="button" onClick={handleZoomIn} title="Zoom In" style={btnStyle}>
          <ZoomIn size={14} />
        </button>
        <button type="button" onClick={handleReset} title="Reset View" style={btnStyle}>
          <RotateCcw size={14} />
        </button>
        <div style={{ width: '1px', height: '18px', background: toolbarBorder, margin: '0 2px' }} />
        <button type="button" onClick={handleExportSvg} title="Export SVG" style={btnStyle}>
          <Download size={14} />
          <span>SVG</span>
        </button>
        <button type="button" onClick={handleExportPng} title="Export 2x PNG" style={btnStyle}>
          <ImageIcon size={14} />
          <span>PNG</span>
        </button>
      </div>

      {/* Non-blocking warning indicator */}
      {warnings.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            zIndex: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 10px',
            borderRadius: '8px',
            background: isDarkUi ? 'rgba(120, 53, 15, 0.9)' : 'rgba(254, 243, 199, 0.95)',
            border: '1px solid #f59e0b',
            color: isDarkUi ? '#fde68a' : '#92400e',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          <AlertTriangle size={14} />
          <span>
            {warnings.length} Warning{warnings.length === 1 ? '' : 's'}
          </span>
        </div>
      )}

      {exportError && (
        <div
          role="status"
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            zIndex: 10,
            padding: '8px 12px',
            borderRadius: '6px',
            background: '#991b1b',
            color: '#ffffff',
            fontSize: '12px',
          }}
        >
          {exportError}
        </div>
      )}

      {/* Native React SVG Surface (Zero Mermaid, Zero foreignObject) */}
      <svg
        ref={svgRef}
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
        }}
      >
        <SvgMarkerDefs idPrefix={markerPrefix} theme={theme} />

        <rect
          data-canvas-bg="true"
          x={0}
          y={0}
          width={scene.width}
          height={scene.height}
          fill={theme.canvasBg}
        />

        <g
          data-viewport-layer="true"
          transform={`translate(${viewport.translateX}, ${viewport.translateY}) scale(${viewport.scale})`}
        >
          {/* Layer 1: Containers (Groups, Packages, Composite States, Sequence Fragments) */}
          {scene.containers.map((container) => (
            <ContainerRenderer
              key={container.id}
              container={container}
              theme={theme}
              onSelectLine={onSelectLine}
            />
          ))}

          {/* Layer 2: Sequence Lifelines & Activation Bars */}
          {(scene.lifelines ?? []).map((lifeline) => (
            <LifelineRenderer
              key={lifeline.id}
              lifeline={lifeline}
              theme={theme}
              onSelectLine={onSelectLine}
            />
          ))}

          {/* Layer 3: Shapes (Flowchart, State, Class, ER, Notes) */}
          {scene.shapes.map((shape) => (
            <ShapeRenderer
              key={shape.id}
              shape={shape}
              theme={theme}
              onSelectLine={onSelectLine}
            />
          ))}

          {/* Layer 4: Connectors (Edges, Transitions, Relations, Sequence Messages) */}
          {scene.connectors.map((connector) => (
            <ConnectorRenderer
              key={connector.id}
              connector={connector}
              theme={theme}
              markerPrefix={markerPrefix}
              onSelectLine={onSelectLine}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
