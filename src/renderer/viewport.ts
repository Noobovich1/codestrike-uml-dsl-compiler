import type { ScenePoint } from './sceneTypes';

export interface ViewportState {
  readonly scale: number;
  readonly translateX: number;
  readonly translateY: number;
}

export const MIN_ZOOM = 0.25;
export const MAX_ZOOM = 3;
export const ZOOM_STEP = 0.15;

export const DEFAULT_VIEWPORT: ViewportState = {
  scale: 1,
  translateX: 0,
  translateY: 0,
};

export function clampZoom(scale: number): number {
  if (!Number.isFinite(scale)) {
    return 1;
  }
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(scale.toFixed(4))));
}

export function resetViewport(): ViewportState {
  return DEFAULT_VIEWPORT;
}

export function zoomIn(viewport: ViewportState, step: number = ZOOM_STEP): ViewportState {
  return {
    ...viewport,
    scale: clampZoom(viewport.scale + step),
  };
}

export function zoomOut(viewport: ViewportState, step: number = ZOOM_STEP): ViewportState {
  return {
    ...viewport,
    scale: clampZoom(viewport.scale - step),
  };
}

export function zoomAtPoint(
  viewport: ViewportState,
  targetScale: number,
  anchor: ScenePoint,
): ViewportState {
  const nextScale = clampZoom(targetScale);
  if (nextScale === viewport.scale) {
    return viewport;
  }
  const ratio = nextScale / viewport.scale;
  return {
    scale: nextScale,
    translateX: anchor.x - (anchor.x - viewport.translateX) * ratio,
    translateY: anchor.y - (anchor.y - viewport.translateY) * ratio,
  };
}

export function panViewport(
  viewport: ViewportState,
  dx: number,
  dy: number,
): ViewportState {
  return {
    ...viewport,
    translateX: viewport.translateX + dx,
    translateY: viewport.translateY + dy,
  };
}
