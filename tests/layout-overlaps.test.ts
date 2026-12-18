import { describe, expect, it } from 'vitest';
import { compileDSL } from '../src/compiler/core/compiler';
import {
  CLASS_ER_VALID_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
  VALID_FLOWCHART_EXAMPLE,
  VALID_STATE_EXAMPLE,
} from '../src/examples';
import type { SceneConnector, ScenePoint, SceneShape } from '../src/renderer/sceneTypes';

interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

function rectsOverlap(a: Rect, b: Rect, margin = 0): boolean {
  return (
    a.x < b.x + b.width + margin &&
    a.x + a.width + margin > b.x &&
    a.y < b.y + b.height + margin &&
    a.y + a.height + margin > b.y
  );
}

function segmentIntersectsRectInterior(
  p1: ScenePoint,
  p2: ScenePoint,
  rect: Rect,
  inset = 1,
): boolean {
  const rx1 = rect.x + inset;
  const ry1 = rect.y + inset;
  const rx2 = rect.x + rect.width - inset;
  const ry2 = rect.y + rect.height - inset;
  if (rx2 <= rx1 || ry2 <= ry1) return false;

  // Axis-aligned fast path (orthogonal connectors)
  if (Math.abs(p1.x - p2.x) < 0.5) {
    const x = (p1.x + p2.x) / 2;
    const minY = Math.min(p1.y, p2.y);
    const maxY = Math.max(p1.y, p2.y);
    return x > rx1 && x < rx2 && maxY > ry1 && minY < ry2;
  }
  if (Math.abs(p1.y - p2.y) < 0.5) {
    const y = (p1.y + p2.y) / 2;
    const minX = Math.min(p1.x, p2.x);
    const maxX = Math.max(p1.x, p2.x);
    return y > ry1 && y < ry2 && maxX > rx1 && minX < rx2;
  }

  // General segment bounding-box + Liang-Barsky check
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  let t0 = 0;
  let t1 = 1;
  const p = [-dx, dx, -dy, dy];
  const q = [p1.x - rx1, rx2 - p1.x, p1.y - ry1, ry2 - p1.y];
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-9) {
      if (q[i] < 0) return false;
    } else {
      const t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
    }
  }
  return t0 < t1;
}

function estimateConnectorLabelRect(connector: SceneConnector): Rect | undefined {
  const text = connector.label?.trim();
  if (!text || !connector.labelPosition) return undefined;
  const width = Math.max(24, text.length * 7 + 12);
  const height = 18;
  const isSelf = Boolean(connector.metadata?.selfMessage);
  return {
    x: isSelf ? connector.labelPosition.x - 4 : connector.labelPosition.x - width / 2,
    y: connector.labelPosition.y - 10,
    width,
    height,
  };
}

const GRAPH_PRESETS = [
  VALID_STATE_EXAMPLE,
  VALID_FLOWCHART_EXAMPLE,
  ...CLASS_ER_VALID_EXAMPLES,
];

describe('Flowchart preset default theme', () => {
  it('uses the default light theme instead of unexpectedly switching to dark mode', () => {
    const res = compileDSL(VALID_FLOWCHART_EXAMPLE.code);
    expect(res.success).toBe(true);
    expect(res.diagramIR?.theme).toBe('default');
    expect(res.sceneGraph?.theme).toBe('default');
  });

  it('attaches diamond side branches to the left and right vertices of the decide diamond', () => {
    const res = compileDSL(VALID_FLOWCHART_EXAMPLE.code);
    const scene = res.sceneGraph!;
    const check = scene.shapes.find((s) => s.id === 'Check')!;
    const checkCy = Math.round(check.y + check.height / 2);

    const toHome = scene.connectors.find((c) => c.fromId === 'Check' && c.toId === 'Home')!;
    const toRetry = scene.connectors.find((c) => c.fromId === 'Check' && c.toId === 'Retry')!;
    const toError = scene.connectors.find((c) => c.fromId === 'Check' && c.toId === 'Error')!;

    expect(toHome.points[0]).toEqual({ x: check.x, y: checkCy });
    expect(toRetry.points[0]).toEqual({
      x: Math.round(check.x + check.width / 2),
      y: check.y + check.height,
    });
    expect(toError.points[0]).toEqual({ x: check.x + check.width, y: checkCy });
  });

  it('attaches statechart choice diamond branches to exact diamond vertices', () => {
    const res = compileDSL(VALID_STATE_EXAMPLE.code);
    const scene = res.sceneGraph!;
    const choice = scene.shapes.find((s) => s.id === 'CheckStock')!;
    const choiceCx = Math.round(choice.x + choice.width / 2);
    const choiceCy = Math.round(choice.y + choice.height / 2);

    const toFulfillment = scene.connectors.find(
      (c) => c.fromId === 'CheckStock' && c.toId === 'Fulfillment',
    )!;
    const toCancelled = scene.connectors.find(
      (c) => c.fromId === 'CheckStock' && c.toId === 'Cancelled',
    )!;

    expect(toFulfillment.points[0]).toEqual({ x: choiceCx, y: choice.y + choice.height });
    expect(toCancelled.points[0]).toEqual({ x: choice.x, y: choiceCy });
  });

  it('attaches custom flowchart diamond back-edge to right vertex and forward edge to bottom vertex', () => {
    const res = compileDSL(`flowchart "CustomLoop" TB
  start S "Start"
  step P "Process"
  decide V "Valid?"
  stop E "End"
  S -> P
  P -> V
  V -[yes]-> E : "ok"
  V -[no]-> P : "retry"
`);
    expect(res.success).toBe(true);
    const scene = res.sceneGraph!;
    const v = scene.shapes.find((s) => s.id === 'V')!;
    const vCx = Math.round(v.x + v.width / 2);
    const vCy = Math.round(v.y + v.height / 2);

    const toEnd = scene.connectors.find((c) => c.fromId === 'V' && c.toId === 'E')!;
    const toProcess = scene.connectors.find((c) => c.fromId === 'V' && c.toId === 'P')!;

    expect(toEnd.points[0]).toEqual({ x: vCx, y: v.y + v.height });
    expect(toProcess.points[0]).toEqual({ x: v.x + v.width, y: vCy });
  });
});

describe('Graph diagram layout overlap regressions (State, Flowchart, Class, ER)', () => {
  for (const preset of GRAPH_PRESETS) {
    describe(preset.id, () => {
      it('has zero shape-to-shape overlaps (including notes)', () => {
        const res = compileDSL(preset.code);
        expect(res.success).toBe(true);
        const shapes = res.sceneGraph!.shapes;

        for (let i = 0; i < shapes.length; i++) {
          for (let j = i + 1; j < shapes.length; j++) {
            const a = shapes[i];
            const b = shapes[j];
            expect(
              rectsOverlap(a, b),
              `Shapes "${a.id}" and "${b.id}" overlap in ${preset.id}`,
            ).toBe(false);
          }
        }
      });

      it('has zero non-member shape overlaps with containers', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;
        const ir = res.diagramIR!;
        const groupMembers = new Map<string, Set<string>>();

        const collectMembers = (groupId: string): Set<string> => {
          const cached = groupMembers.get(groupId);
          if (cached) return cached;
          const set = new Set<string>();
          const g = ir.groups.find((gr) => gr.id === groupId);
          if (g) {
            for (const cid of g.childIds) {
              set.add(cid);
              if (ir.groups.some((gr) => gr.id === cid)) {
                for (const nested of collectMembers(cid)) {
                  set.add(nested);
                }
              }
            }
          }
          groupMembers.set(groupId, set);
          return set;
        };

        for (const container of scene.containers) {
          const members = collectMembers(container.id);
          for (const shape of scene.shapes) {
            if (members.has(shape.id)) continue;
            expect(
              rectsOverlap(shape, container),
              `Non-member shape "${shape.id}" overlaps container "${container.id}" in ${preset.id}`,
            ).toBe(false);
          }
        }
      });

      it('routes connectors without cutting through intermediate non-endpoint shapes', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;

        for (const conn of scene.connectors) {
          if (conn.kind === 'note-link') continue;
          for (let i = 0; i < conn.points.length - 1; i++) {
            const p1 = conn.points[i];
            const p2 = conn.points[i + 1];
            for (const shape of scene.shapes) {
              if (shape.id === conn.fromId || shape.id === conn.toId) continue;
              expect(
                segmentIntersectsRectInterior(p1, p2, shape),
                `Connector "${conn.id}" (${conn.fromId} -> ${conn.toId}) cuts through shape "${shape.id}" in ${preset.id}`,
              ).toBe(false);
            }
          }
        }
      });

      it('places connector labels without overlapping shapes or other connector labels', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;
        const labelEntries: { readonly id: string; readonly rect: Rect }[] = [];

        for (const conn of scene.connectors) {
          const rect = estimateConnectorLabelRect(conn);
          if (!rect) continue;
          labelEntries.push({ id: conn.id, rect });

          for (const shape of scene.shapes) {
            expect(
              rectsOverlap(rect, shape),
              `Label of connector "${conn.id}" ("${conn.label}") overlaps shape "${shape.id}" in ${preset.id}`,
            ).toBe(false);
          }
        }

        for (let i = 0; i < labelEntries.length; i++) {
          for (let j = i + 1; j < labelEntries.length; j++) {
            expect(
              rectsOverlap(labelEntries[i].rect, labelEntries[j].rect),
              `Connector labels "${labelEntries[i].id}" and "${labelEntries[j].id}" overlap in ${preset.id}`,
            ).toBe(false);
          }
        }
      });

      it('separates multiple connectors attached to the same endpoint', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;
        const shapeMap = new Map<string, SceneShape>(scene.shapes.map((s) => [s.id, s]));
        const portKeys = new Map<string, string>();

        for (const conn of scene.connectors) {
          if (conn.kind === 'note-link' || conn.fromId === conn.toId || conn.points.length < 2) {
            continue;
          }
          const endpoints: readonly [string, ScenePoint][] = [
            [conn.fromId, conn.points[0]],
            [conn.toId, conn.points[conn.points.length - 1]],
          ];
          for (const [nodeId, pt] of endpoints) {
            if (!shapeMap.has(nodeId)) continue;
            const key = `${nodeId}@${Math.round(pt.x)},${Math.round(pt.y)}`;
            const existing = portKeys.get(key);
            expect(
              existing,
              `Connectors "${existing}" and "${conn.id}" share identical port ${key} in ${preset.id}`,
            ).toBeUndefined();
            portKeys.set(key, conn.id);
          }
        }
      });
    });
  }
});

describe('Sequence diagram fragment & label overlap regressions', () => {
  for (const preset of SEQUENCE_VALID_EXAMPLES) {
    describe(preset.id, () => {
      it('keeps fragment operator tabs and guard/divider labels clear of lifeline activation bars', () => {
        const res = compileDSL(preset.code);
        expect(res.success).toBe(true);
        const scene = res.sceneGraph!;
        const lifelines = scene.lifelines ?? [];

        for (const container of scene.containers) {
          const tabWidth = Math.max(46, container.kind.length * 9 + 20);
          const tabRect: Rect = {
            x: container.x,
            y: container.y,
            width: tabWidth,
            height: 22,
          };

          const guardX =
            typeof container.metadata?.guardLabelX === 'number'
              ? container.metadata.guardLabelX
              : container.x + tabWidth + 10;
          const guardRect: Rect | undefined = container.label
            ? {
                x: guardX,
                y: container.y + 4,
                width: (`[${container.label}]`).length * 6.8,
                height: 16,
              }
            : undefined;

          for (const lifeline of lifelines) {
            for (const bar of lifeline.activations) {
              const offsetX = (bar.depth - 1) * 6;
              const barRect: Rect = {
                x: lifeline.x - 5 + offsetX,
                y: bar.startY,
                width: 10,
                height: Math.max(12, bar.endY - bar.startY),
              };
              expect(
                rectsOverlap(tabRect, barRect),
                `Fragment "${container.id}" (${container.kind}) tab overlaps activation bar on "${lifeline.participantId}" in ${preset.id}`,
              ).toBe(false);

              if (guardRect) {
                expect(
                  rectsOverlap(guardRect, barRect),
                  `Fragment "${container.id}" guard "[${container.label}]" overlaps activation bar on "${lifeline.participantId}" in ${preset.id}`,
                ).toBe(false);
              }

              const dividerLabelXs = (container.metadata?.dividerLabelXs as readonly number[] | undefined) ?? [];
              for (let i = 0; i < (container.dividers ?? []).length; i++) {
                const div = container.dividers![i];
                if (!div.label) continue;
                const divX = dividerLabelXs[i] ?? container.x + 12;
                const divRect: Rect = {
                  x: divX,
                  y: div.y + 4,
                  width: (`[${div.label}]`).length * 6.8,
                  height: 16,
                };
                expect(
                  rectsOverlap(divRect, barRect),
                  `Fragment "${container.id}" divider "[${div.label}]" overlaps activation bar on "${lifeline.participantId}" in ${preset.id}`,
                ).toBe(false);
              }
            }
          }
        }
      });

      it('keeps sequence message labels below fragment header and divider labels', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;

        for (const container of scene.containers) {
          const tabWidth = Math.max(46, container.kind.length * 9 + 20);
          const guardX =
            typeof container.metadata?.guardLabelX === 'number'
              ? container.metadata.guardLabelX
              : container.x + tabWidth + 10;
          const headerLabels: Rect[] = [];
          if (container.label) {
            headerLabels.push({
              x: guardX,
              y: container.y + 4,
              width: (`[${container.label}]`).length * 6.8,
              height: 16,
            });
          }
          const dividerLabelXs = (container.metadata?.dividerLabelXs as readonly number[] | undefined) ?? [];
          for (let i = 0; i < (container.dividers ?? []).length; i++) {
            const div = container.dividers![i];
            if (!div.label) continue;
            const divX = dividerLabelXs[i] ?? container.x + 12;
            headerLabels.push({
              x: divX,
              y: div.y + 4,
              width: (`[${div.label}]`).length * 6.8,
              height: 16,
            });
          }

          for (const conn of scene.connectors) {
            const msgLabel = estimateConnectorLabelRect(conn);
            if (!msgLabel) continue;
            for (const hdr of headerLabels) {
              expect(
                rectsOverlap(msgLabel, hdr),
                `Message "${conn.label}" overlaps fragment "${container.id}" header/divider label in ${preset.id}`,
              ).toBe(false);
            }
          }
        }
      });

      it('snaps sequence message arrow endpoints to outer edges of active activation bars', () => {
        const res = compileDSL(preset.code);
        const scene = res.sceneGraph!;
        const lifelineById = new Map(
          (scene.lifelines ?? []).map((l) => [l.participantId, l]),
        );

        for (const conn of scene.connectors) {
          if (conn.points.length < 2) continue;
          const p0 = conn.points[0];
          const p1 = conn.points[conn.points.length - 1];
          const goingRight = p1.x >= p0.x;

          const checkEndpoint = (participantId: string, pt: ScenePoint, side: 'left' | 'right') => {
            const life = lifelineById.get(participantId);
            if (!life) return;
            const active = life.activations.filter((b) => pt.y >= b.startY && pt.y <= b.endY);
            if (active.length === 0) return;
            const deepest = active.reduce((a, b) => (b.depth >= a.depth ? b : a));
            const offsetX = (deepest.depth - 1) * 6;
            const expectedX = side === 'right' ? life.x + 5 + offsetX : life.x - 5 + offsetX;
            expect(pt.x).toBe(expectedX);
          };

          if (conn.metadata?.selfMessage) {
            checkEndpoint(conn.fromId, p0, 'right');
            checkEndpoint(conn.toId, p1, 'right');
          } else {
            checkEndpoint(conn.fromId, p0, goingRight ? 'right' : 'left');
            checkEndpoint(conn.toId, p1, goingRight ? 'left' : 'right');
          }
        }
      });
    });
  }
});
