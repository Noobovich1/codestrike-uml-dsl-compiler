import { useEffect, useRef } from 'react';
import Editor, { type BeforeMount, type OnMount } from '@monaco-editor/react';
import { RotateCcw } from 'lucide-react';
import type { CompilerDiagnostic } from '../compiler/core/ast';
import { buildMonacoMarkers } from './ideHelpers';
import {
  DSL_LANGUAGE_ID,
  DSL_THEME_ID,
  registerDslLanguage,
} from './monacoDslLanguage';

export interface EditorJumpTarget {
  readonly line: number;
  readonly column?: number;
  readonly seq: number;
}

export interface EditorPanelProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly diagnostics: readonly CompilerDiagnostic[];
  readonly jumpTarget?: EditorJumpTarget | null;
  readonly fileName?: string;
  readonly presetDescription?: string;
  readonly isDirty?: boolean;
  readonly onResetToPreset?: () => void;
}

export function EditorPanel({
  value,
  onChange,
  diagnostics,
  jumpTarget,
  fileName = 'diagram.uml-dsl',
  presetDescription,
  isDirty = false,
  onResetToPreset,
}: EditorPanelProps) {
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const monacoRef = useRef<Parameters<OnMount>[1] | null>(null);

  const lineCount = value.length === 0 ? 0 : value.split('\n').length;

  const handleBeforeMount: BeforeMount = (monaco) => {
    registerDslLanguage(monaco);
  };

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    registerDslLanguage(monaco);

    const model = editor.getModel();
    if (model) {
      const markers = buildMonacoMarkers(diagnostics, {
        error: monaco.MarkerSeverity.Error,
        warning: monaco.MarkerSeverity.Warning,
      });
      monaco.editor.setModelMarkers(model, 'dsl-compiler', [...markers]);
    }
  };

  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    if (!editor || !monaco) {
      return;
    }
    const model = editor.getModel();
    if (!model) {
      return;
    }
    const markers = buildMonacoMarkers(diagnostics, {
      error: monaco.MarkerSeverity.Error,
      warning: monaco.MarkerSeverity.Warning,
    });
    monaco.editor.setModelMarkers(model, 'dsl-compiler', [...markers]);
  }, [diagnostics]);

  useEffect(() => {
    if (!jumpTarget || !editorRef.current) {
      return;
    }
    const lineNumber = Math.max(1, jumpTarget.line);
    const column = Math.max(1, jumpTarget.column ?? 1);
    editorRef.current.revealLineInCenter(lineNumber);
    editorRef.current.setPosition({ lineNumber, column });
    editorRef.current.focus();
  }, [jumpTarget]);

  return (
    <div style={{ flex: 1, minHeight: 0, width: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="ide-editor-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span className="ide-editor-file">{fileName}</span>
          {isDirty && <span className="ide-dirty-pill">Modified</span>}
          {!isDirty && presetDescription && (
            <span
              className="ide-editor-desc"
              style={{
                color: 'var(--shell-subtle)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontSize: '11px',
              }}
              title={presetDescription}
            >
              — {presetDescription}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {isDirty && onResetToPreset && (
            <button
              type="button"
              className="ide-btn"
              style={{ height: '22px', padding: '0 7px', fontSize: '11px' }}
              onClick={onResetToPreset}
              title="Revert changes back to the original preset"
            >
              <RotateCcw size={11} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
          <span className="ide-editor-meta">
            {DSL_LANGUAGE_ID} · {lineCount} ln
          </span>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, width: '100%' }}>
        <Editor
          height="100%"
          defaultLanguage={DSL_LANGUAGE_ID}
          language={DSL_LANGUAGE_ID}
          theme={DSL_THEME_ID}
          value={value}
          onChange={(next) => onChange(next ?? '')}
          beforeMount={handleBeforeMount}
          onMount={handleMount}
          options={{
            fontSize: 13,
            lineHeight: 21,
            fontFamily:
              "'JetBrains Mono', 'Cascadia Code', 'Fira Code', ui-monospace, monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            padding: { top: 10, bottom: 10 },
            renderLineHighlight: 'line',
          }}
        />
      </div>
    </div>
  );
}
