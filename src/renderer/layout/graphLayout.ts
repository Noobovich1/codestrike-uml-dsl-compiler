import type {
  DiagramDirection,
  DiagramIR,
  IRClassMember,
  IREdge,
  IRErAttribute,
  IRGroup,
  IRNode,
} from '../../compiler/core/ast';
import { map, pipe, reduce } from '../../compiler/fp/combinators';
import type {
  SceneConnector,
  SceneContainer,
  SceneGraph,
  ScenePoint,
  SceneShape,
} from '../sceneTypes';

interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface MeasuredNode {
  readonly node: IRNode;
  readonly width: number;
  readonly height: number;
}

type BoxSide = 'top' | 'bottom' | 'left' | 'right';

const CANVAS_PADDING = 48;
const RANK_GAP = 96;
const NODE_GAP = 72;
const GROUP_BOUNDARY_GAP = 36;
const CHAR_WIDTH = 7.6;
const GROUP_PAD = { top: 36, right: 20, bottom: 20, left: 20 } as const;
const DETOUR_MARGIN = 28;
const DETOUR_LANE_STEP = 26;

const maxLineLen = (lines: readonly string[]): number =>
  reduce<string, number>((acc, s) => Math.max(acc, s.length), 0)(lines);

function boxesOverlap(a: Box, b: Box, margin = 0): boolean {
  return (
    a.x < b.x + b.width + margin &&
    a.x + a.width + margin > b.x &&
    a.y < b.y + b.height + margin &&
    a.y + a.height + margin > b.y
  );
}

function segmentIntersectsBox(
  p1: ScenePoint,
  p2: ScenePoint,
  box: Box,
  pad = 4,
): boolean {
  const rx1 = box.x - pad;
  const ry1 = box.y - pad;
  const rx2 = box.x + box.width + pad;
  const ry2 = box.y + box.height + pad;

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

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  let t0 = 0;
  let t1 = 1;
  const p = [-dx, dx, -dy, dy];
  const q = [p1.x - rx1, rx2 - p1.x, p1.y - ry1, ry2 - p1.y];
  for (let i = 0; i < 4; i += 1) {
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

function pathIntersectsObstacles(
  points: readonly ScenePoint[],
  obstacles: readonly Box[],
  pad = 4,
): readonly Box[] {
  const hits: Box[] = [];
  for (const obs of obstacles) {
    for (let i = 0; i < points.length - 1; i += 1) {
      if (segmentIntersectsBox(points[i], points[i + 1], obs, pad)) {
        hits.push(obs);
        break;
      }
    }
  }
  return hits;
}

const formatVisibility = (vis: IRClassMember['visibility']): string => {
  switch (vis) {
    case 'public':
      return '+';
    case 'private':
      return '-';
    case 'protected':
      return '#';
    case 'package':
      return '~';
  }
};

const formatClassMember = (m: IRClassMember): string => {
  const sym = formatVisibility(m.visibility);
  if (m.kind === 'method') {
    const params = (m.params ?? [])
      .map((p) => `${p.name}: ${p.typeRef}`)
      .join(', ');
    const ret = m.returnType ?? 'void';
    return `${sym} ${m.name}(${params}): ${ret}`;
  }
  return `${sym} ${m.name}: ${m.typeRef ?? 'any'}`;
};

const formatErAttribute = (attr: IRErAttribute): string => {
  const badge = attr.constraints.includes('primary')
    ? 'PK'
    : attr.fkTarget || attr.constraints.some((c) => c.startsWith('ref'))
      ? 'FK'
      : attr.constraints.includes('unique')
        ? 'UK'
        : '';
  return `${badge ? `[${badge}] ` : ''}${attr.name}: ${attr.typeRef}`;
};

function measureNode(node: IRNode, direction: DiagramDirection): MeasuredNode {
  const isHorizontal = direction === 'LR' || direction === 'RL';

  if (node.kind === 'initial') {
    return { node, width: 24, height: 24 };
  }
  if (node.kind === 'final') {
    return { node, width: 28, height: 28 };
  }
  if (node.kind === 'choice') {
    return { node, width: 38, height: 38 };
  }
  if (node.kind === 'history') {
    return { node, width: 34, height: 34 };
  }
  if (node.kind === 'fork' || node.kind === 'join') {
    return isHorizontal
      ? { node, width: 10, height: 84 }
      : { node, width: 84, height: 10 };
  }
  if (node.kind === 'note') {
    const lines = node.label.split('\n');
    const w = Math.max(140, Math.ceil(maxLineLen(lines) * CHAR_WIDTH) + 32);
    const h = Math.max(46, lines.length * 18 + 22);
    return { node, width: w, height: h };
  }

  // Class / Interface / Enum compartment measurement
  if (
    node.kind === 'class' ||
    node.kind === 'abstract' ||
    node.kind === 'interface' ||
    node.kind === 'enum' ||
    node.members !== undefined ||
    node.enumValues !== undefined
  ) {
    const titleLine = node.generic
      ? `${node.label}<${node.generic}>`
      : node.label;
    const stereoLine = node.stereotype
      ? `<<${node.stereotype}>>`
      : node.kind === 'interface'
        ? '<<interface>>'
        : node.kind === 'abstract'
          ? '<<abstract>>'
          : node.kind === 'enum'
            ? '<<enumeration>>'
            : '';

    const memberLines = (node.members ?? []).map(formatClassMember);
    const enumLines = node.enumValues ?? [];
    const allLines = [
      titleLine,
      ...(stereoLine ? [stereoLine] : []),
      ...memberLines,
      ...enumLines,
    ];
    const width = Math.max(168, Math.ceil(maxLineLen(allLines) * CHAR_WIDTH) + 32);

    const headerHeight = stereoLine ? 48 : 34;
    const fields = (node.members ?? []).filter((m) => m.kind === 'field');
    const methods = (node.members ?? []).filter((m) => m.kind === 'method');
    const fieldHeight = fields.length > 0 ? fields.length * 18 + 12 : 0;
    const methodHeight = methods.length > 0 ? methods.length * 18 + 12 : 0;
    const enumHeight = enumLines.length > 0 ? enumLines.length * 18 + 12 : 0;
    const height = Math.max(54, headerHeight + fieldHeight + methodHeight + enumHeight);

    return { node, width, height };
  }

  // ER Entity table measurement
  if (node.kind === 'entity' || node.attributes !== undefined) {
    const attrLines = (node.attributes ?? []).map(formatErAttribute);
    const allLines = [node.label, ...attrLines];
    const width = Math.max(180, Math.ceil(maxLineLen(allLines) * CHAR_WIDTH) + 44);
    const headerHeight = 34;
    const rowsHeight = attrLines.length > 0 ? attrLines.length * 22 + 12 : 24;
    return { node, width, height: headerHeight + rowsHeight };
  }

  // Flowchart & State node measurement
  const labelLines = node.label.split('\n');
  const labelWidth = Math.ceil(maxLineLen(labelLines) * CHAR_WIDTH);
  const labelHeight = labelLines.length * 18;

  if (node.kind === 'circle') {
    const size = Math.max(54, labelWidth + 24);
    return { node, width: size, height: size };
  }

  if (node.kind === 'decide') {
    return {
      node,
      width: Math.max(128, labelWidth + 60),
      height: Math.max(68, labelHeight + 44),
    };
  }

  if (node.kind === 'database') {
    return {
      node,
      width: Math.max(124, labelWidth + 38),
      height: Math.max(66, labelHeight + 34),
    };
  }

  if (node.kind === 'input' || node.kind === 'subroutine') {
    return {
      node,
      width: Math.max(134, labelWidth + 48),
      height: Math.max(46, labelHeight + 24),
    };
  }

  // State with entry/exit/do actions
  const actionLines = (node.actions ?? []).map((a) => `${a.trigger} / ${a.text}`);
  if (actionLines.length > 0) {
    const maxW = Math.max(labelWidth, Math.ceil(maxLineLen(actionLines) * CHAR_WIDTH));
    return {
      node,
      width: Math.max(148, maxW + 34),
      height: 34 + actionLines.length * 18 + 14,
    };
  }

  return {
    node,
    width: Math.max(118, labelWidth + 34),
    height: Math.max(44, labelHeight + 22),
  };
}

interface GroupBoundaryMaps {
  readonly membersByGroup: ReadonlyMap<string, ReadonlySet<string>>;
  readonly entriesByGroup: ReadonlyMap<string, readonly string[]>;
  readonly exitsByGroup: ReadonlyMap<string, readonly string[]>;
}

/**
 * Collect all leaf member nodes, entry nodes (no internal incoming edges), and
 * exit nodes (no internal outgoing edges) for every group so edges targeting or
 * leaving a group keep all group members cohesively ranked.
 */
function buildGroupBoundaryMaps(
  groups: readonly IRGroup[],
  nodeIds: ReadonlySet<string>,
  edges: readonly IREdge[],
): GroupBoundaryMaps {
  const groupById = new Map(groups.map((g) => [g.id, g]));
  const membersByGroup = new Map<string, Set<string>>();

  const collectLeaves = (groupId: string, seen: Set<string>): Set<string> => {
    const cached = membersByGroup.get(groupId);
    if (cached) return cached;
    const leaves = new Set<string>();
    if (seen.has(groupId)) return leaves;
    seen.add(groupId);

    const group = groupById.get(groupId);
    if (!group) return leaves;
    for (const childId of group.childIds) {
      if (nodeIds.has(childId)) {
        leaves.add(childId);
      } else if (groupById.has(childId)) {
        for (const nested of collectLeaves(childId, seen)) {
          leaves.add(nested);
        }
      }
    }
    membersByGroup.set(groupId, leaves);
    return leaves;
  };

  for (const g of groups) {
    collectLeaves(g.id, new Set());
  }

  const entriesByGroup = new Map<string, readonly string[]>();
  const exitsByGroup = new Map<string, readonly string[]>();

  for (const g of groups) {
    const members = membersByGroup.get(g.id) ?? new Set<string>();
    const memberList = [...members];
    if (memberList.length === 0) {
      entriesByGroup.set(g.id, []);
      exitsByGroup.set(g.id, []);
      continue;
    }

    const hasInternalIn = new Set<string>();
    const hasInternalOut = new Set<string>();
    for (const e of edges) {
      if (members.has(e.from) && members.has(e.to) && e.from !== e.to) {
        hasInternalOut.add(e.from);
        hasInternalIn.add(e.to);
      }
    }

    const entries = memberList.filter((id) => !hasInternalIn.has(id));
    const exits = memberList.filter((id) => !hasInternalOut.has(id));

    entriesByGroup.set(g.id, entries.length > 0 ? entries : memberList);
    exitsByGroup.set(g.id, exits.length > 0 ? exits : memberList);
  }

  return { membersByGroup, entriesByGroup, exitsByGroup };
}

/**
 * Cycle-safe longest-path topological rank assignment.
 * Detects back-edges via 3-color DFS so cycles always terminate.
 */
function assignTopologicalRanks(
  nodes: readonly IRNode[],
  edges: readonly IREdge[],
  groups: readonly IRGroup[],
): ReadonlyMap<string, number> {
  const nodeIds = new Set(nodes.map((n) => n.id));
  const { entriesByGroup, exitsByGroup } = buildGroupBoundaryMaps(groups, nodeIds, edges);

  const resolveFromEndpoints = (id: string): readonly string[] => {
    if (nodeIds.has(id)) return [id];
    return exitsByGroup.get(id) ?? [];
  };

  const resolveToEndpoints = (id: string): readonly string[] => {
    if (nodeIds.has(id)) return [id];
    return entriesByGroup.get(id) ?? [];
  };

  const adj = new Map<string, string[]>();
  for (const n of nodes) {
    adj.set(n.id, []);
  }

  for (const e of edges) {
    const fromIds = resolveFromEndpoints(e.from);
    const toIds = resolveToEndpoints(e.to);
    for (const u of fromIds) {
      for (const v of toIds) {
        if (u !== v) {
          adj.get(u)?.push(v);
        }
      }
    }
  }

  // 3-color DFS to break cycles (0 = unvisited, 1 = visiting, 2 = done)
  const color = new Map<string, 0 | 1 | 2>(nodes.map((n) => [n.id, 0]));
  const dagAdj = new Map<string, string[]>(nodes.map((n) => [n.id, []]));

  const dfsCycleBreak = (u: string): void => {
    color.set(u, 1);
    for (const v of adj.get(u) ?? []) {
      const c = color.get(v) ?? 0;
      if (c === 1) {
        // Back-edge ignored in DAG ranking
        continue;
      }
      dagAdj.get(u)?.push(v);
      if (c === 0) {
        dfsCycleBreak(v);
      }
    }
    color.set(u, 2);
  };

  // Prefer initial / start nodes as DFS roots for natural top-to-bottom ordering
  const orderedNodes = [...nodes].sort((a, b) => {
    const score = (n: IRNode): number =>
      n.kind === 'initial' || n.kind === 'start' || n.metadata?.isInitial ? 0 : 1;
    return score(a) - score(b);
  });

  for (const n of orderedNodes) {
    if (color.get(n.id) === 0) {
      dfsCycleBreak(n.id);
    }
  }

  // Memoized longest-path rank over DAG
  const inDegree = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  for (const [, targets] of dagAdj.entries()) {
    for (const v of targets) {
      inDegree.set(v, (inDegree.get(v) ?? 0) + 1);
    }
  }

  const rank = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  const queue: string[] = orderedNodes
    .filter((n) => (inDegree.get(n.id) ?? 0) === 0)
    .map((n) => n.id);

  let head = 0;
  while (head < queue.length) {
    const u = queue[head++]!;
    const uRank = rank.get(u) ?? 0;
    for (const v of dagAdj.get(u) ?? []) {
      const candidate = uRank + 1;
      if (candidate > (rank.get(v) ?? 0)) {
        rank.set(v, candidate);
      }
      const nextIn = (inDegree.get(v) ?? 1) - 1;
      inDegree.set(v, nextIn);
      if (nextIn === 0) {
        queue.push(v);
      }
    }
  }

  return rank;
}

function buildGroupBoxes(
  groups: readonly IRGroup[],
  shapeBoxes: ReadonlyMap<string, Box>,
): ReadonlyMap<string, Box> {
  const groupById = new Map(groups.map((g) => [g.id, g]));
  const result = new Map<string, Box>();

  const computeGroupBox = (groupId: string, stack: Set<string>): Box => {
    const cached = result.get(groupId);
    if (cached) return cached;

    if (stack.has(groupId)) {
      return { x: CANVAS_PADDING, y: CANVAS_PADDING, width: 140, height: 80 };
    }
    stack.add(groupId);

    const group = groupById.get(groupId)!;
    const childBoxes: Box[] = [];
    for (const childId of group.childIds) {
      const shapeBox = shapeBoxes.get(childId);
      if (shapeBox) {
        childBoxes.push(shapeBox);
      } else if (groupById.has(childId)) {
        childBoxes.push(computeGroupBox(childId, stack));
      }
    }

    if (childBoxes.length === 0) {
      const fallback: Box = {
        x: CANVAS_PADDING,
        y: CANVAS_PADDING,
        width: Math.max(148, Math.ceil(group.label.length * CHAR_WIDTH) + 40),
        height: 84,
      };
      result.set(groupId, fallback);
      return fallback;
    }

    const minX = Math.min(...childBoxes.map((b) => b.x));
    const minY = Math.min(...childBoxes.map((b) => b.y));
    const maxX = Math.max(...childBoxes.map((b) => b.x + b.width));
    const maxY = Math.max(...childBoxes.map((b) => b.y + b.height));

    const labelMinWidth = Math.ceil(group.label.length * CHAR_WIDTH) + 44;
    const rawWidth = maxX - minX + GROUP_PAD.left + GROUP_PAD.right;
    const width = Math.max(rawWidth, labelMinWidth);
    const height = maxY - minY + GROUP_PAD.top + GROUP_PAD.bottom;

    const box: Box = {
      x: minX - GROUP_PAD.left,
      y: minY - GROUP_PAD.top,
      width,
      height,
    };
    result.set(groupId, box);
    return box;
  };

  for (const g of groups) {
    computeGroupBox(g.id, new Set());
  }

  return result;
}

function placeNoteCollisionFree(
  width: number,
  height: number,
  targetBox: Box | undefined,
  preferredPos: string | undefined,
  obstacles: readonly Box[],
): Box {
  const margin = 14;
  const gap = 32;

  if (!targetBox) {
    const candidate: Box = { x: CANVAS_PADDING, y: CANVAS_PADDING, width, height };
    if (!obstacles.some((o) => boxesOverlap(candidate, o, margin))) {
      return candidate;
    }
    const maxRight = Math.max(...obstacles.map((o) => o.x + o.width));
    return { x: maxRight + gap, y: CANVAS_PADDING, width, height };
  }

  const centerY = targetBox.y + (targetBox.height - height) / 2;
  const centerX = targetBox.x + (targetBox.width - width) / 2;
  const preferLeft = preferredPos === 'left of';

  const rightCandidate: Box = { x: targetBox.x + targetBox.width + gap, y: centerY, width, height };
  const leftCandidate: Box = { x: targetBox.x - width - gap, y: centerY, width, height };
  const primary = preferLeft ? leftCandidate : rightCandidate;
  const secondary = preferLeft ? rightCandidate : leftCandidate;

  const isClear = (cand: Box): boolean =>
    !obstacles.some((o) => boxesOverlap(cand, o, margin));

  if (isClear(primary)) return primary;
  if (isClear(secondary)) return secondary;

  // Shift outward on preferred side past any colliding obstacles
  let shiftedPrimary = primary;
  for (let iter = 0; iter < 8; iter += 1) {
    const blocker = obstacles.find((o) => boxesOverlap(shiftedPrimary, o, margin));
    if (!blocker) return shiftedPrimary;
    shiftedPrimary = {
      ...shiftedPrimary,
      x: preferLeft ? blocker.x - width - margin - 8 : blocker.x + blocker.width + margin + 8,
    };
  }
  if (isClear(shiftedPrimary)) return shiftedPrimary;

  // Fallback: try above/below target
  const above: Box = { x: centerX, y: targetBox.y - height - gap, width, height };
  if (isClear(above)) return above;
  const below: Box = { x: centerX, y: targetBox.y + targetBox.height + gap, width, height };
  if (isClear(below)) return below;

  const maxRight = Math.max(...obstacles.map((o) => o.x + o.width));
  return { x: maxRight + gap, y: centerY, width, height };
}

function formatEdgeLabel(edge: IREdge): string | undefined {
  if (edge.kind === 'branch') {
    return edge.label ?? edge.branch;
  }
  const parts = [
    edge.label ?? '',
    edge.guard ? `[${edge.guard}]` : '',
    edge.action ? `/ ${edge.action}` : '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(' ') : undefined;
}

function resolveConnectorDecorations(edge: IREdge): {
  readonly dashed?: boolean;
  readonly startMarker?: string;
  readonly endMarker?: string;
} {
  if (edge.kind === 'extends') {
    return { dashed: false, endMarker: 'hollow-triangle' };
  }
  if (edge.kind === 'implements') {
    return { dashed: true, endMarker: 'hollow-triangle' };
  }
  if (edge.kind === 'contains') {
    return { dashed: false, startMarker: 'solid-diamond' };
  }
  if (edge.kind === 'aggregates') {
    return { dashed: false, startMarker: 'hollow-diamond' };
  }
  if (edge.kind === 'associates') {
    return { dashed: false, endMarker: 'open-arrow' };
  }
  if (edge.kind === 'depends') {
    return { dashed: true, endMarker: 'open-arrow' };
  }
  if (edge.kind === '1-1') {
    return { dashed: false, startMarker: 'er-one-start', endMarker: 'er-one' };
  }
  if (edge.kind === '1-N') {
    return { dashed: false, startMarker: 'er-one-start', endMarker: 'er-many' };
  }
  if (edge.kind === '1-0..N') {
    return { dashed: false, startMarker: 'er-one-start', endMarker: 'er-zero-many' };
  }
  if (edge.kind === 'N-M') {
    return { dashed: false, startMarker: 'er-many-start', endMarker: 'er-many' };
  }
  if (edge.kind === 'note-link') {
    return { dashed: true };
  }
  return {
    ...(edge.dashed ? { dashed: true } : {}),
    endMarker: 'solid-arrow',
  };
}

interface EdgePortPlan {
  readonly edge: IREdge;
  readonly fromSide: BoxSide;
  readonly toSide: BoxSide;
  readonly isBackEdge: boolean;
  readonly start: ScenePoint;
  readonly end: ScenePoint;
  readonly fanOutIndex: number;
  readonly fanOutCount: number;
}

function getBoxSidePoint(box: Box, side: BoxSide, offset: number): ScenePoint {
  switch (side) {
    case 'top':
      return { x: box.x + box.width / 2 + offset, y: box.y };
    case 'bottom':
      return { x: box.x + box.width / 2 + offset, y: box.y + box.height };
    case 'left':
      return { x: box.x, y: box.y + box.height / 2 + offset };
    case 'right':
      return { x: box.x + box.width, y: box.y + box.height / 2 + offset };
  }
}

function getSideLength(box: Box, side: BoxSide): number {
  return side === 'top' || side === 'bottom' ? box.width : box.height;
}

function planConnectorPorts(
  edges: readonly IREdge[],
  unifiedBoxes: ReadonlyMap<string, Box>,
  nodeKinds: ReadonlyMap<string, string>,
  direction: DiagramDirection,
): ReadonlyMap<string, EdgePortPlan> {
  const isHorizontal = direction === 'LR' || direction === 'RL';
  const isReversed = direction === 'BT' || direction === 'RL';

  interface DraftEdge {
    readonly edge: IREdge;
    readonly fromSide: BoxSide;
    readonly toSide: BoxSide;
    readonly isBackEdge: boolean;
  }

  const drafts: DraftEdge[] = [];
  for (const edge of edges) {
    if (edge.kind === 'note-link' || edge.from === edge.to) continue;
    const fromBox = unifiedBoxes.get(edge.from);
    const toBox = unifiedBoxes.get(edge.to);
    if (!fromBox || !toBox) continue;

    const fromCx = fromBox.x + fromBox.width / 2;
    const fromCy = fromBox.y + fromBox.height / 2;
    const toCx = toBox.x + toBox.width / 2;
    const toCy = toBox.y + toBox.height / 2;

    const fromKind = nodeKinds.get(edge.from);
    const isDiamondFrom = fromKind === 'decide' || fromKind === 'choice';

    if (!isHorizontal) {
      const forward = isReversed ? toCy <= fromCy : toCy >= fromCy;
      if (forward) {
        let fromSide: BoxSide = isReversed ? 'top' : 'bottom';
        if (isDiamondFrom) {
          if (toCx < fromCx - fromBox.width * 0.25) {
            fromSide = 'left';
          } else if (toCx > fromCx + fromBox.width * 0.25) {
            fromSide = 'right';
          }
        }
        drafts.push({
          edge,
          fromSide,
          toSide: isReversed ? 'bottom' : 'top',
          isBackEdge: false,
        });
      } else {
        // Back-edge from a diamond exits cleanly from its right vertex;
        // other nodes exit from bottom to clear same-rank siblings.
        drafts.push({
          edge,
          fromSide: isDiamondFrom ? 'right' : 'bottom',
          toSide: 'right',
          isBackEdge: true,
        });
      }
    } else {
      const forward = isReversed ? toCx <= fromCx : toCx >= fromCx;
      if (forward) {
        let fromSide: BoxSide = isReversed ? 'left' : 'right';
        if (isDiamondFrom) {
          if (toCy < fromCy - fromBox.height * 0.25) {
            fromSide = 'top';
          } else if (toCy > fromCy + fromBox.height * 0.25) {
            fromSide = 'bottom';
          }
        }
        drafts.push({
          edge,
          fromSide,
          toSide: isReversed ? 'right' : 'left',
          isBackEdge: false,
        });
      } else {
        drafts.push({
          edge,
          fromSide: 'bottom',
          toSide: 'bottom',
          isBackEdge: true,
        });
      }
    }
  }

  // Ensure diamond nodes (decide / choice) never place 2+ outgoing edges on the same
  // vertex: reassign extra edges (preferring longer-span or back-edges) to unused
  // left/right (or top/bottom) diamond vertices.
  const diamondGroups = new Map<string, number[]>();
  drafts.forEach((d, idx) => {
    const kind = nodeKinds.get(d.edge.from);
    if (kind === 'decide' || kind === 'choice') {
      const key = `${d.edge.from}::${d.fromSide}`;
      const list = diamondGroups.get(key) ?? [];
      list.push(idx);
      diamondGroups.set(key, list);
    }
  });

  for (const [, indices] of diamondGroups.entries()) {
    if (indices.length <= 1) continue;
    // Keep the shortest-span forward edge on the primary vertex; move extras to side vertices
    const byPriority = [...indices].sort((ia, ib) => {
      const a = drafts[ia];
      const b = drafts[ib];
      if (a.isBackEdge !== b.isBackEdge) return a.isBackEdge ? 1 : -1;
      const fa = unifiedBoxes.get(a.edge.from)!;
      const ta = unifiedBoxes.get(a.edge.to)!;
      const fb = unifiedBoxes.get(b.edge.from)!;
      const tb = unifiedBoxes.get(b.edge.to)!;
      const distA = Math.hypot(
        ta.x + ta.width / 2 - (fa.x + fa.width / 2),
        ta.y + ta.height / 2 - (fa.y + fa.height / 2),
      );
      const distB = Math.hypot(
        tb.x + tb.width / 2 - (fb.x + fb.width / 2),
        tb.y + tb.height / 2 - (fb.y + fb.height / 2),
      );
      return distA - distB;
    });

    const nodeId = drafts[byPriority[0]].edge.from;
    const usedSides = new Set(
      drafts.filter((d) => d.edge.from === nodeId).map((d) => d.fromSide),
    );
    const preferredSides: readonly BoxSide[] = isHorizontal
      ? ['top', 'bottom', 'left']
      : ['left', 'right', 'top'];
    const extras = byPriority.slice(1);
    extras.forEach((draftIdx, extraIdx) => {
      const freeSide = preferredSides.find((s) => !usedSides.has(s));
      const side = freeSide ?? preferredSides[extraIdx % preferredSides.length];
      usedSides.add(side);
      drafts[draftIdx] = { ...drafts[draftIdx], fromSide: side };
    });
  }

  // Same rule for multiple incoming edges on point-vertex shapes (diamonds, final/initial/history circles):
  // keep the shortest-span incoming edge on the primary vertex and route extras to side vertices.
  const incomingVertexGroups = new Map<string, number[]>();
  drafts.forEach((d, idx) => {
    const kind = nodeKinds.get(d.edge.to);
    if (
      kind === 'decide' ||
      kind === 'choice' ||
      kind === 'initial' ||
      kind === 'final' ||
      kind === 'history'
    ) {
      const key = `${d.edge.to}::${d.toSide}`;
      const list = incomingVertexGroups.get(key) ?? [];
      list.push(idx);
      incomingVertexGroups.set(key, list);
    }
  });

  for (const [, indices] of incomingVertexGroups.entries()) {
    if (indices.length <= 1) continue;
    const bySpan = [...indices].sort((ia, ib) => {
      const a = drafts[ia];
      const b = drafts[ib];
      const fa = unifiedBoxes.get(a.edge.from)!;
      const ta = unifiedBoxes.get(a.edge.to)!;
      const fb = unifiedBoxes.get(b.edge.from)!;
      const tb = unifiedBoxes.get(b.edge.to)!;
      const distA = Math.hypot(
        ta.x + ta.width / 2 - (fa.x + fa.width / 2),
        ta.y + ta.height / 2 - (fa.y + fa.height / 2),
      );
      const distB = Math.hypot(
        tb.x + tb.width / 2 - (fb.x + fb.width / 2),
        tb.y + tb.height / 2 - (fb.y + fb.height / 2),
      );
      return distA - distB;
    });

    const nodeId = drafts[bySpan[0]].edge.to;
    const usedSides = new Set(
      drafts.filter((d) => d.edge.to === nodeId).map((d) => d.toSide),
    );
    const preferredSides: readonly BoxSide[] = isHorizontal
      ? ['top', 'bottom', 'right']
      : ['left', 'right', 'bottom'];
    const extras = bySpan.slice(1);
    extras.forEach((draftIdx, extraIdx) => {
      const freeSide = preferredSides.find((s) => !usedSides.has(s));
      const side = freeSide ?? preferredSides[extraIdx % preferredSides.length];
      usedSides.add(side);
      drafts[draftIdx] = { ...drafts[draftIdx], toSide: side };
    });
  }

  // Group port attachments by (nodeId, side) to distribute ports evenly
  interface PortSlot {
    readonly edgeId: string;
    readonly endKind: 'from' | 'to';
    readonly sortKey: number;
  }
  const sideSlots = new Map<string, PortSlot[]>();
  const addSlot = (nodeId: string, side: BoxSide, slot: PortSlot): void => {
    const key = `${nodeId}::${side}`;
    const list = sideSlots.get(key) ?? [];
    list.push(slot);
    sideSlots.set(key, list);
  };

  for (const d of drafts) {
    const fromBox = unifiedBoxes.get(d.edge.from)!;
    const toBox = unifiedBoxes.get(d.edge.to)!;
    const fromKey =
      d.fromSide === 'top' || d.fromSide === 'bottom'
        ? toBox.x + toBox.width / 2
        : toBox.y + toBox.height / 2;
    const toKey =
      d.toSide === 'top' || d.toSide === 'bottom'
        ? fromBox.x + fromBox.width / 2
        : fromBox.y + fromBox.height / 2;

    addSlot(d.edge.from, d.fromSide, { edgeId: d.edge.id, endKind: 'from', sortKey: fromKey });
    addSlot(d.edge.to, d.toSide, { edgeId: d.edge.id, endKind: 'to', sortKey: toKey });
  }

  const slotOffset = new Map<string, { readonly offset: number; readonly index: number; readonly count: number }>();
  for (const [key, slots] of sideSlots.entries()) {
    const [nodeId, side] = key.split('::') as [string, BoxSide];
    const box = unifiedBoxes.get(nodeId)!;
    const kind = nodeKinds.get(nodeId);
    const isPointVertexShape =
      kind === 'decide' ||
      kind === 'choice' ||
      kind === 'initial' ||
      kind === 'final' ||
      kind === 'history';
    const sideLen = getSideLength(box, side);
    const sorted = [...slots].sort((a, b) => a.sortKey - b.sortKey);
    const count = sorted.length;
    // Point-vertex shapes (diamonds, small circles) only touch their bounding box at side midpoints
    const maxSpan = isPointVertexShape ? 0 : Math.max(0, sideLen * 0.74);
    const span = count > 1 ? Math.min(maxSpan, (count - 1) * 42) : 0;

    sorted.forEach((slot, idx) => {
      const offset = count > 1 ? -span / 2 + (idx * span) / (count - 1) : 0;
      slotOffset.set(`${slot.edgeId}::${slot.endKind}`, { offset, index: idx, count });
    });
  }

  const plans = new Map<string, EdgePortPlan>();
  for (const d of drafts) {
    const fromBox = unifiedBoxes.get(d.edge.from)!;
    const toBox = unifiedBoxes.get(d.edge.to)!;
    const fromSlot = slotOffset.get(`${d.edge.id}::from`) ?? { offset: 0, index: 0, count: 1 };
    const toSlot = slotOffset.get(`${d.edge.id}::to`) ?? { offset: 0, index: 0, count: 1 };

    plans.set(d.edge.id, {
      edge: d.edge,
      fromSide: d.fromSide,
      toSide: d.toSide,
      isBackEdge: d.isBackEdge,
      start: getBoxSidePoint(fromBox, d.fromSide, fromSlot.offset),
      end: getBoxSidePoint(toBox, d.toSide, toSlot.offset),
      fanOutIndex: fromSlot.index,
      fanOutCount: fromSlot.count,
    });
  }

  return plans;
}

interface DetourLanes {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

function estimateLabelBox(label: string, pos: ScenePoint): Box {
  const width = Math.max(24, label.length * 7 + 12);
  const height = 18;
  return {
    x: pos.x - width / 2,
    y: pos.y - 10,
    width,
    height,
  };
}

function findLongestSegment(points: readonly ScenePoint[]): readonly [ScenePoint, ScenePoint] {
  let bestA = points[0];
  let bestB = points[1];
  let bestLen = -1;
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len > bestLen) {
      bestLen = len;
      bestA = a;
      bestB = b;
    }
  }
  return [bestA, bestB];
}

function routeConnectorWithObstacles(
  edge: IREdge,
  fromBox: Box,
  toBox: Box,
  portPlan: EdgePortPlan | undefined,
  direction: DiagramDirection,
  allShapeBoxes: ReadonlyMap<string, Box>,
  allGroupBoxes: ReadonlyMap<string, Box>,
  groupMembers: ReadonlyMap<string, ReadonlySet<string>>,
  lanes: DetourLanes,
): SceneConnector {
  const decorations = resolveConnectorDecorations(edge);
  const label = formatEdgeLabel(edge);

  if (edge.from === edge.to) {
    const start: ScenePoint = {
      x: fromBox.x + fromBox.width,
      y: fromBox.y + fromBox.height * 0.35,
    };
    const p2: ScenePoint = { x: start.x + 36, y: start.y };
    const p3: ScenePoint = { x: start.x + 36, y: fromBox.y + fromBox.height * 0.75 };
    const end: ScenePoint = {
      x: fromBox.x + fromBox.width,
      y: fromBox.y + fromBox.height * 0.75,
    };
    return {
      id: edge.id,
      fromId: edge.from,
      toId: edge.to,
      kind: edge.kind,
      points: [start, p2, p3, end],
      ...(label ? { label, labelPosition: { x: p2.x + 8, y: (p2.y + p3.y) / 2 } } : {}),
      ...(edge.fromMultiplicity ? { fromLabel: edge.fromMultiplicity } : {}),
      ...(edge.toMultiplicity ? { toLabel: edge.toMultiplicity } : {}),
      ...decorations,
      sourceLine: edge.sourceLine,
      sourceColumn: edge.sourceColumn,
    };
  }

  if (edge.kind === 'note-link') {
    const fromCx = fromBox.x + fromBox.width / 2;
    const fromCy = fromBox.y + fromBox.height / 2;
    const toCx = toBox.x + toBox.width / 2;
    const toCy = toBox.y + toBox.height / 2;
    const start: ScenePoint =
      fromCx <= toCx
        ? { x: fromBox.x + fromBox.width, y: fromCy }
        : { x: fromBox.x, y: fromCy };
    const end: ScenePoint =
      fromCx <= toCx
        ? { x: toBox.x, y: toCy }
        : { x: toBox.x + toBox.width, y: toCy };
    return {
      id: edge.id,
      fromId: edge.from,
      toId: edge.to,
      kind: edge.kind,
      points: [start, end],
      ...decorations,
      sourceLine: edge.sourceLine,
      sourceColumn: edge.sourceColumn,
    };
  }

  const isHorizontal = direction === 'LR' || direction === 'RL';
  const start = portPlan?.start ?? {
    x: fromBox.x + fromBox.width / 2,
    y: fromBox.y + fromBox.height,
  };
  const end = portPlan?.end ?? {
    x: toBox.x + toBox.width / 2,
    y: toBox.y,
  };
  const isBackEdge = portPlan?.isBackEdge ?? false;

  // Exclude endpoints (and group members if an endpoint is a group) from obstacles
  const excludedIds = new Set<string>([edge.from, edge.to]);
  for (const id of groupMembers.get(edge.from) ?? []) excludedIds.add(id);
  for (const id of groupMembers.get(edge.to) ?? []) excludedIds.add(id);

  const obstacles: Box[] = [];
  for (const [id, box] of allShapeBoxes.entries()) {
    if (!excludedIds.has(id)) {
      obstacles.push(box);
    }
  }
  const nonEnclosingGroupObstacles: Box[] = [];
  for (const [gid, gbox] of allGroupBoxes.entries()) {
    if (gid === edge.from || gid === edge.to) continue;
    const members = groupMembers.get(gid);
    if (members && (members.has(edge.from) || members.has(edge.to))) continue;
    nonEnclosingGroupObstacles.push(gbox);
  }

  let points: ScenePoint[];

  if (!isHorizontal) {
    if (isBackEdge) {
      const spanMinY = Math.min(start.y, end.y) - 12;
      const spanMaxY = Math.max(start.y, end.y) + 12;
      const inSpan = [...obstacles, fromBox, toBox].filter(
        (b) => b.y + b.height >= spanMinY && b.y <= spanMaxY,
      );
      const maxRight =
        inSpan.length > 0 ? Math.max(...inSpan.map((b) => b.x + b.width)) : Math.max(start.x, end.x);
      const detourX = maxRight + DETOUR_MARGIN + lanes.right * DETOUR_LANE_STEP;
      lanes.right += 1;
      const sameRankObstacles = obstacles.filter(
        (b) => b.y <= fromBox.y + fromBox.height && b.y + b.height >= fromBox.y,
      );
      const hasRightBlocker = sameRankObstacles.some((b) => b.x >= fromBox.x + fromBox.width - 2);
      if (portPlan?.fromSide === 'right' && !hasRightBlocker) {
        points = [start, { x: detourX, y: start.y }, { x: detourX, y: end.y }, end];
      } else {
        const exitY =
          Math.max(
            fromBox.y + fromBox.height,
            ...sameRankObstacles.map((b) => b.y + b.height),
          ) + 34;
        points = [
          start,
          { x: start.x, y: exitY },
          { x: detourX, y: exitY },
          { x: detourX, y: end.y },
          end,
        ];
      }
    } else {
      const stagger =
        portPlan && portPlan.fanOutCount > 1
          ? (portPlan.fanOutIndex - (portPlan.fanOutCount - 1) / 2) * 14
          : 0;
      const rawMidY = (start.y + end.y) / 2;
      const minAllowedY = Math.min(start.y, end.y) + 18;
      const maxAllowedY = Math.max(start.y, end.y) - 18;
      const midY =
        maxAllowedY > minAllowedY
          ? Math.max(minAllowedY, Math.min(maxAllowedY, rawMidY + stagger))
          : rawMidY;

      const exitsSide = portPlan?.fromSide === 'left' || portPlan?.fromSide === 'right';
      const direct: ScenePoint[] = exitsSide
        ? [start, { x: end.x, y: start.y }, end]
        : Math.abs(start.x - end.x) < 1.5
          ? [start, end]
          : [start, { x: start.x, y: midY }, { x: end.x, y: midY }, end];

      const hits = pathIntersectsObstacles(direct, obstacles, 4);
      if (hits.length === 0) {
        points = direct;
      } else {
        // Compute clear detour channel outside all obstacles (and non-enclosing containers) in the vertical span
        const spanMinY = Math.min(start.y, end.y) - 8;
        const spanMaxY = Math.max(start.y, end.y) + 8;
        const inSpan = [...obstacles, ...nonEnclosingGroupObstacles].filter(
          (b) => b.y + b.height >= spanMinY && b.y <= spanMaxY,
        );
        const hullMinX = Math.min(...inSpan.map((b) => b.x), ...hits.map((b) => b.x));
        const hullMaxX = Math.max(
          ...inSpan.map((b) => b.x + b.width),
          ...hits.map((b) => b.x + b.width),
        );
        const avgX = (start.x + end.x) / 2;
        const leftCandidate = hullMinX - DETOUR_MARGIN - lanes.left * DETOUR_LANE_STEP;
        const rightCandidate = hullMaxX + DETOUR_MARGIN + lanes.right * DETOUR_LANE_STEP;
        const useLeft = Math.abs(avgX - leftCandidate) <= Math.abs(rightCandidate - avgX);
        const detourX = useLeft ? leftCandidate : rightCandidate;
        if (useLeft) lanes.left += 1;
        else lanes.right += 1;

        const dirSign = end.y >= start.y ? 1 : -1;
        const exitY = start.y + dirSign * 18;
        const entryY = end.y - dirSign * 18;
        const exitsSide = portPlan?.fromSide === 'left' || portPlan?.fromSide === 'right';
        const entersSide = portPlan?.toSide === 'left' || portPlan?.toSide === 'right';
        const candidate: ScenePoint[] = [
          start,
          ...(exitsSide ? [] : [{ x: start.x, y: exitY }]),
          { x: detourX, y: exitsSide ? start.y : exitY },
          { x: detourX, y: entersSide ? end.y : entryY },
          ...(entersSide ? [] : [{ x: end.x, y: entryY }]),
          end,
        ];

        // If horizontal exit/entry leg clips an obstacle, push detour further out
        const legHits = pathIntersectsObstacles(candidate, obstacles, 2);
        if (legHits.length === 0) {
          points = candidate;
        } else {
          const sideStart: ScenePoint = {
            x: useLeft ? fromBox.x : fromBox.x + fromBox.width,
            y: fromBox.y + fromBox.height / 2,
          };
          const sideEnd: ScenePoint = {
            x: useLeft ? toBox.x : toBox.x + toBox.width,
            y: toBox.y + toBox.height / 2,
          };
          points = [
            sideStart,
            { x: detourX, y: sideStart.y },
            { x: detourX, y: sideEnd.y },
            sideEnd,
          ];
        }
      }
    }
  } else {
    if (isBackEdge) {
      const spanMinX = Math.min(start.x, end.x) - 12;
      const spanMaxX = Math.max(start.x, end.x) + 12;
      const inSpan = [...obstacles, fromBox, toBox].filter(
        (b) => b.x + b.width >= spanMinX && b.x <= spanMaxX,
      );
      const maxBottom =
        inSpan.length > 0 ? Math.max(...inSpan.map((b) => b.y + b.height)) : Math.max(start.y, end.y);
      const detourY = maxBottom + DETOUR_MARGIN + lanes.bottom * DETOUR_LANE_STEP;
      lanes.bottom += 1;
      points = [start, { x: start.x, y: detourY }, { x: end.x, y: detourY }, end];
    } else {
      const stagger =
        portPlan && portPlan.fanOutCount > 1
          ? (portPlan.fanOutIndex - (portPlan.fanOutCount - 1) / 2) * 14
          : 0;
      const rawMidX = (start.x + end.x) / 2;
      const minAllowedX = Math.min(start.x, end.x) + 18;
      const maxAllowedX = Math.max(start.x, end.x) - 18;
      const midX =
        maxAllowedX > minAllowedX
          ? Math.max(minAllowedX, Math.min(maxAllowedX, rawMidX + stagger))
          : rawMidX;

      const exitsTopBottom = portPlan?.fromSide === 'top' || portPlan?.fromSide === 'bottom';
      const direct: ScenePoint[] = exitsTopBottom
        ? [start, { x: start.x, y: end.y }, end]
        : Math.abs(start.y - end.y) < 1.5
          ? [start, end]
          : [start, { x: midX, y: start.y }, { x: midX, y: end.y }, end];

      const hits = pathIntersectsObstacles(direct, obstacles, 4);
      if (hits.length === 0) {
        points = direct;
      } else {
        const spanMinX = Math.min(start.x, end.x) - 8;
        const spanMaxX = Math.max(start.x, end.x) + 8;
        const inSpan = obstacles.filter(
          (b) => b.x + b.width >= spanMinX && b.x <= spanMaxX,
        );
        const hullMinY = Math.min(...inSpan.map((b) => b.y), ...hits.map((b) => b.y));
        const hullMaxY = Math.max(
          ...inSpan.map((b) => b.y + b.height),
          ...hits.map((b) => b.y + b.height),
        );
        const avgY = (start.y + end.y) / 2;
        const topCandidate = hullMinY - DETOUR_MARGIN - lanes.top * DETOUR_LANE_STEP;
        const bottomCandidate = hullMaxY + DETOUR_MARGIN + lanes.bottom * DETOUR_LANE_STEP;
        const useTop = Math.abs(avgY - topCandidate) <= Math.abs(bottomCandidate - avgY);
        const detourY = useTop ? topCandidate : bottomCandidate;
        if (useTop) lanes.top += 1;
        else lanes.bottom += 1;

        const dirSign = end.x >= start.x ? 1 : -1;
        const exitX = start.x + dirSign * 20;
        const entryX = end.x - dirSign * 20;
        const candidate: ScenePoint[] = [
          start,
          { x: exitX, y: start.y },
          { x: exitX, y: detourY },
          { x: entryX, y: detourY },
          { x: entryX, y: end.y },
          end,
        ];

        const legHits = pathIntersectsObstacles(candidate, obstacles, 2);
        if (legHits.length === 0) {
          points = candidate;
        } else {
          const sideStart: ScenePoint = {
            x: fromBox.x + fromBox.width / 2,
            y: useTop ? fromBox.y : fromBox.y + fromBox.height,
          };
          const sideEnd: ScenePoint = {
            x: toBox.x + toBox.width / 2,
            y: useTop ? toBox.y : toBox.y + toBox.height,
          };
          points = [
            sideStart,
            { x: sideStart.x, y: detourY },
            { x: sideEnd.x, y: detourY },
            sideEnd,
          ];
        }
      }
    }
  }

  const [segA, segB] = findLongestSegment(points);
  const labelPosition: ScenePoint = {
    x: (segA.x + segB.x) / 2,
    y: (segA.y + segB.y) / 2,
  };

  return {
    id: edge.id,
    fromId: edge.from,
    toId: edge.to,
    kind: edge.kind,
    points,
    ...(label ? { label, labelPosition } : {}),
    ...(edge.fromMultiplicity ? { fromLabel: edge.fromMultiplicity } : {}),
    ...(edge.toMultiplicity ? { toLabel: edge.toMultiplicity } : {}),
    ...decorations,
    sourceLine: edge.sourceLine,
    sourceColumn: edge.sourceColumn,
  };
}

function estimateEndpointLabelBox(
  from: ScenePoint,
  to: ScenePoint,
  text: string,
): Box {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const dist = 26;
  const cx =
    Math.abs(dx) < Math.abs(dy)
      ? from.x + 18
      : from.x + (dx / len) * dist;
  const cy =
    Math.abs(dx) < Math.abs(dy)
      ? from.y + (dy / len) * dist + 4
      : from.y + (dy / len) * dist - 10;
  const width = Math.max(16, text.length * 7 + 8);
  const height = 16;
  return {
    x: cx - width / 2,
    y: cy - height / 2,
    width,
    height,
  };
}

/**
 * Deterministic 2D label collision resolution: ensures no connector label overlaps
 * any shape box, any non-enclosing container border, any other connector's segments,
 * any endpoint multiplicity badge (`fromLabel`/`toLabel`), or any previously placed label.
 */
function resolveConnectorLabels(
  connectors: readonly SceneConnector[],
  shapeBoxes: readonly Box[],
  groupBoxes: ReadonlyMap<string, Box>,
  groupMembers: ReadonlyMap<string, ReadonlySet<string>>,
): readonly SceneConnector[] {
  const placedLabels: Box[] = [];
  const labelMargin = 4;

  // Pre-seed all endpoint multiplicity label boxes so edge labels never overlap them
  for (const conn of connectors) {
    if (conn.points.length < 2) continue;
    if (conn.fromLabel) {
      placedLabels.push(
        estimateEndpointLabelBox(conn.points[0], conn.points[1], conn.fromLabel),
      );
    }
    if (conn.toLabel) {
      placedLabels.push(
        estimateEndpointLabelBox(
          conn.points[conn.points.length - 1],
          conn.points[conn.points.length - 2],
          conn.toLabel,
        ),
      );
    }
  }

  return connectors.map((conn, connIdx) => {
    const text = conn.label?.trim();
    if (!text || !conn.labelPosition || conn.points.length < 2) {
      return conn;
    }

    // Collect non-enclosing container boxes as obstacles for this connector's label
    const containerObstacles: Box[] = [];
    for (const [gid, gbox] of groupBoxes.entries()) {
      const members = groupMembers.get(gid);
      const fromInside = gid === conn.fromId || Boolean(members?.has(conn.fromId));
      const toInside = gid === conn.toId || Boolean(members?.has(conn.toId));
      if (!fromInside && !toInside) {
        containerObstacles.push(gbox);
      }
    }

    // Collect segments of all OTHER connectors so labels don't clip adjacent lines
    const otherSegments: readonly (readonly [ScenePoint, ScenePoint])[] = connectors.flatMap(
      (other, idx) => {
        if (idx === connIdx || other.kind === 'note-link' || other.points.length < 2) {
          return [];
        }
        const segs: (readonly [ScenePoint, ScenePoint])[] = [];
        for (let i = 0; i < other.points.length - 1; i += 1) {
          segs.push([other.points[i], other.points[i + 1]]);
        }
        return segs;
      },
    );

    const hitsOtherSegment = (box: Box): boolean =>
      otherSegments.some(([a, b]) => segmentIntersectsBox(a, b, box, 2));

    const isStrictlyFree = (box: Box): boolean =>
      !shapeBoxes.some((s) => boxesOverlap(box, s, labelMargin)) &&
      !containerObstacles.some((c) => boxesOverlap(box, c, labelMargin)) &&
      !placedLabels.some((l) => boxesOverlap(box, l, labelMargin)) &&
      !hitsOtherSegment(box);

    const isRelaxedFree = (box: Box): boolean =>
      !shapeBoxes.some((s) => boxesOverlap(box, s, labelMargin)) &&
      !containerObstacles.some((c) => boxesOverlap(box, c, labelMargin)) &&
      !placedLabels.some((l) => boxesOverlap(box, l, labelMargin));

    // Add midpoints and fractional points along every segment of the connector.
    // If a segment is shorter than the label pill width, prefer offsetting the label
    // slightly beside the segment so the white pill never hides the entire bend.
    const labelW = Math.max(24, text.length * 7 + 12);
    const segments: { readonly a: ScenePoint; readonly b: ScenePoint; readonly len: number }[] = [];
    for (let i = 0; i < conn.points.length - 1; i += 1) {
      const a = conn.points[i];
      const b = conn.points[i + 1];
      segments.push({ a, b, len: Math.hypot(b.x - a.x, b.y - a.y) });
    }
    segments.sort((x, y) => y.len - x.len);

    const candidates: ScenePoint[] = [];
    const primarySeg = segments[0];
    if (primarySeg) {
      const isHoriz = Math.abs(primarySeg.a.y - primarySeg.b.y) < 1;
      const midX = (primarySeg.a.x + primarySeg.b.x) / 2;
      const midY = (primarySeg.a.y + primarySeg.b.y) / 2;
      if (isHoriz && primarySeg.len < labelW + 24) {
        // Short horizontal jog: place label above or below the jog so the bend stays visible
        candidates.push({ x: midX, y: midY - 14 }, { x: midX, y: midY + 14 });
      }
    }
    candidates.push(conn.labelPosition);

    for (const seg of segments) {
      for (const t of [0.5, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85]) {
        candidates.push({
          x: seg.a.x + (seg.b.x - seg.a.x) * t,
          y: seg.a.y + (seg.b.y - seg.a.y) * t,
        });
      }
    }

    // Add local perpendicular / diagonal nudges around the base position
    const base = conn.labelPosition;
    for (const dy of [0, 22, -22, 44, -44, 66, -66]) {
      for (const dx of [0, -36, 36, -72, 72, -110, 110]) {
        if (dx === 0 && dy === 0) continue;
        candidates.push({ x: base.x + dx, y: base.y + dy });
      }
    }

    let chosen: ScenePoint | undefined;
    for (const cand of candidates) {
      if (isStrictlyFree(estimateLabelBox(text, cand))) {
        chosen = cand;
        break;
      }
    }
    if (!chosen) {
      for (const cand of candidates) {
        if (isRelaxedFree(estimateLabelBox(text, cand))) {
          chosen = cand;
          break;
        }
      }
    }
    const finalPos = chosen ?? base;

    placedLabels.push(estimateLabelBox(text, finalPos));
    return {
      ...conn,
      labelPosition: { x: Math.round(finalPos.x), y: Math.round(finalPos.y) },
    };
  });
}

export function graphLayout(ir: DiagramIR): SceneGraph {
  const noteNodes = ir.nodes.filter((n) => n.kind === 'note');
  const mainNodes = ir.nodes.filter((n) => n.kind !== 'note');
  const noteEdges = ir.edges.filter((e) => e.kind === 'note-link');
  const mainEdges = ir.edges.filter((e) => e.kind !== 'note-link');

  if (mainNodes.length === 0 && ir.groups.length === 0) {
    return {
      width: 400,
      height: 260,
      theme: ir.theme,
      shapes: [],
      connectors: [],
      containers: [],
    };
  }

  const measuredMap = new Map<string, MeasuredNode>(
    pipe(
      ir.nodes,
      map((n) => [n.id, measureNode(n, ir.direction)] as const),
    ),
  );

  const ranks = assignTopologicalRanks(mainNodes, mainEdges, ir.groups);
  const maxRank = reduce<number, number>((acc, r) => Math.max(acc, r), 0)([
    ...ranks.values(),
  ]);

  // Bucket nodes by rank and group siblings together to keep containers cohesive
  const buckets = new Map<number, MeasuredNode[]>();
  for (let r = 0; r <= maxRank; r += 1) {
    buckets.set(r, []);
  }
  for (const node of mainNodes) {
    const r = ranks.get(node.id) ?? 0;
    buckets.get(r)?.push(measuredMap.get(node.id)!);
  }
  for (const [, list] of buckets.entries()) {
    list.sort((a, b) => (a.node.parentId ?? '').localeCompare(b.node.parentId ?? ''));
  }

  const isHorizontal = ir.direction === 'LR' || ir.direction === 'RL';

  // Compute rank band primary-axis sizes & cross-axis sizes (with extra gap across group boundaries)
  const rankPrimarySizes: number[] = [];
  const rankCrossSizes: number[] = [];
  for (let r = 0; r <= maxRank; r += 1) {
    const list = buckets.get(r) ?? [];
    if (list.length === 0) {
      rankPrimarySizes.push(44);
      rankCrossSizes.push(0);
      continue;
    }
    const primaryMax = Math.max(
      ...list.map((m) => (isHorizontal ? m.width : m.height)),
    );
    let crossSum = 0;
    for (let i = 0; i < list.length; i += 1) {
      const m = list[i];
      crossSum += isHorizontal ? m.height : m.width;
      if (i > 0) {
        const prev = list[i - 1];
        const boundaryExtra = prev.node.parentId !== m.node.parentId ? GROUP_BOUNDARY_GAP : 0;
        crossSum += NODE_GAP + boundaryExtra;
      }
    }
    rankPrimarySizes.push(primaryMax);
    rankCrossSizes.push(crossSum);
  }

  const maxCrossSize = Math.max(120, ...rankCrossSizes);

  // Assign initial (TB or LR) coordinates
  const rawShapeBoxes = new Map<string, Box>();
  let primaryCursor = CANVAS_PADDING;

  for (let r = 0; r <= maxRank; r += 1) {
    const list = buckets.get(r) ?? [];
    const bandPrimary = rankPrimarySizes[r] ?? 44;
    const bandCross = rankCrossSizes[r] ?? 0;
    let crossCursor = CANVAS_PADDING + (maxCrossSize - bandCross) / 2;

    for (let i = 0; i < list.length; i += 1) {
      const m = list[i];
      if (i > 0) {
        const prev = list[i - 1];
        const boundaryExtra = prev.node.parentId !== m.node.parentId ? GROUP_BOUNDARY_GAP : 0;
        crossCursor += NODE_GAP + boundaryExtra;
      }

      if (!isHorizontal) {
        const x = crossCursor;
        const y = primaryCursor + (bandPrimary - m.height) / 2;
        rawShapeBoxes.set(m.node.id, {
          x,
          y,
          width: m.width,
          height: m.height,
        });
        crossCursor += m.width;
      } else {
        const x = primaryCursor + (bandPrimary - m.width) / 2;
        const y = crossCursor;
        rawShapeBoxes.set(m.node.id, {
          x,
          y,
          width: m.width,
          height: m.height,
        });
        crossCursor += m.height;
      }
    }

    primaryCursor += bandPrimary + RANK_GAP;
  }

  // Mirror coordinates for BT and RL
  const allRawBoxes = [...rawShapeBoxes.values()];
  const rawMaxX =
    allRawBoxes.length > 0
      ? Math.max(...allRawBoxes.map((b) => b.x + b.width))
      : CANVAS_PADDING + 120;
  const rawMaxY =
    allRawBoxes.length > 0
      ? Math.max(...allRawBoxes.map((b) => b.y + b.height))
      : CANVAS_PADDING + 120;

  const orientedShapeBoxes = new Map<string, Box>();
  for (const [id, box] of rawShapeBoxes.entries()) {
    const x =
      ir.direction === 'RL'
        ? rawMaxX - box.x - box.width + CANVAS_PADDING
        : box.x;
    const y =
      ir.direction === 'BT'
        ? rawMaxY - box.y - box.height + CANVAS_PADDING
        : box.y;
    orientedShapeBoxes.set(id, { ...box, x, y });
  }

  // Compute group bounding boxes before placing notes
  const groupBoxes = buildGroupBoxes(ir.groups, orientedShapeBoxes);

  // Place note nodes collision-free against all shapes and containers
  const noteObstacles: Box[] = [...orientedShapeBoxes.values(), ...groupBoxes.values()];
  for (const note of noteNodes) {
    const m = measuredMap.get(note.id)!;
    const targets = (note.metadata?.targets as readonly string[] | undefined) ?? [];
    const targetId = targets[0];
    const targetBox =
      (targetId ? orientedShapeBoxes.get(targetId) : undefined) ??
      (targetId ? groupBoxes.get(targetId) : undefined);
    const pos = note.metadata?.position as string | undefined;

    const placed = placeNoteCollisionFree(m.width, m.height, targetBox, pos, noteObstacles);
    orientedShapeBoxes.set(note.id, placed);
    noteObstacles.push(placed);
  }

  const unifiedPreBoxes = new Map<string, Box>([
    ...orientedShapeBoxes.entries(),
    ...groupBoxes.entries(),
  ]);

  const nodeIds = new Set(mainNodes.map((n) => n.id));
  const { membersByGroup } = buildGroupBoundaryMaps(ir.groups, nodeIds, mainEdges);

  const allEdges = [...mainEdges, ...noteEdges];
  const nodeKinds = new Map<string, string>(ir.nodes.map((n) => [n.id, n.kind]));
  const portPlans = planConnectorPorts(allEdges, unifiedPreBoxes, nodeKinds, ir.direction);
  const detourLanes: DetourLanes = { left: 0, right: 0, top: 0, bottom: 0 };

  const rawConnectors: readonly SceneConnector[] = allEdges
    .filter((e) => unifiedPreBoxes.has(e.from) && unifiedPreBoxes.has(e.to))
    .map((e) =>
      routeConnectorWithObstacles(
        e,
        unifiedPreBoxes.get(e.from)!,
        unifiedPreBoxes.get(e.to)!,
        portPlans.get(e.id),
        ir.direction,
        orientedShapeBoxes,
        groupBoxes,
        membersByGroup,
        detourLanes,
      ),
    );

  const resolvedConnectors = resolveConnectorLabels(
    rawConnectors,
    [...orientedShapeBoxes.values()],
    groupBoxes,
    membersByGroup,
  );

  // Normalize coordinates so every shape, container, connector point, and label sits at >= CANVAS_PADDING
  const allPointsPre = resolvedConnectors.flatMap((c) => c.points);
  const allLabelBoxesPre = resolvedConnectors
    .filter((c) => c.label && c.labelPosition)
    .map((c) => estimateLabelBox(c.label!, c.labelPosition!));

  const combinedXs = [
    ...[...orientedShapeBoxes.values()].map((b) => b.x),
    ...[...groupBoxes.values()].map((b) => b.x),
    ...allPointsPre.map((p) => p.x),
    ...allLabelBoxesPre.map((b) => b.x),
  ];
  const combinedYs = [
    ...[...orientedShapeBoxes.values()].map((b) => b.y),
    ...[...groupBoxes.values()].map((b) => b.y),
    ...allPointsPre.map((p) => p.y),
    ...allLabelBoxesPre.map((b) => b.y),
  ];

  const minX = combinedXs.length > 0 ? Math.min(...combinedXs) : CANVAS_PADDING;
  const minY = combinedYs.length > 0 ? Math.min(...combinedYs) : CANVAS_PADDING;
  const shiftX = minX < CANVAS_PADDING ? CANVAS_PADDING - minX : 0;
  const shiftY = minY < CANVAS_PADDING ? CANVAS_PADDING - minY : 0;

  const shiftBox = (box: Box): Box => ({
    ...box,
    x: Math.round(box.x + shiftX),
    y: Math.round(box.y + shiftY),
  });

  const finalShapeBoxes = new Map<string, Box>(
    [...orientedShapeBoxes.entries()].map(([id, box]) => [id, shiftBox(box)]),
  );
  const finalGroupBoxes = new Map<string, Box>(
    [...groupBoxes.entries()].map(([id, box]) => [id, shiftBox(box)]),
  );

  const shapes: readonly SceneShape[] = ir.nodes.map((node) => {
    const box = finalShapeBoxes.get(node.id) ?? {
      x: CANVAS_PADDING,
      y: CANVAS_PADDING,
      width: 120,
      height: 44,
    };
    return {
      id: node.id,
      kind: node.kind,
      label: node.label,
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
      ...(node.style ? { style: node.style } : {}),
      metadata: {
        ...(node.metadata ?? {}),
        ...(node.parentId ? { parentId: node.parentId } : {}),
        ...(node.stereotype ? { stereotype: node.stereotype } : {}),
        ...(node.generic ? { generic: node.generic } : {}),
        ...(node.actions ? { actions: node.actions } : {}),
        ...(node.members ? { members: node.members } : {}),
        ...(node.enumValues ? { enumValues: node.enumValues } : {}),
        ...(node.attributes ? { attributes: node.attributes } : {}),
      },
      sourceLine: node.sourceLine,
      sourceColumn: node.sourceColumn,
    };
  });

  const containers: readonly SceneContainer[] = ir.groups.map((group) => {
    const box = finalGroupBoxes.get(group.id) ?? {
      x: CANVAS_PADDING,
      y: CANVAS_PADDING,
      width: 160,
      height: 90,
    };
    return {
      id: group.id,
      kind: group.kind,
      label: group.label,
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
      dashed: group.kind === 'group',
      ...(group.metadata ? { metadata: group.metadata } : {}),
      sourceLine: group.sourceLine,
      sourceColumn: group.sourceColumn,
    };
  });

  const connectors: readonly SceneConnector[] = resolvedConnectors.map((c) => ({
    ...c,
    points: c.points.map((p) => ({
      x: Math.round(p.x + shiftX),
      y: Math.round(p.y + shiftY),
    })),
    ...(c.labelPosition
      ? {
          labelPosition: {
            x: Math.round(c.labelPosition.x + shiftX),
            y: Math.round(c.labelPosition.y + shiftY),
          },
        }
      : {}),
  }));

  const allPoints = connectors.flatMap((c) => c.points);
  const allLabelBoxes = connectors
    .filter((c) => c.label && c.labelPosition)
    .map((c) => estimateLabelBox(c.label!, c.labelPosition!));

  const maxX = Math.max(
    320,
    ...shapes.map((s) => s.x + s.width + CANVAS_PADDING),
    ...containers.map((c) => c.x + c.width + CANVAS_PADDING),
    ...allPoints.map((p) => p.x + CANVAS_PADDING),
    ...allLabelBoxes.map((b) => b.x + b.width + CANVAS_PADDING),
  );
  const maxY = Math.max(
    240,
    ...shapes.map((s) => s.y + s.height + CANVAS_PADDING),
    ...containers.map((c) => c.y + c.height + CANVAS_PADDING),
    ...allPoints.map((p) => p.y + CANVAS_PADDING),
    ...allLabelBoxes.map((b) => b.y + b.height + CANVAS_PADDING),
  );

  return {
    width: Math.ceil(maxX),
    height: Math.ceil(maxY),
    theme: ir.theme,
    shapes,
    connectors,
    containers,
  };
}
