import type {
  HandlerContext,
  HandlerOutput,
  IREdge,
  IRGroup,
  IRNode,
  LogicFact,
  SymbolEntry,
} from '../core/ast';
import { EMPTY_HANDLER_OUTPUT } from '../core/ast';
import type {
  DatabaseDeclContext,
  FlowchartStatementContext,
  FlowEdgeContext,
  FlowInnerStatementContext,
  GroupDeclContext,
  NodeDeclContext,
  StyleAnnotationContext,
} from '../../generated/DiagramDSLParser';
import { checkDomain, map, pipe, reduce } from '../fp/combinators';
import { fact } from '../logic/logicEngine';

const FLOWCHART_DIAGRAM = 'flowchart' as const;

const mergeHandlerOutputs = (
  outputs: readonly HandlerOutput[],
): HandlerOutput =>
  reduce<HandlerOutput, HandlerOutput>(
    (acc, out) => ({
      nodes: [...acc.nodes, ...out.nodes],
      edges: [...acc.edges, ...out.edges],
      groups: [...acc.groups, ...out.groups],
      sequenceItems: [...acc.sequenceItems, ...out.sequenceItems],
      symbols: [...acc.symbols, ...out.symbols],
      diagnostics: [...acc.diagnostics, ...out.diagnostics],
      facts: [...acc.facts, ...out.facts],
    }),
    EMPTY_HANDLER_OUTPUT,
  )(outputs);

const cleanStr = (raw?: string | null): string =>
  raw ? raw.replace(/^"|"$/g, '') : '';

const lineOf = (ctx: { readonly start?: { readonly line: number } | null }): number =>
  ctx.start?.line ?? 1;

const colOf = (ctx: { readonly start?: { readonly column: number } | null }): number =>
  (ctx.start?.column ?? 0) + 1;

const makeSymbol = (
  name: string,
  kind: string,
  line: number,
  column: number,
  scope: string,
): SymbolEntry => ({
  name,
  kind,
  scope,
  line,
  column,
});

const makeNode = (
  id: string,
  label: string,
  kind: string,
  line: number,
  column: number,
  style?: Readonly<Record<string, string>>,
  parentId?: string,
): IRNode => ({
  id,
  label,
  kind,
  ...(parentId ? { parentId } : {}),
  ...(style ? { style } : {}),
  sourceLine: line,
  sourceColumn: column,
});

function parseStyleAnnotation(
  ctx: StyleAnnotationContext | null,
): Readonly<Record<string, string>> | undefined {
  if (!ctx) return undefined;
  const props = ctx.styleProp();
  if (!props || props.length === 0) return undefined;

  const style = reduce<typeof props[number], Record<string, string>>(
    (acc, prop) => {
      const key = prop._prop?.text ?? '';
      const val = cleanStr(prop._val?.text);
      return key ? { ...acc, [key]: val } : acc;
    },
    {},
  )(props);

  return Object.keys(style).length > 0 ? style : undefined;
}

export function handleFlowchartStatement(
  ctx: FlowchartStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.nodeDecl()) {
    return handleNodeDecl(ctx.nodeDecl()!, handlerCtx);
  }
  if (ctx.groupDecl()) {
    return handleGroupDecl(ctx.groupDecl()!, handlerCtx);
  }
  if (ctx.flowEdge()) {
    return handleFlowEdge(ctx.flowEdge()!, handlerCtx);
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleNodeDecl(
  ctx: NodeDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([FLOWCHART_DIAGRAM])(
    handlerCtx.diagramType,
    'node',
    line,
    column,
  );

  const kind = ctx._kind?.text ?? 'step';
  const name = ctx._name?.text ?? '';
  const label = cleanStr(ctx._label?.text) || name;
  const style = parseStyleAnnotation(ctx.styleAnnotation());

  const node = makeNode(
    name,
    label,
    kind,
    line,
    column,
    style,
    handlerCtx.parentId,
  );

  const symbol = makeSymbol(
    name,
    'FlowNode',
    line,
    column,
    handlerCtx.currentScope,
  );

  const containerScope = handlerCtx.parentId ?? handlerCtx.currentScope;
  const facts: LogicFact[] = [
    fact('node', [name, kind], line, column),
    fact('contains', [containerScope, name], line, column),
  ];

  return {
    nodes: [node],
    edges: [],
    groups: [],
    sequenceItems: [],
    symbols: [symbol],
    diagnostics,
    facts,
  };
}

export function handleFlowDatabaseDecl(
  ctx: DatabaseDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([FLOWCHART_DIAGRAM])(
    handlerCtx.diagramType,
    'database',
    line,
    column,
  );

  const name = ctx._name?.text ?? '';
  const label = cleanStr(ctx._label?.text) || name;
  const style = parseStyleAnnotation(ctx.styleAnnotation());

  const node = makeNode(
    name,
    label,
    'database',
    line,
    column,
    style,
    handlerCtx.parentId,
  );

  const symbol = makeSymbol(
    name,
    'FlowNode',
    line,
    column,
    handlerCtx.currentScope,
  );

  const containerScope = handlerCtx.parentId ?? handlerCtx.currentScope;
  const facts: LogicFact[] = [
    fact('node', [name, 'database'], line, column),
    fact('contains', [containerScope, name], line, column),
  ];

  return {
    nodes: [node],
    edges: [],
    groups: [],
    sequenceItems: [],
    symbols: [symbol],
    diagnostics,
    facts,
  };
}

export function handleGroupDecl(
  ctx: GroupDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([FLOWCHART_DIAGRAM])(
    handlerCtx.diagramType,
    'group',
    line,
    column,
  );

  const name = ctx._name?.text ?? '';
  const label = cleanStr(ctx._label?.text) || name;

  const symbol = makeSymbol(
    name,
    'Group',
    line,
    column,
    handlerCtx.currentScope,
  );

  const containerScope = handlerCtx.parentId ?? handlerCtx.currentScope;
  const facts: LogicFact[] = [
    fact('node', [name, 'group'], line, column),
    fact('contains', [containerScope, name], line, column),
  ];

  const childCtx: HandlerContext = {
    ...handlerCtx,
    currentScope: name,
    parentId: name,
  };

  const innerOutput = mergeHandlerOutputs(
    pipe(
      ctx.flowInnerStatement(),
      map((stmt) => handleFlowInnerStatement(stmt, childCtx)),
    ),
  );

  const directChildNodeIds = innerOutput.nodes
    .filter((n) => n.parentId === name)
    .map((n) => n.id);
  const directChildGroupIds = innerOutput.groups
    .filter((g) => g.parentId === name)
    .map((g) => g.id);

  const group: IRGroup = {
    id: name,
    label,
    kind: 'group',
    ...(handlerCtx.parentId ? { parentId: handlerCtx.parentId } : {}),
    childIds: [...directChildNodeIds, ...directChildGroupIds],
    sourceLine: line,
    sourceColumn: column,
  };

  return {
    nodes: [...innerOutput.nodes],
    edges: [...innerOutput.edges],
    groups: [group, ...innerOutput.groups],
    sequenceItems: [...innerOutput.sequenceItems],
    symbols: [symbol, ...innerOutput.symbols],
    diagnostics: [...diagnostics, ...innerOutput.diagnostics],
    facts: [...facts, ...innerOutput.facts],
  };
}

export function handleFlowEdge(
  ctx: FlowEdgeContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([FLOWCHART_DIAGRAM])(
    handlerCtx.diagramType,
    'flow edge',
    line,
    column,
  );

  const from = ctx._from_?.text ?? '';
  const branch = ctx._branch?.text ?? '';
  const to = ctx._to?.text ?? '';
  const label = cleanStr(ctx._label?.text);

  const edge: IREdge = {
    id: `${from}-${branch || 'flow'}->${to}@${line}:${column}`,
    from,
    to,
    kind: branch ? 'branch' : 'transition',
    ...(label ? { label } : {}),
    ...(branch ? { branch } : {}),
    sourceLine: line,
    sourceColumn: column,
  };

  const facts: LogicFact[] = [
    fact('edge', [from, to], line, column),
  ];

  if (branch) {
    facts.push(
      fact('branchCond', [from, branch, String(line), String(column)], line, column),
    );
  }

  return {
    nodes: [],
    edges: [edge],
    groups: [],
    sequenceItems: [],
    symbols: [],
    diagnostics,
    facts,
  };
}

export function handleFlowInnerStatement(
  ctx: FlowInnerStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.flowchartStatement()) {
    return handleFlowchartStatement(ctx.flowchartStatement()!, handlerCtx);
  }
  if (ctx.databaseDecl()) {
    return handleFlowDatabaseDecl(ctx.databaseDecl()!, handlerCtx);
  }
  if (ctx.commonTransition()) {
    const t = ctx.commonTransition()!;
    return handlerCtx.handleTransition({
      from: t._from_?.text ?? '',
      to: t._to?.text ?? '',
      dashed: t._arrow?.text === '-->',
      guard: t._guard?.getText(),
      label: cleanStr(t._label?.text) || undefined,
      action: cleanStr(t._action?.text) || undefined,
      line: lineOf(t),
      column: colOf(t),
    });
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleFlowchartHandler(
  ctx: FlowchartStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  return handleFlowchartStatement(ctx, handlerCtx);
}
