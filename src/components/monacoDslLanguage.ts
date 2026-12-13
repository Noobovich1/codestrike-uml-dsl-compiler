import type { Monaco } from '@monaco-editor/react';

export const DSL_LANGUAGE_ID = 'diagram-dsl';
export const DSL_THEME_ID = 'codestrike-ulm-dark';

export interface DslSnippet {
  readonly label: string;
  readonly detail: string;
  readonly insertText: string;
}

export const DSL_DIAGRAM_KEYWORDS: readonly string[] = [
  'flowchart',
  'statechart',
  'classdiagram',
  'erdiagram',
  'sequence',
];

export const DSL_BLOCK_KEYWORDS: readonly string[] = [
  'group',
  'composite',
  'package',
  'class',
  'interface',
  'entity',
  'alt',
  'else',
  'par',
  'and',
  'loop',
  'opt',
  'end',
];

export const DSL_DOMAIN_KEYWORDS: readonly string[] = [
  // Header & shared
  'theme',
  'autonumber',
  'top',
  'bottom',
  'left',
  'right',
  'to',
  'vertical',
  'horizontal',
  'TB',
  'LR',
  'BT',
  'RL',
  'note',
  'of',
  'over',
  'style',
  'fill',
  'stroke',
  'color',
  // Flowchart
  'start',
  'stop',
  'step',
  'decide',
  'input',
  'database',
  'subroutine',
  'circle',
  // State Machine
  'state',
  'initial',
  'final',
  'entry',
  'exit',
  'do',
  'history',
  'choice',
  'fork',
  'join',
  'if',
  'or',
  'not',
  // Class Diagram
  'abstract',
  'enum',
  'extends',
  'implements',
  'public',
  'private',
  'protected',
  'contains',
  'aggregates',
  'associates',
  'depends',
  // ER Diagram
  'primary',
  'unique',
  'required',
  'auto',
  'ref',
  'default',
  // Sequence Diagram
  'actor',
  'participant',
  'boundary',
  'control',
  'activate',
  'deactivate',
];

export const DSL_KEYWORDS: readonly string[] = [
  ...DSL_DIAGRAM_KEYWORDS,
  ...DSL_BLOCK_KEYWORDS,
  ...DSL_DOMAIN_KEYWORDS,
];

export const DSL_THEMES: readonly string[] = [
  'default',
  'neutral',
  'dark',
  'forest',
  'base',
];

export const DSL_SNIPPETS: readonly DslSnippet[] = [
  {
    label: 'flowchart',
    detail: 'Flowchart diagram template',
    insertText: [
      'flowchart "${1:FlowTitle}" TB',
      '  start S "${2:Start}"',
      '  step P "${3:Process}"',
      '  decide D "${4:Valid?}"',
      '  stop E "${5:End}"',
      '  S -> P',
      '  P -> D',
      '  D -[yes]-> E : "ok"',
      '  D -[no]-> P : "retry"',
    ].join('\n'),
  },
  {
    label: 'statechart',
    detail: 'State Machine diagram template',
    insertText: [
      'statechart "${1:StateTitle}" TB',
      '  initial Idle "${2:Idle}"',
      '  state Active',
      '    entry "${3:init()}"',
      '    exit "${4:cleanup()}"',
      '  end',
      '  final Done',
      '  Idle -> Active : "${5:start}"',
      '  Active -> Done : "${6:finish}"',
    ].join('\n'),
  },
  {
    label: 'classdiagram',
    detail: 'Class diagram template',
    insertText: [
      'classdiagram "${1:DomainModel}"',
      '  interface ${2:Identifiable}',
      '    public getId(): String',
      '  end',
      '  class ${3:Entity} implements ${2:Identifiable}',
      '    private id: String',
      '    public getId(): String',
      '  end',
    ].join('\n'),
  },
  {
    label: 'erdiagram',
    detail: 'ER diagram template',
    insertText: [
      'erdiagram "${1:DatabaseSchema}"',
      '  entity ${2:User}',
      '    id: int primary auto',
      '    email: varchar(100) unique required',
      '  end',
      '  entity ${3:Order}',
      '    id: int primary auto',
      '    user_id: int required ref ${2:User}.id',
      '  end',
      '  ${2:User} 1-N ${3:Order} : "places"',
    ].join('\n'),
  },
  {
    label: 'sequence',
    detail: 'Sequence diagram template',
    insertText: [
      'sequence "${1:SequenceTitle}" autonumber',
      '  actor ${2:Client} "Client"',
      '  participant ${3:API} "API Gateway"',
      '  ${2:Client} -> ${3:API} : "${4:Request}"',
      '  activate ${3:API}',
      '  ${3:API} --> ${2:Client} : "${5:200 OK}"',
      '  deactivate ${3:API}',
    ].join('\n'),
  },
  {
    label: 'alt',
    detail: 'Sequence alt/else combined fragment',
    insertText: [
      'alt "${1:Success}"',
      '  $2',
      'else "${3:Failure}"',
      '  $4',
      'end',
    ].join('\n'),
  },
  {
    label: 'par',
    detail: 'Sequence par/and parallel fragment',
    insertText: [
      'par "${1:Branch 1}"',
      '  $2',
      'and "${3:Branch 2}"',
      '  $4',
      'end',
    ].join('\n'),
  },
  {
    label: 'loop',
    detail: 'Sequence loop fragment',
    insertText: ['loop "${1:Condition}"', '  $2', 'end'].join('\n'),
  },
  {
    label: 'opt',
    detail: 'Sequence opt fragment',
    insertText: ['opt "${1:Optional}"', '  $2', 'end'].join('\n'),
  },
  {
    label: 'group',
    detail: 'Flowchart group container',
    insertText: ['group ${1:GroupId} "${2:Group Label}"', '  $3', 'end'].join('\n'),
  },
  {
    label: 'composite',
    detail: 'State composite container',
    insertText: ['composite ${1:CompositeId} "${2:Label}"', '  $3', 'end'].join('\n'),
  },
  {
    label: 'note over',
    detail: 'Sequence note spanning participants',
    insertText: 'note over ${1:A}, ${2:B} : "${3:Note text}"',
  },
];

// WeakSet keyed by Monaco instance guarantees HMR-safe one-time registration
// without leaking memory or duplicating completion items across reloads.
const registeredMonacos = new WeakSet<object>();

export function registerDslLanguage(monaco: Monaco): void {
  if (registeredMonacos.has(monaco)) {
    return;
  }
  registeredMonacos.add(monaco);

  const alreadyRegistered = monaco.languages
    .getLanguages()
    .some((lang: { readonly id: string }) => lang.id === DSL_LANGUAGE_ID);

  if (!alreadyRegistered) {
    monaco.languages.register({ id: DSL_LANGUAGE_ID });
  }

  monaco.languages.setLanguageConfiguration(DSL_LANGUAGE_ID, {
    comments: {
      lineComment: '//',
      blockComment: ['/*', '*/'],
    },
    brackets: [
      ['[', ']'],
      ['(', ')'],
      ['<', '>'],
    ],
    autoClosingPairs: [
      { open: '"', close: '"' },
      { open: '(', close: ')' },
      { open: '[', close: ']' },
      { open: '<', close: '>' },
    ],
  });

  monaco.languages.setMonarchTokensProvider(DSL_LANGUAGE_ID, {
    defaultToken: '',
    diagramKeywords: [...DSL_DIAGRAM_KEYWORDS],
    blockKeywords: [...DSL_BLOCK_KEYWORDS],
    keywords: [...DSL_DOMAIN_KEYWORDS],
    themes: [...DSL_THEMES],
    booleans: ['true', 'false'],
    tokenizer: {
      root: [
        [/\/\/.*$/, 'comment'],
        [/\/\*/, 'comment', '@comment'],
        [/"([^"\\]|\\.)*"/, 'string'],
        [/1-0\.\.N|1-N|1-1|N-M/, 'operator'],
        [/-\[[^\]]+\]->|-->|->/, 'operator'],
        [/==|!=|<=|>=|[<>+\-*/:~#]/, 'operator'],
        [/\d+\.\d+|\d+/, 'number'],
        [
          /[a-zA-Z_][\w]*/,
          {
            cases: {
              '@diagramKeywords': 'keyword.control',
              '@blockKeywords': 'keyword',
              '@keywords': 'keyword',
              '@themes': 'type',
              '@booleans': 'constant.language',
              '@default': 'identifier',
            },
          },
        ],
        [/[[\]().,]/, 'delimiter'],
      ],
      comment: [
        [/[^/*]+/, 'comment'],
        [/\*\//, 'comment', '@pop'],
        [/[/*]/, 'comment'],
      ],
    },
  });

  if (monaco.editor?.defineTheme) {
    monaco.editor.defineTheme(DSL_THEME_ID, {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword.control', foreground: 'f97316', fontStyle: 'bold' },
        { token: 'keyword', foreground: 'e2e8f0', fontStyle: 'bold' },
        { token: 'operator', foreground: 'fb923c' },
        { token: 'string', foreground: '86efac' },
        { token: 'comment', foreground: '71767e', fontStyle: 'italic' },
        { token: 'number', foreground: 'fcd34d' },
        { token: 'type', foreground: '93c5fd' },
      ],
      colors: {
        'editor.background': '#181a1c',
        'editor.foreground': '#f3f2ee',
        'editorLineNumber.foreground': '#636870',
        'editorLineNumber.activeForeground': '#f3f2ee',
        'editorCursor.foreground': '#e04f16',
        'editor.lineHighlightBackground': '#22252a',
        'editor.selectionBackground': '#e04f1638',
        'editor.inactiveSelectionBackground': '#e04f161f',
        'editorGutter.background': '#181a1c',
      },
    });
  }

  monaco.languages.registerCompletionItemProvider(DSL_LANGUAGE_ID, {
    provideCompletionItems: (
      model: {
        getWordUntilPosition: (pos: {
          readonly lineNumber: number;
          readonly column: number;
        }) => { readonly startColumn: number; readonly endColumn: number };
      },
      position: { readonly lineNumber: number; readonly column: number },
    ) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const snippetItems = DSL_SNIPPETS.map((snippet) => ({
        label: snippet.label,
        kind: monaco.languages.CompletionItemKind.Snippet,
        detail: snippet.detail,
        insertText: snippet.insertText,
        insertTextRules:
          monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        range,
      }));

      const snippetLabels = new Set(DSL_SNIPPETS.map((s) => s.label));
      const keywordItems = DSL_KEYWORDS.filter((kw) => !snippetLabels.has(kw)).map(
        (kw) => ({
          label: kw,
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: kw,
          range,
        }),
      );

      return {
        suggestions: [...snippetItems, ...keywordItems],
      };
    },
  });
}
