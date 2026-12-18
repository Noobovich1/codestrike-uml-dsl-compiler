import type {
  DiagramIR,
  IRNode,
  IRSequenceFragment,
  IRSequenceItem,
  IRSequenceMessage,
  IRSequenceNote,
} from '../../compiler/core/ast';
import { reduce } from '../../compiler/fp/combinators';
import type {
  SceneActivationBar,
  SceneConnector,
  SceneContainer,
  SceneContainerDivider,
  SceneGraph,
  SceneLifeline,
  ScenePoint,
  SceneShape,
} from '../sceneTypes';

const CANVAS_PADDING_X = 60;
const CANVAS_PADDING_TOP = 32;
const CANVAS_PADDING_BOTTOM = 48;

const PARTICIPANT_HEADER_HEIGHT = 64;
const PARTICIPANT_MIN_WIDTH = 120;
const PARTICIPANT_CHAR_WIDTH = 8;
const PARTICIPANT_HORIZONTAL_PAD = 36;
const COLUMN_GAP = 80;

const TIMELINE_START_GAP = 36;
const MESSAGE_ROW_HEIGHT = 52;
const SELF_MESSAGE_LOOP_WIDTH = 44;
const SELF_MESSAGE_LOOP_HEIGHT = 30;
const SELF_MESSAGE_ROW_HEIGHT = 64;

const NOTE_MIN_WIDTH = 130;
const NOTE_CHAR_WIDTH = 7.5;
const NOTE_PADDING_X = 24;
const NOTE_HEIGHT = 40;
const NOTE_ROW_GAP = 18;
const NOTE_SIDE_OFFSET = 24;
const NOTE_MULTI_SPAN_PAD = 60;

const FRAGMENT_HEADER_HEIGHT = 48;
const FRAGMENT_DIVIDER_HEIGHT = 44;
const FRAGMENT_EMPTY_BRANCH_HEIGHT = 24;
const FRAGMENT_LEFT_PAD = 72;
const FRAGMENT_RIGHT_PAD = 36;
const FRAGMENT_PADDING_BOTTOM = 16;
const FRAGMENT_ROW_GAP = 18;
const FRAGMENT_NESTING_MARGIN = 14;

const ACTIVATION_MIN_HEIGHT = 20;
const ACTIVATION_BAR_HALF_WIDTH = 5;
const ACTIVATION_DEPTH_OFFSET = 6;

interface ParticipantColumn {
  readonly id: string;
  readonly label: string;
  readonly role: string;
  readonly x: number;
  readonly width: number;
  readonly sourceLine: number;
  readonly sourceColumn?: number;
}

interface OpenActivation {
  readonly startY: number;
  readonly depth: number;
  readonly sourceLine: number;
}

type OpenActivationMap = Readonly<Record<string, readonly OpenActivation[]>>;
type CompletedActivationMap = Readonly<Record<string, readonly SceneActivationBar[]>>;

interface LayoutContext {
  readonly autonumber: boolean;
  readonly columnById: ReadonlyMap<string, ParticipantColumn>;
  readonly allColumnXs: readonly number[];
}

interface LayoutState {
  readonly currentY: number;
  readonly lastEventY?: number;
  readonly messageCount: number;
  readonly nextNoteId: number;
  readonly nextFragmentId: number;
  readonly openActivations: OpenActivationMap;
  readonly completedActivations: CompletedActivationMap;
  readonly shapes: readonly SceneShape[];
  readonly connectors: readonly SceneConnector[];
  readonly containers: readonly SceneContainer[];
}

function measureParticipantWidth(label: string): number {
  return Math.max(
    PARTICIPANT_MIN_WIDTH,
    Math.ceil(label.length * PARTICIPANT_CHAR_WIDTH + PARTICIPANT_HORIZONTAL_PAD),
  );
}

function measureNoteWidth(text: string): number {
  return Math.max(
    NOTE_MIN_WIDTH,
    Math.ceil(text.length * NOTE_CHAR_WIDTH + NOTE_PADDING_X * 2),
  );
}

function collectReferencedParticipantIds(
  items: readonly IRSequenceItem[],
): readonly string[] {
  return reduce<IRSequenceItem, readonly string[]>((acc, item) => {
    switch (item.kind) {
      case 'message':
        return [...acc, item.from, item.to];
      case 'activate':
      case 'deactivate':
        return [...acc, item.participant];
      case 'note':
        return [...acc, ...item.targets];
      case 'fragment':
        return [
          ...acc,
          ...item.branches.flatMap((b) => collectReferencedParticipantIds(b.items)),
        ];
    }
  }, [])(items);
}

function resolveParticipantColumns(
  nodes: readonly IRNode[],
  items: readonly IRSequenceItem[],
): readonly ParticipantColumn[] {
  const declaredIds = new Set(nodes.map((n) => n.id));
  const fallbackIds = [...new Set(collectReferencedParticipantIds(items))].filter(
    (id) => id.length > 0 && !declaredIds.has(id),
  );

  const orderedNodes: readonly IRNode[] = [
    ...nodes,
    ...fallbackIds.map(
      (id): IRNode => ({
        id,
        label: id,
        kind: 'participant',
        sourceLine: 1,
        sourceColumn: 1,
      }),
    ),
  ];

  interface ColumnAcc {
    readonly cursorX: number;
    readonly columns: readonly ParticipantColumn[];
  }

  return reduce<IRNode, ColumnAcc>(
    (acc, node) => {
      const width = measureParticipantWidth(node.label);
      const centerX = acc.cursorX + width / 2;
      const column: ParticipantColumn = {
        id: node.id,
        label: node.label,
        role: node.kind,
        x: centerX,
        width,
        sourceLine: node.sourceLine,
        sourceColumn: node.sourceColumn,
      };
      return {
        cursorX: acc.cursorX + width + COLUMN_GAP,
        columns: [...acc.columns, column],
      };
    },
    { cursorX: CANVAS_PADDING_X, columns: [] },
  )(orderedNodes).columns;
}

function getParticipantX(ctx: LayoutContext, participantId: string): number {
  const col = ctx.columnById.get(participantId);
  if (col) {
    return col.x;
  }
  return ctx.allColumnXs[0] ?? CANVAS_PADDING_X + PARTICIPANT_MIN_WIDTH / 2;
}

function appendCompletedActivation(
  completed: CompletedActivationMap,
  participantId: string,
  bar: SceneActivationBar,
): CompletedActivationMap {
  const existing = completed[participantId] ?? [];
  return {
    ...completed,
    [participantId]: [...existing, bar],
  };
}

function layoutMessage(
  ctx: LayoutContext,
  state: LayoutState,
  item: IRSequenceMessage,
): LayoutState {
  const nextCount = state.messageCount + 1;
  const fromX = getParticipantX(ctx, item.from);
  const toX = getParticipantX(ctx, item.to);
  const y = state.currentY;
  const isSelf = item.from === item.to;

  const formattedLabel = ctx.autonumber
    ? item.label
      ? `${nextCount}. ${item.label}`
      : `${nextCount}.`
    : item.label;

  const points: readonly ScenePoint[] = isSelf
    ? [
        { x: fromX, y },
        { x: fromX + SELF_MESSAGE_LOOP_WIDTH, y },
        { x: fromX + SELF_MESSAGE_LOOP_WIDTH, y: y + SELF_MESSAGE_LOOP_HEIGHT },
        { x: fromX, y: y + SELF_MESSAGE_LOOP_HEIGHT },
      ]
    : [
        { x: fromX, y },
        { x: toX, y },
      ];

  const labelPosition: ScenePoint = isSelf
    ? { x: fromX + SELF_MESSAGE_LOOP_WIDTH + 8, y: y + SELF_MESSAGE_LOOP_HEIGHT / 2 }
    : { x: (fromX + toX) / 2, y: y - 10 };

  const connector: SceneConnector = {
    id: `msg-${nextCount}`,
    fromId: item.from,
    toId: item.to,
    kind: 'sequence-message',
    points,
    label: formattedLabel || undefined,
    labelPosition,
    dashed: item.dashed,
    endMarker: item.dashed ? 'open-arrow' : 'solid-arrow',
    metadata: {
      selfMessage: isSelf,
      ...(ctx.autonumber ? { messageNumber: nextCount } : {}),
    },
    sourceLine: item.sourceLine,
    sourceColumn: item.sourceColumn,
  };

  return {
    ...state,
    currentY: y + (isSelf ? SELF_MESSAGE_ROW_HEIGHT : MESSAGE_ROW_HEIGHT),
    lastEventY: isSelf ? y + SELF_MESSAGE_LOOP_HEIGHT : y,
    messageCount: nextCount,
    connectors: [...state.connectors, connector],
  };
}

function layoutNote(
  ctx: LayoutContext,
  state: LayoutState,
  item: IRSequenceNote,
): LayoutState {
  const noteIndex = state.nextNoteId;
  const textWidth = measureNoteWidth(item.text);
  const y = state.currentY;
  const targetXs = item.targets.map((target) => getParticipantX(ctx, target));
  const anchorX = targetXs[0] ?? ctx.allColumnXs[0] ?? CANVAS_PADDING_X;

  let x: number;
  let width: number;

  if (item.position === 'left of') {
    width = textWidth;
    x = anchorX - NOTE_SIDE_OFFSET - width;
  } else if (item.position === 'right of') {
    width = textWidth;
    x = anchorX + NOTE_SIDE_OFFSET;
  } else {
    const minTX = targetXs.length > 0 ? Math.min(...targetXs) : anchorX;
    const maxTX = targetXs.length > 0 ? Math.max(...targetXs) : anchorX;
    width =
      targetXs.length > 1
        ? Math.max(textWidth, maxTX - minTX + NOTE_MULTI_SPAN_PAD)
        : textWidth;
    const centerX = (minTX + maxTX) / 2;
    x = centerX - width / 2;
  }

  const shape: SceneShape = {
    id: `note-${noteIndex}`,
    kind: 'note',
    label: item.text,
    x,
    y,
    width,
    height: NOTE_HEIGHT,
    metadata: {
      position: item.position,
      targets: item.targets,
    },
    sourceLine: item.sourceLine,
    sourceColumn: item.sourceColumn,
  };

  return {
    ...state,
    currentY: y + NOTE_HEIGHT + NOTE_ROW_GAP,
    lastEventY: y + NOTE_HEIGHT,
    nextNoteId: noteIndex + 1,
    shapes: [...state.shapes, shape],
  };
}

function closeBranchLocalActivations(
  branchOpen: OpenActivationMap,
  baseOpen: OpenActivationMap,
  completed: CompletedActivationMap,
  branchEndY: number,
): CompletedActivationMap {
  let nextCompleted = completed;

  for (const [participantId, stack] of Object.entries(branchOpen)) {
    const baseLen = (baseOpen[participantId] ?? []).length;
    if (stack.length > baseLen) {
      const localEntries = stack.slice(baseLen);
      for (const entry of localEntries) {
        const endY = Math.max(branchEndY, entry.startY + ACTIVATION_MIN_HEIGHT);
        nextCompleted = appendCompletedActivation(nextCompleted, participantId, {
          startY: entry.startY,
          endY,
          depth: entry.depth,
          sourceLine: entry.sourceLine,
        });
      }
    }
  }

  return nextCompleted;
}

function layoutFragment(
  ctx: LayoutContext,
  state: LayoutState,
  fragment: IRSequenceFragment,
): LayoutState {
  const fragmentId = state.nextFragmentId;
  const startY = state.currentY;
  const baseOpen = state.openActivations;

  let cursorY = startY + FRAGMENT_HEADER_HEIGHT;
  let messageCount = state.messageCount;
  let nextNoteId = state.nextNoteId;
  let nextFragmentId = fragmentId + 1;
  let completedActivations = state.completedActivations;

  const dividers: SceneContainerDivider[] = [];
  const childShapes: SceneShape[] = [];
  const childConnectors: SceneConnector[] = [];
  const childContainers: SceneContainer[] = [];

  for (let i = 0; i < fragment.branches.length; i++) {
    const branch = fragment.branches[i];
    if (i > 0) {
      dividers.push({
        y: cursorY,
        label: branch.label || undefined,
      });
      cursorY += FRAGMENT_DIVIDER_HEIGHT;
    }

    const branchStartY = cursorY;
    const branchInitial: LayoutState = {
      currentY: branchStartY,
      messageCount,
      nextNoteId,
      nextFragmentId,
      openActivations: baseOpen,
      completedActivations,
      shapes: [],
      connectors: [],
      containers: [],
    };

    const branchResult = layoutItems(ctx, branch.items, branchInitial);
    const branchEndY =
      branch.items.length === 0
        ? branchStartY + FRAGMENT_EMPTY_BRANCH_HEIGHT
        : Math.max(branchResult.currentY, branchStartY + FRAGMENT_EMPTY_BRANCH_HEIGHT);

    completedActivations = closeBranchLocalActivations(
      branchResult.openActivations,
      baseOpen,
      branchResult.completedActivations,
      branchEndY,
    );

    cursorY = branchEndY;
    messageCount = branchResult.messageCount;
    nextNoteId = branchResult.nextNoteId;
    nextFragmentId = branchResult.nextFragmentId;

    childShapes.push(...branchResult.shapes);
    childConnectors.push(...branchResult.connectors);
    childContainers.push(...branchResult.containers);
  }

  const endY = cursorY + FRAGMENT_PADDING_BOTTOM;

  // Compute enclosing horizontal bounds from referenced lifelines, child shapes, connectors, and child containers
  const referencedIds = collectReferencedParticipantIds([fragment]);
  const referencedXs =
    referencedIds.length > 0
      ? referencedIds.map((id) => getParticipantX(ctx, id))
      : ctx.allColumnXs.length > 0
        ? ctx.allColumnXs
        : [CANVAS_PADDING_X + PARTICIPANT_MIN_WIDTH / 2];

  const minBounds: number[] = [
    ...referencedXs.map((x) => x - FRAGMENT_LEFT_PAD),
    ...childShapes.map((s) => s.x - FRAGMENT_NESTING_MARGIN),
    ...childConnectors.flatMap((c) => c.points.map((p) => p.x - FRAGMENT_LEFT_PAD)),
    ...childContainers.map((c) => c.x - FRAGMENT_NESTING_MARGIN),
  ];

  const maxBounds: number[] = [
    ...referencedXs.map((x) => x + FRAGMENT_RIGHT_PAD),
    ...childShapes.map((s) => s.x + s.width + FRAGMENT_NESTING_MARGIN),
    ...childConnectors.flatMap((c) => c.points.map((p) => p.x + FRAGMENT_RIGHT_PAD)),
    ...childContainers.map((c) => c.x + c.width + FRAGMENT_NESTING_MARGIN),
  ];

  const x = Math.min(...minBounds);
  const maxX = Math.max(...maxBounds);
  const width = Math.max(PARTICIPANT_MIN_WIDTH, maxX - x);

  const tabWidth = Math.max(46, fragment.operator.length * 9 + 20);
  const guardLabel = fragment.branches[0]?.label ?? '';
  const resolveClearLabelX = (initialX: number, labelText: string): number => {
    const labelW = Math.ceil((labelText.length + 2) * 6.8);
    let candidateX = initialX;
    for (let iter = 0; iter < ctx.allColumnXs.length; iter += 1) {
      const blocker = ctx.allColumnXs.find(
        (cx) => candidateX < cx + 16 && candidateX + labelW > cx - 10,
      );
      if (blocker === undefined) break;
      candidateX = blocker + 18;
    }
    return candidateX;
  };
  const guardLabelX = guardLabel
    ? resolveClearLabelX(x + tabWidth + 10, guardLabel)
    : x + tabWidth + 10;
  const dividerLabelXs = dividers.map((div) =>
    div.label ? resolveClearLabelX(x + 12, div.label) : x + 12,
  );

  const container: SceneContainer = {
    id: `fragment-${fragmentId}`,
    kind: fragment.operator,
    label: guardLabel,
    x,
    y: startY,
    width,
    height: endY - startY,
    dashed: false,
    dividers: dividers.length > 0 ? dividers : undefined,
    metadata: {
      operator: fragment.operator,
      branchLabels: fragment.branches.map((b) => b.label),
      guardLabelX,
      dividerLabelXs,
    },
    sourceLine: fragment.sourceLine,
    sourceColumn: fragment.sourceColumn,
  };

  return {
    currentY: endY + FRAGMENT_ROW_GAP,
    lastEventY: endY,
    messageCount,
    nextNoteId,
    nextFragmentId,
    openActivations: baseOpen,
    completedActivations,
    shapes: [...state.shapes, ...childShapes],
    connectors: [...state.connectors, ...childConnectors],
    // Parent container placed before child containers so SVG renders outer frame behind inner frames
    containers: [...state.containers, container, ...childContainers],
  };
}

function stepLayoutItem(
  ctx: LayoutContext,
  state: LayoutState,
  item: IRSequenceItem,
): LayoutState {
  switch (item.kind) {
    case 'message':
      return layoutMessage(ctx, state, item);

    case 'activate': {
      const stack = state.openActivations[item.participant] ?? [];
      const nextEntry: OpenActivation = {
        startY: state.currentY,
        depth: stack.length + 1,
        sourceLine: item.sourceLine,
      };
      return {
        ...state,
        openActivations: {
          ...state.openActivations,
          [item.participant]: [...stack, nextEntry],
        },
      };
    }

    case 'deactivate': {
      const stack = state.openActivations[item.participant] ?? [];
      if (stack.length === 0) {
        return state;
      }
      const top = stack[stack.length - 1];
      const anchorEndY =
        state.lastEventY !== undefined ? state.lastEventY + 8 : state.currentY;
      const endY = Math.max(anchorEndY, top.startY + ACTIVATION_MIN_HEIGHT);
      const nextCompleted = appendCompletedActivation(
        state.completedActivations,
        item.participant,
        {
          startY: top.startY,
          endY,
          depth: top.depth,
          sourceLine: top.sourceLine,
        },
      );
      return {
        ...state,
        currentY: Math.max(state.currentY, endY),
        openActivations: {
          ...state.openActivations,
          [item.participant]: stack.slice(0, -1),
        },
        completedActivations: nextCompleted,
      };
    }

    case 'note':
      return layoutNote(ctx, state, item);

    case 'fragment':
      return layoutFragment(ctx, state, item);
  }
}

function layoutItems(
  ctx: LayoutContext,
  items: readonly IRSequenceItem[],
  initial: LayoutState,
): LayoutState {
  return reduce<IRSequenceItem, LayoutState>(
    (acc, item) => stepLayoutItem(ctx, acc, item),
    initial,
  )(items);
}

function closeRemainingActivations(
  openActivations: OpenActivationMap,
  completed: CompletedActivationMap,
  bottomY: number,
): CompletedActivationMap {
  let nextCompleted = completed;

  for (const [participantId, stack] of Object.entries(openActivations)) {
    for (const entry of stack) {
      nextCompleted = appendCompletedActivation(nextCompleted, participantId, {
        startY: entry.startY,
        endY: Math.max(bottomY, entry.startY + ACTIVATION_MIN_HEIGHT),
        depth: entry.depth,
        sourceLine: entry.sourceLine,
      });
    }
  }

  return nextCompleted;
}

function findActiveBarEdgeX(
  lifeline: SceneLifeline | undefined,
  y: number,
  side: 'left' | 'right',
): number | undefined {
  if (!lifeline || lifeline.activations.length === 0) return undefined;
  let deepest: SceneActivationBar | undefined;
  for (const bar of lifeline.activations) {
    if (y >= bar.startY && y <= bar.endY) {
      if (!deepest || bar.depth >= deepest.depth) {
        deepest = bar;
      }
    }
  }
  if (!deepest) return undefined;
  const offsetX = (deepest.depth - 1) * ACTIVATION_DEPTH_OFFSET;
  return side === 'right'
    ? lifeline.x + ACTIVATION_BAR_HALF_WIDTH + offsetX
    : lifeline.x - ACTIVATION_BAR_HALF_WIDTH + offsetX;
}

function snapConnectorsToActivationEdges(
  connectors: readonly SceneConnector[],
  lifelines: readonly SceneLifeline[],
): readonly SceneConnector[] {
  const lifelineById = new Map<string, SceneLifeline>(
    lifelines.map((l) => [l.participantId, l]),
  );

  return connectors.map((conn) => {
    if (conn.points.length < 2) return conn;
    const fromLife = lifelineById.get(conn.fromId);
    const toLife = lifelineById.get(conn.toId);

    if (conn.metadata?.selfMessage && conn.points.length === 4) {
      const [p0, p1, p2, p3] = conn.points;
      const edgeX = findActiveBarEdgeX(fromLife, p0.y, 'right');
      if (edgeX === undefined) return conn;
      const dx = edgeX - p0.x;
      return {
        ...conn,
        points: [
          { x: edgeX, y: p0.y },
          { x: p1.x + dx, y: p1.y },
          { x: p2.x + dx, y: p2.y },
          { x: edgeX, y: p3.y },
        ],
        ...(conn.labelPosition
          ? { labelPosition: { x: conn.labelPosition.x + dx, y: conn.labelPosition.y } }
          : {}),
      };
    }

    const p0 = conn.points[0];
    const p1 = conn.points[conn.points.length - 1];
    const goingRight = p1.x >= p0.x;
    const snappedStartX =
      findActiveBarEdgeX(fromLife, p0.y, goingRight ? 'right' : 'left') ?? p0.x;
    const snappedEndX =
      findActiveBarEdgeX(toLife, p1.y, goingRight ? 'left' : 'right') ?? p1.x;

    if (snappedStartX === p0.x && snappedEndX === p1.x) {
      return conn;
    }

    const nextPoints = conn.points.map((pt, idx) => {
      if (idx === 0) return { x: snappedStartX, y: pt.y };
      if (idx === conn.points.length - 1) return { x: snappedEndX, y: pt.y };
      return pt;
    });

    return {
      ...conn,
      points: nextPoints,
      ...(conn.labelPosition
        ? {
            labelPosition: {
              x: (snappedStartX + snappedEndX) / 2,
              y: conn.labelPosition.y,
            },
          }
        : {}),
    };
  });
}

function shiftSceneX(
  shiftX: number,
  lifelines: readonly SceneLifeline[],
  shapes: readonly SceneShape[],
  connectors: readonly SceneConnector[],
  containers: readonly SceneContainer[],
): {
  readonly lifelines: readonly SceneLifeline[];
  readonly shapes: readonly SceneShape[];
  readonly connectors: readonly SceneConnector[];
  readonly containers: readonly SceneContainer[];
} {
  if (shiftX === 0) {
    return { lifelines, shapes, connectors, containers };
  }

  return {
    lifelines: lifelines.map((l) => ({ ...l, x: l.x + shiftX })),
    shapes: shapes.map((s) => ({ ...s, x: s.x + shiftX })),
    connectors: connectors.map((c) => ({
      ...c,
      points: c.points.map((p) => ({ x: p.x + shiftX, y: p.y })),
      labelPosition: c.labelPosition
        ? { x: c.labelPosition.x + shiftX, y: c.labelPosition.y }
        : undefined,
    })),
    containers: containers.map((c) => {
      const meta = c.metadata;
      const shiftedMeta = meta
        ? {
            ...meta,
            ...(typeof meta.guardLabelX === 'number'
              ? { guardLabelX: meta.guardLabelX + shiftX }
              : {}),
            ...(Array.isArray(meta.dividerLabelXs)
              ? {
                  dividerLabelXs: (meta.dividerLabelXs as readonly number[]).map(
                    (dx) => dx + shiftX,
                  ),
                }
              : {}),
          }
        : undefined;
      return {
        ...c,
        x: c.x + shiftX,
        ...(shiftedMeta ? { metadata: shiftedMeta } : {}),
      };
    }),
  };
}

/**
 * Pure FP Sequence Timeline Layout Engine: `(ir: DiagramIR) => SceneGraph`.
 *
 * Computes participant columns (`SceneLifeline` + nested `SceneActivationBar`),
 * sequential message arrows (`SceneConnector` with dashed/self-message/autonumber),
 * note boxes (`SceneShape`), and nested fragment frames (`SceneContainer` with dividers),
 * preserving `sourceLine` / `sourceColumn` on every primitive for click-to-code.
 */
export function layoutSequenceDiagram(ir: DiagramIR): SceneGraph {
  const items = ir.sequenceItems ?? [];
  const columns = resolveParticipantColumns(ir.nodes, items);

  if (columns.length === 0 && items.length === 0) {
    return {
      width: 320,
      height: 180,
      theme: ir.theme,
      shapes: [],
      connectors: [],
      containers: [],
      lifelines: [],
    };
  }

  const topY = CANVAS_PADDING_TOP + PARTICIPANT_HEADER_HEIGHT;
  const timelineStartY = topY + TIMELINE_START_GAP;

  const columnById = new Map<string, ParticipantColumn>(
    columns.map((col) => [col.id, col]),
  );

  const ctx: LayoutContext = {
    autonumber: Boolean(ir.autonumber),
    columnById,
    allColumnXs: columns.map((c) => c.x),
  };

  const initialState: LayoutState = {
    currentY: timelineStartY,
    messageCount: 0,
    nextNoteId: 1,
    nextFragmentId: 1,
    openActivations: {},
    completedActivations: {},
    shapes: [],
    connectors: [],
    containers: [],
  };

  const finalState = layoutItems(ctx, items, initialState);
  const bottomY = Math.max(timelineStartY + 60, finalState.currentY + 24);
  const allActivations = closeRemainingActivations(
    finalState.openActivations,
    finalState.completedActivations,
    bottomY,
  );

  const rawLifelines: readonly SceneLifeline[] = columns.map((col) => ({
    id: `lifeline-${col.id}`,
    participantId: col.id,
    label: col.label,
    role: col.role,
    x: col.x,
    topY,
    bottomY,
    activations: [...(allActivations[col.id] ?? [])].sort(
      (a, b) => a.startY - b.startY || a.depth - b.depth,
    ),
    sourceLine: col.sourceLine,
    sourceColumn: col.sourceColumn,
  }));

  const snappedConnectors = snapConnectorsToActivationEdges(
    finalState.connectors,
    rawLifelines,
  );

  const minCandidates: number[] = [
    ...columns.map((col) => col.x - col.width / 2),
    ...finalState.shapes.map((s) => s.x),
    ...snappedConnectors.flatMap((c) => c.points.map((p) => p.x)),
    ...finalState.containers.map((c) => c.x),
  ];

  const minX = minCandidates.length > 0 ? Math.min(...minCandidates) : CANVAS_PADDING_X;
  const shiftX = minX < CANVAS_PADDING_X ? CANVAS_PADDING_X - minX : 0;

  const shifted = shiftSceneX(
    shiftX,
    rawLifelines,
    finalState.shapes,
    snappedConnectors,
    finalState.containers,
  );

  const maxCandidates: number[] = [
    ...columns.map((col) => col.x + shiftX + col.width / 2),
    ...shifted.shapes.map((s) => s.x + s.width),
    ...shifted.connectors.flatMap((c) => c.points.map((p) => p.x)),
    ...shifted.containers.map((c) => c.x + c.width),
  ];

  const maxX = maxCandidates.length > 0 ? Math.max(...maxCandidates) : 320;

  return {
    width: Math.ceil(maxX + CANVAS_PADDING_X),
    height: Math.ceil(bottomY + CANVAS_PADDING_BOTTOM),
    theme: ir.theme,
    shapes: shifted.shapes,
    connectors: shifted.connectors,
    containers: shifted.containers,
    lifelines: shifted.lifelines,
  };
}
