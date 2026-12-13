import { useEffect, useRef } from 'react';
import Editor, { type BeforeMount, type OnMount } from '@monaco-editor/react';
import type { CompilerDiagnostic } from '../compiler/core/ast';
import { buildMonacoMarkers } from './ideHelpers';
import { DSL_LANGUAGE_ID, registerDslLanguage } from './monacoDslLanguage';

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
}

export function EditorPanel({
  value,
  onChange,
  diagnostics,
  jumpTarget,
}: EditorPanelProps) {
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const monacoRef = useRef<Parameters<OnMount>[1] | null>(null);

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
    <div style={{ flex: 1, minHeight: 0, width: '100%' }}>
      <Editor
        height="100%"
        defaultLanguage={DSL_LANGUAGE_ID}
        language={DSL_LANGUAGE_ID}
        theme="vs-dark"
        value={value}
        onChange={(next) => onChange(next ?? '')}
        beforeMount={handleBeforeMount}
        onMount={handleMount}
        options={{
          fontSize: 13.5,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
        }}
      />
    </div>
  );
}
