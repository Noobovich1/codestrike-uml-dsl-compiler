import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Code2,
  Download,
  Image as ImageIcon,
  XCircle,
} from 'lucide-react';
import type { CompilationResult } from '../compiler/core/ast';
import type { ExampleCase } from '../examples/types';

export type PipelineStage = 'lex' | 'parse' | 'ir' | 'lp' | 'svg';

export interface NavbarProps {
  readonly examples: readonly ExampleCase[];
  readonly activeExampleId: string;
  readonly onSelectExample: (example: ExampleCase) => void;
  readonly result: CompilationResult;
  readonly onExportSvg?: () => void;
  readonly onExportPng?: () => void;
  readonly canExport?: boolean;
  readonly activeStage?: PipelineStage;
  readonly onSelectStage?: (stage: PipelineStage) => void;
  readonly onStatusClick?: () => void;
  readonly onOpenReference?: () => void;
}

type StageState = 'ok' | 'warn' | 'err' | 'idle';

const STAGE_STATE_LABEL: Readonly<Record<StageState, string>> = {
  ok: 'passed',
  warn: 'has warnings',
  err: 'has errors',
  idle: 'idle',
};

function resolvePipelineStates(
  result: CompilationResult,
): Readonly<Record<PipelineStage, StageState>> {
  const hasLexErr = result.diagnostics.some(
    (d) => d.type === 'LEXICAL' && d.severity === 'error',
  );
  const hasSyntaxErr = result.diagnostics.some(
    (d) => d.type === 'SYNTAX' && d.severity === 'error',
  );
  const hasSemanticErr = result.diagnostics.some(
    (d) => d.type === 'SEMANTIC' && d.severity === 'error',
  );
  const hasSemanticWarn = result.diagnostics.some(
    (d) => d.type === 'SEMANTIC' && d.severity === 'warning',
  );

  const lex: StageState = hasLexErr ? 'err' : 'ok';
  const parse: StageState = hasLexErr ? 'idle' : hasSyntaxErr ? 'err' : 'ok';
  const ir: StageState =
    hasLexErr || hasSyntaxErr ? 'idle' : result.diagramIR ? 'ok' : 'idle';
  const lp: StageState =
    hasLexErr || hasSyntaxErr
      ? 'idle'
      : hasSemanticErr
        ? 'err'
        : hasSemanticWarn
          ? 'warn'
          : 'ok';
  const svg: StageState = !result.success
    ? 'idle'
    : result.sceneGraph
      ? 'ok'
      : 'idle';

  return { lex, parse, ir, lp, svg };
}

const PIPELINE_STAGES: readonly { readonly id: PipelineStage; readonly label: string }[] = [
  { id: 'lex', label: 'LEX' },
  { id: 'parse', label: 'AST' },
  { id: 'ir', label: 'IR' },
  { id: 'lp', label: 'LP' },
  { id: 'svg', label: 'SVG' },
];

export function Navbar({
  examples,
  activeExampleId,
  onSelectExample,
  result,
  onExportSvg,
  onExportPng,
  canExport = false,
  activeStage,
  onSelectStage,
  onStatusClick,
  onOpenReference,
}: NavbarProps) {
  const validExamples = examples.filter((e) => e.category === 'valid');
  const errorExamples = examples.filter((e) => e.category === 'error');

  const errorCount = result.diagnostics.filter((d) => d.severity === 'error').length;
  const warningCount = result.diagnostics.filter((d) => d.severity === 'warning').length;
  const stageStates = resolvePipelineStates(result);

  const statusKey = !result.success ? 'err' : warningCount > 0 ? 'warn' : 'pass';
  const disabledExportTitle =
    'Compile a diagram with layout output to enable export';

  const handleChange = (id: string) => {
    const found = examples.find((e) => e.id === id);
    if (found) {
      onSelectExample(found);
    }
  };

  return (
    <header className="ide-navbar">
      <div className="ide-nav-left">
        <div className="ide-brand">
          <span className="ide-brand-mark" aria-hidden="true">
            <Code2 size={14} strokeWidth={2.2} />
          </span>
          <span>CodeStrike UML-DSL</span>
        </div>

        <span className="ide-divider-v" aria-hidden="true" />

        <label className="ide-select-wrap">
          <span>Preset</span>
          <select
            aria-label="Select DSL Preset"
            className="ide-select"
            value={activeExampleId}
            onChange={(e) => handleChange(e.target.value)}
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

      {/* Live Compiler Pipeline Strip */}
      <nav className="ide-nav-center" aria-label="Compiler pipeline stages">
        <div className="ide-pipeline">
          {PIPELINE_STAGES.map((stage) => {
            const state = stageStates[stage.id];
            const isActive = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                className="ide-pipe-stage"
                data-active={isActive ? 'true' : 'false'}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`${stage.label} stage: ${STAGE_STATE_LABEL[state]}`}
                onClick={() => onSelectStage?.(stage.id)}
                title={`${stage.label} (${STAGE_STATE_LABEL[state]}) — click to inspect`}
              >
                <span
                  className="ide-pipe-dot"
                  data-state={state}
                  aria-hidden="true"
                />
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="ide-nav-right">
        <button
          type="button"
          role="status"
          aria-live="polite"
          className="ide-status-pill"
          data-status={statusKey}
          onClick={onStatusClick}
          title="Click to inspect compiler diagnostics"
        >
          {!result.success ? (
            <>
              <XCircle size={13} aria-hidden="true" />
              <span>
                {errorCount} Error{errorCount === 1 ? '' : 's'}
              </span>
            </>
          ) : warningCount > 0 ? (
            <>
              <AlertTriangle size={13} aria-hidden="true" />
              <span>
                Compiled · {warningCount} Warning{warningCount === 1 ? '' : 's'}
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>Compiled Cleanly</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="ide-btn"
          disabled={!canExport}
          onClick={onExportSvg}
          aria-label="Export SVG"
          title={canExport ? 'Export standalone SVG' : disabledExportTitle}
        >
          <Download size={13} aria-hidden="true" />
          <span className="ide-export-label">Export SVG</span>
        </button>

        <button
          type="button"
          className="ide-btn"
          disabled={!canExport}
          onClick={onExportPng}
          aria-label="Export PNG"
          title={canExport ? 'Export 2x PNG' : disabledExportTitle}
        >
          <ImageIcon size={13} aria-hidden="true" />
          <span className="ide-export-label">Export PNG</span>
        </button>

        {onOpenReference && (
          <button
            type="button"
            className="ide-btn"
            onClick={onOpenReference}
            aria-label="Open DSL syntax and keyboard reference (?)"
            title="DSL Syntax & Shortcuts (?)"
          >
            <BookOpen size={13} aria-hidden="true" />
            <span className="ide-export-label">Docs</span>
          </button>
        )}
      </div>
    </header>
  );
}
