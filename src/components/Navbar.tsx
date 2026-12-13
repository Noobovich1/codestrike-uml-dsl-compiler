import { AlertTriangle, CheckCircle2, Code2, Download, Image as ImageIcon, XCircle } from 'lucide-react';
import type { CompilationResult } from '../compiler/core/ast';
import type { ExampleCase } from '../examples/types';

export interface NavbarProps {
  readonly examples: readonly ExampleCase[];
  readonly activeExampleId: string;
  readonly onSelectExample: (example: ExampleCase) => void;
  readonly result: CompilationResult;
  readonly onExportSvg?: () => void;
  readonly onExportPng?: () => void;
  readonly canExport?: boolean;
}

export function Navbar({
  examples,
  activeExampleId,
  onSelectExample,
  result,
  onExportSvg,
  onExportPng,
  canExport = false,
}: NavbarProps) {
  const validExamples = examples.filter((e) => e.category === 'valid');
  const errorExamples = examples.filter((e) => e.category === 'error');

  const errorCount = result.diagnostics.filter((d) => d.severity === 'error').length;
  const warningCount = result.diagnostics.filter((d) => d.severity === 'warning').length;

  const handleChange = (id: string) => {
    const found = examples.find((e) => e.id === id);
    if (found) {
      onSelectExample(found);
    }
  };

  const statusBg = !result.success
    ? '#7f1d1d'
    : warningCount > 0
      ? '#78350f'
      : '#065f46';
  const statusColor = !result.success
    ? '#fecaca'
    : warningCount > 0
      ? '#fde68a'
      : '#a7f3d0';

  const exportButtonStyle = (enabled: boolean) =>
    ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 10px',
      fontSize: '12px',
      fontWeight: 600,
      borderRadius: '6px',
      border: '1px solid #475569',
      background: enabled ? '#334155' : '#1e293b',
      color: enabled ? '#f8fafc' : '#64748b',
      cursor: enabled ? 'pointer' : 'not-allowed',
    }) as const;

  return (
    <header
      style={{
        padding: '10px 18px',
        background: '#1e293b',
        borderBottom: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 800,
            fontSize: '16px',
            color: '#38bdf8',
            letterSpacing: '-0.01em',
          }}
        >
          <Code2 size={20} />
          <span>CodeStrike UML-DSL</span>
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            color: '#94a3b8',
          }}
        >
          <span>Preset:</span>
          <select
            aria-label="Select DSL Preset"
            value={activeExampleId}
            onChange={(e) => handleChange(e.target.value)}
            style={{
              padding: '6px 10px',
              fontSize: '12.5px',
              fontWeight: 500,
              borderRadius: '6px',
              border: '1px solid #475569',
              background: '#0f172a',
              color: '#f8fafc',
              cursor: 'pointer',
              minWidth: '240px',
            }}
          >
            <optgroup label="Valid Presets (5 Domains)">
              {validExamples.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.title}
                </option>
              ))}
            </optgroup>
            {errorExamples.length > 0 && (
              <optgroup label="Error Demos">
                {errorExamples.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.title}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12.5px',
            fontWeight: 600,
            padding: '5px 12px',
            borderRadius: '999px',
            background: statusBg,
            color: statusColor,
          }}
        >
          {!result.success ? (
            <>
              <XCircle size={14} />
              <span>
                {errorCount} Error{errorCount === 1 ? '' : 's'}
              </span>
            </>
          ) : warningCount > 0 ? (
            <>
              <AlertTriangle size={14} />
              <span>
                Compiled · {warningCount} Warning{warningCount === 1 ? '' : 's'}
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={14} />
              <span>Compiled Cleanly</span>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={!canExport}
          onClick={onExportSvg}
          style={exportButtonStyle(canExport)}
          title="Export SVG"
        >
          <Download size={14} />
          <span>Export SVG</span>
        </button>

        <button
          type="button"
          disabled={!canExport}
          onClick={onExportPng}
          style={exportButtonStyle(canExport)}
          title="Export 2x PNG"
        >
          <ImageIcon size={14} />
          <span>Export PNG</span>
        </button>
      </div>
    </header>
  );
}
