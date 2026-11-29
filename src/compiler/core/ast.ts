import type { SceneGraph } from '../../renderer/sceneTypes';

export type DiagramKind = 'state' | 'flowchart' | 'class' | 'er' | 'sequence';
export type DiagramDirection = 'TB' | 'BT' | 'LR' | 'RL';
export type DiagramTheme = 'default' | 'neutral' | 'dark' | 'forest' | 'base';

export type DiagnosticType = 'LEXICAL' | 'SYNTAX' | 'SEMANTIC';
export type DiagnosticSeverity = 'error' | 'warning';

export interface CompilerDiagnostic {
  readonly type: DiagnosticType;
  readonly severity: DiagnosticSeverity;
  readonly line: number;
  readonly column: number;
  readonly endColumn?: number;
  readonly message: string;
}

export interface SymbolEntry {
  readonly name: string;
  readonly kind: string;
  readonly scope: string;
  readonly line: number;
  readonly column: number;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface LogicFact {
  readonly predicate: string;
  readonly args: readonly string[];
  readonly line?: number;
  readonly column?: number;
}

export interface ParseTreeNode {
  readonly name: string;
  readonly kind: 'rule' | 'token';
  readonly text?: string;
  readonly line?: number;
  readonly column?: number;
  readonly children: readonly ParseTreeNode[];
}

export interface IRStateAction {
  readonly trigger: 'entry' | 'exit' | 'do';
  readonly text: string;
}

export interface IRMethodParam {
  readonly name: string;
  readonly typeRef: string;
}

export interface IRClassMember {
  readonly kind: 'field' | 'method';
  readonly visibility: 'public' | 'private' | 'protected' | 'package';
  readonly name: string;
  readonly typeRef?: string;
  readonly params?: readonly IRMethodParam[];
  readonly returnType?: string;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRErAttribute {
  readonly name: string;
  readonly typeRef: string;
  readonly constraints: readonly string[];
  readonly comment?: string;
  readonly fkTarget?: {
    readonly entity: string;
    readonly attribute: string;
  };
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRNode {
  readonly id: string;
  readonly label: string;
  readonly kind: string;
  readonly parentId?: string;
  readonly stereotype?: string;
  readonly generic?: string;
  readonly actions?: readonly IRStateAction[];
  readonly members?: readonly IRClassMember[];
  readonly enumValues?: readonly string[];
  readonly attributes?: readonly IRErAttribute[];
  readonly style?: Readonly<Record<string, string>>;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IREdge {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly kind: string;
  readonly label?: string;
  readonly guard?: string;
  readonly action?: string;
  readonly branch?: string;
  readonly fromMultiplicity?: string;
  readonly toMultiplicity?: string;
  readonly dashed?: boolean;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRGroup {
  readonly id: string;
  readonly label: string;
  readonly kind: string;
  readonly parentId?: string;
  readonly childIds: readonly string[];
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRSequenceMessage {
  readonly kind: 'message';
  readonly from: string;
  readonly to: string;
  readonly label: string;
  readonly dashed: boolean;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRSequenceActivation {
  readonly kind: 'activate' | 'deactivate';
  readonly participant: string;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRSequenceNote {
  readonly kind: 'note';
  readonly position: 'left of' | 'right of' | 'over';
  readonly targets: readonly string[];
  readonly text: string;
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export interface IRSequenceFragmentBranch {
  readonly label: string;
  readonly items: readonly IRSequenceItem[];
}

export interface IRSequenceFragment {
  readonly kind: 'fragment';
  readonly operator: 'alt' | 'par' | 'loop' | 'opt';
  readonly branches: readonly IRSequenceFragmentBranch[];
  readonly sourceLine: number;
  readonly sourceColumn: number;
}

export type IRSequenceItem =
  | IRSequenceMessage
  | IRSequenceActivation
  | IRSequenceNote
  | IRSequenceFragment;

export interface DiagramIR {
  readonly diagramType: DiagramKind;
  readonly title: string;
  readonly direction: DiagramDirection;
  readonly theme: DiagramTheme;
  readonly autonumber?: boolean;
  readonly nodes: readonly IRNode[];
  readonly edges: readonly IREdge[];
  readonly groups: readonly IRGroup[];
  readonly sequenceItems?: readonly IRSequenceItem[];
}

export interface CompilationResult {
  readonly success: boolean;
  readonly diagramType: DiagramKind;
  readonly diagramIR?: DiagramIR;
  readonly sceneGraph?: SceneGraph;
  readonly parseTreeRoot?: ParseTreeNode;
  readonly diagnostics: readonly CompilerDiagnostic[];
  readonly symbolTable: readonly SymbolEntry[];
  readonly logicFacts: readonly LogicFact[];
}

export interface HandlerOutput {
  readonly nodes: readonly IRNode[];
  readonly edges: readonly IREdge[];
  readonly groups: readonly IRGroup[];
  readonly sequenceItems: readonly IRSequenceItem[];
  readonly symbols: readonly SymbolEntry[];
  readonly diagnostics: readonly CompilerDiagnostic[];
  readonly facts: readonly LogicFact[];
}

export const EMPTY_HANDLER_OUTPUT: HandlerOutput = {
  nodes: [],
  edges: [],
  groups: [],
  sequenceItems: [],
  symbols: [],
  diagnostics: [],
  facts: [],
};

export interface TransitionInput {
  readonly from: string;
  readonly to: string;
  readonly dashed?: boolean;
  readonly label?: string;
  readonly guard?: string;
  readonly action?: string;
  readonly line: number;
  readonly column: number;
}

export interface NoteInput {
  readonly position: 'left of' | 'right of' | 'over';
  readonly targets: readonly string[];
  readonly text: string;
  readonly line: number;
  readonly column: number;
}

export interface HandlerContext {
  readonly diagramType: DiagramKind;
  readonly currentScope: string;
  readonly parentId?: string;
  readonly handleTransition: (input: TransitionInput) => HandlerOutput;
  readonly handleNote: (input: NoteInput) => HandlerOutput;
}

export interface ValidatorInput {
  readonly diagramIR: DiagramIR;
  readonly symbolTable: readonly SymbolEntry[];
  readonly logicFacts: readonly LogicFact[];
}

export type ValidatorFn = (input: ValidatorInput) => readonly CompilerDiagnostic[];
