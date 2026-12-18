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

const CANVAS_PADDING = 48;
const RANK_GAP = 72;
const NODE_GAP = 44;
const CHAR_WIDTH = 7.6;
const GROUP_PAD = { top: 36, right: 20, bottom: 20, left: 20 } as const;

const maxLineLen = (lines: readonly string[]): number =>
  reduce<string, number>((acc, s) => Math.max(acc, s.length), 0)(lines);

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
    const allLines = [titleLine, ...(stereoLine ? [stereoLine] : []), ...memberLines, ...enumLines];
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

/**
 * Resolve group endpoints to a representative child node ID for topological ranking
 * while keeping group->group or node->group edges safe.
 */
function buildGroupRepresentativeMap(
  groups: readonly IRGroup[],
  nodeIds: ReadonlySet<string>,
): ReadonlyMap<string, string> {
  const groupById = new Map(groups.map((g) => [g.id, g]));
  const repMap = new Map<string, string>();

  const findFirstLeaf = (groupId: string, seen: Set<string>): string | undefined => {
    if (seen.has(groupId)) return undefined;
    seen.add(groupId);
    const group = groupById.get(groupId);
    if (!group) return undefined;
    for (const childId of group.childIds) {
      if (nodeIds.has(childId)) return childId;
      if (groupById.has(childId)) {
        const nested = findFirstLeaf(childId, seen);
        if (nested) return nested;
      }
    }
    return undefined;
  };

  for (const g of groups) {
    const rep = findFirstLeaf(g.id, new Set());
    if (rep) repMap.set(g.id, rep);
  }

  return repMap;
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
  const groupReps = buildGroupRepresentativeMap(groups, nodeIds);

  const resolveEndpoint = (id: string): string | undefined => {
    if (nodeIds.has(id)) return id;
    return groupReps.get(id);
  };

  const adj = new Map<string, string[]>();
  for (const n of nodes) {
    adj.set(n.id, []);
  }

  for (const e of edges) {
    const u = resolveEndpoint(e.from);
    const v = resolveEndpoint(e.to);
    if (u && v && u !== v) {
      adj.get(u)?.push(v);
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

function routeConnector(
  edge: IREdge,
  fromBox: Box,
  toBox: Box,
  direction: DiagramDirection,
  parallelIndex: number,
  parallelCount: number,
): SceneConnector {
  const decorations = resolveConnectorDecorations(edge);
  const label = formatEdgeLabel(edge);
  const offset = (parallelIndex - (parallelCount - 1) / 2) * 18;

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

  const fromCx = fromBox.x + fromBox.width / 2;
  const fromCy = fromBox.y + fromBox.height / 2;
  const toCx = toBox.x + toBox.width / 2;
  const toCy = toBox.y + toBox.height / 2;

  const isHorizontal = direction === 'LR' || direction === 'RL';

  if (edge.kind === 'note-link') {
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

  let points: ScenePoint[];
  let labelPosition: ScenePoint;

  if (!isHorizontal) {
    const goingDown = toCy >= fromCy;
    const start: ScenePoint = {
      x: fromCx + offset,
      y: goingDown ? fromBox.y + fromBox.height : fromBox.y,
    };
    const end: ScenePoint = {
      x: toCx + offset,
      y: goingDown ? toBox.y : toBox.y + toBox.height,
    };
    const midY = (start.y + end.y) / 2;
    if (Math.abs(start.x - end.x) < 2) {
      points = [start, end];
    } else {
      points = [start, { x: start.x, y: midY }, { x: end.x, y: midY }, end];
    }
    labelPosition = { x: (start.x + end.x) / 2, y: midY };
  } else {
    const goingRight = toCx >= fromCx;
    const start: ScenePoint = {
      x: goingRight ? fromBox.x + fromBox.width : fromBox.x,
      y: fromCy + offset,
    };
    const end: ScenePoint = {
      x: goingRight ? toBox.x : toBox.x + toBox.width,
      y: toCy + offset,
    };
    const midX = (start.x + end.x) / 2;
    if (Math.abs(start.y - end.y) < 2) {
      points = [start, end];
    } else {
      points = [start, { x: midX, y: start.y }, { x: midX, y: end.y }, end];
    }
    labelPosition = { x: midX, y: (start.y + end.y) / 2 };
  }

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

  // Compute rank band primary-axis sizes & offsets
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
    const crossSum =
      list.reduce((sum, m) => sum + (isHorizontal ? m.height : m.width), 0) +
      Math.max(0, list.length - 1) * NODE_GAP;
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

    for (const m of list) {
      if (!isHorizontal) {
        const x = crossCursor;
        const y = primaryCursor + (bandPrimary - m.height) / 2;
        rawShapeBoxes.set(m.node.id, {
          x,
          y,
          width: m.width,
          height: m.height,
        });
        crossCursor += m.width + NODE_GAP;
      } else {
        const x = primaryCursor + (bandPrimary - m.width) / 2;
        const y = crossCursor;
        rawShapeBoxes.set(m.node.id, {
          x,
          y,
          width: m.width,
          height: m.height,
        });
        crossCursor += m.height + NODE_GAP;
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

  // Place note nodes adjacent to their target node or container
  for (const note of noteNodes) {
    const m = measuredMap.get(note.id)!;
    const targets = (note.metadata?.targets as readonly string[] | undefined) ?? [];
    const targetId = targets[0];
    const targetBox =
      (targetId ? orientedShapeBoxes.get(targetId) : undefined) ??
      (targetId ? groupBoxes.get(targetId) : undefined);
    const pos = note.metadata?.position as string | undefined;

    if (targetBox) {
      const x =
        pos === 'left of'
          ? targetBox.x - m.width - 28
          : targetBox.x + targetBox.width + 28;
      const y = targetBox.y + (targetBox.height - m.height) / 2;
      orientedShapeBoxes.set(note.id, { x, y, width: m.width, height: m.height });
    } else {
      orientedShapeBoxes.set(note.id, {
        x: CANVAS_PADDING,
        y: CANVAS_PADDING,
        width: m.width,
        height: m.height,
      });
    }
  }

  // Normalize coordinates so every shape and container sits at >= CANVAS_PADDING
  const combinedBoxes = [...orientedShapeBoxes.values(), ...groupBoxes.values()];
  const minX =
    combinedBoxes.length > 0
      ? Math.min(...combinedBoxes.map((b) => b.x))
      : CANVAS_PADDING;
  const minY =
    combinedBoxes.length > 0
      ? Math.min(...combinedBoxes.map((b) => b.y))
      : CANVAS_PADDING;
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

  const unifiedBoxes = new Map<string, Box>([
    ...finalShapeBoxes.entries(),
    ...finalGroupBoxes.entries(),
  ]);

  const allEdges = [...mainEdges, ...noteEdges];
  const pairCounts = new Map<string, number>();
  for (const e of allEdges) {
    const key = `${e.from}=>${e.to}`;
    pairCounts.set(key, (pairCounts.get(key) ?? 0) + 1);
  }
  const pairIndices = new Map<string, number>();

  const connectors: readonly SceneConnector[] = allEdges
    .filter((e) => unifiedBoxes.has(e.from) && unifiedBoxes.has(e.to))
    .map((e) => {
      const key = `${e.from}=>${e.to}`;
      const idx = pairIndices.get(key) ?? 0;
      pairIndices.set(key, idx + 1);
      const count = pairCounts.get(key) ?? 1;
      return routeConnector(
        e,
        unifiedBoxes.get(e.from)!,
        unifiedBoxes.get(e.to)!,
        ir.direction,
        idx,
        count,
      );
    });

  const allPoints = connectors.flatMap((c) => c.points);
  const maxX = Math.max(
    320,
    ...shapes.map((s) => s.x + s.width + CANVAS_PADDING),
    ...containers.map((c) => c.x + c.width + CANVAS_PADDING),
    ...allPoints.map((p) => p.x + CANVAS_PADDING),
  );
  const maxY = Math.max(
    240,
    ...shapes.map((s) => s.y + s.height + CANVAS_PADDING),
    ...containers.map((c) => c.y + c.height + CANVAS_PADDING),
    ...allPoints.map((p) => p.y + CANVAS_PADDING),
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
