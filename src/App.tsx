import { useCallback, useMemo, useRef, useState } from 'react';
import { compileDSL } from './compiler/core/compiler';
import type { CompilationResult } from './compiler/core/ast';
import { DEFAULT_EXAMPLES } from './components/defaultExamples';
import { DiagnosticsAndSymbols } from './components/DiagnosticsAndSymbols';
import { EditorPanel, type EditorJumpTarget } from './components/EditorPanel';
import { Navbar } from './components/Navbar';
import { ParseTreeViewer } from './components/ParseTreeViewer';
import type { ExampleCase } from './examples/types';
import { getThemePalette } from './renderer/shapes';
import { SvgDiagramCanvas } from './renderer/SvgDiagramCanvas';
import { downloadSvg, exportSvgToPng } from './renderer/svgExport';

type RightPanelTab = 'diagram' | 'parsetree' | 'ir';

export default function App() {
  const initialExample = DEFAULT_EXAMPLES[4] ?? DEFAULT_EXAMPLES[0];
  const [activeExampleId, setActiveExampleId] = useState<string>(initialExample.id);
  const [code, setCode] = useState<string>(initialExample.code);
  const [rightTab, setRightTab] = useState<RightPanelTab>('diagram');
  const [jumpTarget, setJumpTarget] = useState<EditorJumpTarget | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const result: CompilationResult = useMemo(() => compileDSL(code), [code]);

  const handleSelectExample = useCallback((example: ExampleCase) => {
    setActiveExampleId(example.id);
    setCode(example.code);
  }, []);

  const handleJumpToLine = useCallback((line: number, column?: number) => {
    setJumpTarget((prev) => ({
      line,
      column,
      seq: (prev?.seq ?? 0) + 1,
    }));
  }, []);

  const exportBaseName = useMemo(() => {
    const raw = result.diagramIR?.title || result.diagramType || 'diagram';
    return raw.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-');
  }, [result.diagramIR?.title, result.diagramType]);

  const canExport = Boolean(result.success && result.sceneGraph && rightTab === 'diagram');

  const handleExportSvg = useCallback(() => {
    const scene = result.sceneGraph;
    if (!svgRef.current || !scene) {
      return;
    }
    const palette = getThemePalette(scene.theme);
    downloadSvg(svgRef.current, {
      width: scene.width,
      height: scene.height,
      backgroundColor: palette.canvasBg,
      filename: `${exportBaseName}.svg`,
    });
  }, [exportBaseName, result.sceneGraph]);

  const handleExportPng = useCallback(() => {
    const scene = result.sceneGraph;
    if (!svgRef.current || !scene) {
      return;
    }
    const palette = getThemePalette(scene.theme);
    void exportSvgToPng(svgRef.current, {
      width: scene.width,
      height: scene.height,
      scale: 2,
      backgroundColor: palette.canvasBg,
      filename: `${exportBaseName}.png`,
    });
  }, [exportBaseName, result.sceneGraph]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        fontFamily: 'Inter, system-ui, sans-serif',
        background: '#0f172a',
        color: '#f8fafc',
      }}
    >
      <Navbar
        examples={DEFAULT_EXAMPLES}
        activeExampleId={activeExampleId}
        onSelectExample={handleSelectExample}
        result={result}
        onExportSvg={handleExportSvg}
        onExportPng={handleExportPng}
        canExport={canExport}
      />

      {/* Main Split Workspace */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {/* Left Pane: Monaco DSL Editor + Diagnostics / Symbols / Logic Facts / IR */}
        <div
          style={{
            width: '50%',
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid #334155',
            minHeight: 0,
          }}
        >
          <EditorPanel
            value={code}
            onChange={setCode}
            diagnostics={result.diagnostics}
            jumpTarget={jumpTarget}
          />
          <DiagnosticsAndSymbols
            result={result}
            onJumpToLine={handleJumpToLine}
          />
        </div>

        {/* Right Pane: Live SVG Canvas / Parse Tree / Diagram IR */}
        <div
          style={{
            width: '50%',
            display: 'flex',
            flexDirection: 'column',
            background: '#f8fafc',
            color: '#0f172a',
            minHeight: 0,
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '4px',
              padding: '8px 16px',
              background: '#e2e8f0',
              borderBottom: '1px solid #cbd5e1',
            }}
          >
            {(
              [
                ['diagram', 'Rendered Diagram (SVG)'],
                ['parsetree', 'ANTLR Parse Tree (AST)'],
                ['ir', 'Diagram IR (JSON)'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRightTab(key)}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 600,
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  background: rightTab === key ? '#0f172a' : 'transparent',
                  color: rightTab === key ? '#f8fafc' : '#475569',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            style={{
              flex: 1,
              minHeight: 0,
              overflow: rightTab === 'diagram' ? 'hidden' : 'auto',
              padding: rightTab === 'diagram' ? 0 : '16px',
            }}
          >
            {rightTab === 'diagram' && (
              <SvgDiagramCanvas
                result={result}
                onSelectLine={handleJumpToLine}
                exportFileName={exportBaseName}
                svgRef={svgRef}
              />
            )}

            {rightTab === 'parsetree' && (
              <ParseTreeViewer
                root={result.parseTreeRoot}
                onJumpToLine={handleJumpToLine}
              />
            )}

            {rightTab === 'ir' && (
              <pre
                style={{
                  margin: 0,
                  fontFamily: 'monospace',
                  fontSize: '12.5px',
                  color: '#0f172a',
                  background: '#f1f5f9',
                  padding: '16px',
                  borderRadius: '8px',
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              >
                {result.diagramIR
                  ? JSON.stringify(result.diagramIR, null, 2)
                  : 'No Diagram IR generated.'}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
