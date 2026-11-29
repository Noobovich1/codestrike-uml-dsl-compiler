import type { DiagramTheme } from '../compiler/core/ast';

export interface ScenePoint {
  readonly x: number;
  readonly y: number;
}

export interface SceneShape {
  readonly id: string;
  readonly kind: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly style?: Readonly<Record<string, string>>;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn?: number;
}

export interface SceneConnector {
  readonly id: string;
  readonly fromId: string;
  readonly toId: string;
  readonly kind: string;
  readonly points: readonly ScenePoint[];
  readonly label?: string;
  readonly labelPosition?: ScenePoint;
  readonly fromLabel?: string;
  readonly toLabel?: string;
  readonly dashed?: boolean;
  readonly startMarker?: string;
  readonly endMarker?: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn?: number;
}

export interface SceneContainerDivider {
  readonly y: number;
  readonly label?: string;
}

export interface SceneContainer {
  readonly id: string;
  readonly kind: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly dashed?: boolean;
  readonly dividers?: readonly SceneContainerDivider[];
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly sourceLine: number;
  readonly sourceColumn?: number;
}

export interface SceneActivationBar {
  readonly startY: number;
  readonly endY: number;
  readonly depth: number;
  readonly sourceLine: number;
}

export interface SceneLifeline {
  readonly id: string;
  readonly participantId: string;
  readonly label: string;
  readonly role: string;
  readonly x: number;
  readonly topY: number;
  readonly bottomY: number;
  readonly activations: readonly SceneActivationBar[];
  readonly sourceLine: number;
  readonly sourceColumn?: number;
}

export interface SceneGraph {
  readonly width: number;
  readonly height: number;
  readonly theme: DiagramTheme;
  readonly shapes: readonly SceneShape[];
  readonly connectors: readonly SceneConnector[];
  readonly containers: readonly SceneContainer[];
  readonly lifelines?: readonly SceneLifeline[];
}
