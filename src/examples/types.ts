import type { DiagramKind } from '../compiler/core/ast';

export interface ExampleCase {
  readonly id: string;
  readonly title: string;
  readonly diagramType: DiagramKind;
  readonly category: 'valid' | 'error';
  readonly description: string;
  readonly code: string;
}
