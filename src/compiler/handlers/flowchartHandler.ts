import type {
  CompilerDiagnostic,
  HandlerContext,
  HandlerOutput,
  IRGroup,
  IREdge,
  IRNode,
  LogicFact,
  SymbolEntry,
  EMPTY_HANDLER_OUTPUT,
} from '../core/ast';
import { fact } from '../logic/logicEngine';
import { checkDomain, map, pipe, reduce } from '../fp/combinators';

const FLOWCHART_DIAGRAM: 'flowchart' = 'flowchart';

const mergeHandlerOutputs = (
  outputs: readonly HandlerOutput[],
): HandlerOutput =>
  reduce(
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

const makeFact = (
  predicate: string,
  args: readonly string[],
  line?: number,
  column?: number,
): LogicFact =>
  fact(predicate, args, line, column);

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
  parentId,
  ...(style ? { style } : {}),
  sourceLine: line,
  sourceColumn: column,
});

export function handleFlowchartStatement(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.nodeDecl()) {
    return handleNodeDecl(ctx.nodeDecl(), handlerCtx);
  }
  if (ctx.groupDecl()) {
    return handleGroupDecl(ctx.groupDecl(), handlerCtx);
  }
  if (ctx.flowEdge()) {
    return handleFlowEdge(ctx.flowEdge(), handlerCtx);
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleNodeDecl(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = ctx.start?.line ?? 1;
  const column = ctx.start?.charPositionInLine ?? 0;
  const diagnostics = checkDomain(
    [FLOWCHART_DIAGRAM],
    'node',
    line,
    column,
  )(handlerCtx.diagramType);

  const kind = ctx._kind?.text ?? 'step';
  const name = ctx._name!.text!;
  const label = cleanStr(ctx._label?.text) || name;
  const style = parseStyleAnnotation(ctx.styleAnnotation());

  const node: IRNode = makeNode(
    name,
    label,
    kind,
    line,
    column + 1,
    style,
  );

  const symbol: SymbolEntry = makeSymbol(
    name,
    'FlowNode',
    line,
    column + 1,
    handlerCtx.currentScope,
  );

  const facts: LogicFact[] = [
    makeFact('node', [name, kind], line, column + 1),
    makeFact('contains', [handlerCtx.currentScope, name], line, column + 1),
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
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = ctx.start?.line ?? 1;
  const column = ctx.start?.charPositionInLine ?? 0;
  const diagnostics = checkDomain(
    [FLOWCHART_DIAGRAM],
    'database',
    line,
    column,
  )(handlerCtx.diagramType);

  const name = ctx._name!.text!;
  const label = cleanStr(ctx._label?.text) || name;
  const style = parseStyleAnnotation(ctx.styleAnnotation());

  const node: IRNode = makeNode(
    name,
    label,
    'database',
    line,
    column + 1,
    style,
  );

  const symbol: SymbolEntry = makeSymbol(
    name,
    'FlowNode',
    line,
    column + 1,
    handlerCtx.currentScope,
  );

  const facts: LogicFact[] = [
    makeFact('node', [name, 'database'], line, column + 1),
    makeFact('contains', [handlerCtx.currentScope, name], line, column + 1),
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
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = ctx.start?.line ?? 1;
  const column = ctx.start?.charPositionInLine ?? 0;
  const diagnostics = checkDomain(
    [FLOWCHART_DIAGRAM],
    'group',
    line,
    column,
  )(handlerCtx.diagramType);

  const name = ctx._name!.text!;
  const label = cleanStr(ctx._label?.text) || name;

  const group: IRGroup = {
    id: name,
    label,
    kind: 'group',
    childIds: [],
    sourceLine: line,
    sourceColumn: column + 1,
  };

  const symbol: SymbolEntry = makeSymbol(
    name,
    'Group',
    line,
    column + 1,
    handlerCtx.currentScope,
  );

  const facts: LogicFact[] = [
    makeFact('node', [name, 'group'], line, column + 1),
    makeFact('contains', [handlerCtx.currentScope, name], line, column + 1),
  ];

  const childCtx: HandlerContext = {
    ...handlerCtx,
    currentScope: name,
    parentId: name,
  };

  const innerOutput = mergeHandlerOutputs(
    pipe(
      ctx.flowInnerStatement(),
      map((stmt: any) => handleFlowInnerStatement(stmt, childCtx)),
    ),
  );

  const childIds = innerOutput.nodes.map((n) => n.id);

  return {
    nodes: [...innerOutput.nodes],
    edges: [...innerOutput.edges],
    groups: [{ ...group, childIds }, ...innerOutput.groups],
    sequenceItems: [...innerOutput.sequenceItems],
    symbols: [symbol, ...innerOutput.symbols],
    diagnostics: [...diagnostics, ...innerOutput.diagnostics],
    facts: [...facts, ...innerOutput.facts],
  };
}

export function handleFlowEdge(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = ctx.start?.line ?? 1;
  const column = ctx.start?.charPositionInLine ?? 0;
  const diagnostics = checkDomain(
    [FLOWCHART_DIAGRAM],
    'flow edge',
    line,
    column,
  )(handlerCtx.diagramType);

  const from = ctx._from_!.getText();
  const branch = ctx._branch?.text;
  const to = ctx._to!.getText();
  const label = cleanStr(ctx._label?.text);

  const edge: IREdge = {
    id: `${from}->${to}`,
    from,
    to,
    kind: branch ? 'branch' : 'transition',
    ...(label ? { label } : {}),
    ...(branch ? { branch } : {}),
    sourceLine: line,
    sourceColumn: column + 1,
  };

  const facts: LogicFact[] = [
    makeFact('edge', [from, to], line, column + 1),
  ];

  if (branch) {
    facts.push(makeFact('branchCond', [branch], line, column + 1));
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
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.flowchartStatement()) {
    return handleFlowchartStatement(ctx.flowchartStatement(), handlerCtx);
  }
  if (ctx.databaseDecl()) {
    return handleFlowDatabaseDecl(ctx.databaseDecl(), handlerCtx);
  }
  if (ctx.commonTransition()) {
    return handlerCtx.handleTransition({
      from: ctx.commonTransition()._from_!.getText(),
      to: ctx.commonTransition()._to!.getText(),
      guard: ctx.commonTransition().guard?.getText(),
      label: cleanStr(ctx.commonTransition().label?.text),
      action: cleanStr(ctx.commonTransition().action?.text),
      line: ctx.start?.line ?? 1,
      column: ctx.start?.charPositionInLine ?? 0,
    });
  }
  return EMPTY_HANDLER_OUTPUT;
}

function parseStyleAnnotation(
  ctx: any,
): Readonly<Record<string, string>> | undefined {
  if (!ctx) return undefined;
  const props = ctx.styleProp();
  if (!props || props.length === 0) return undefined;
  const style: Record<string, string> = {};
  for (const prop of props) {
    const key = prop._prop?.text ?? '';
    const val = cleanStr(prop._val?.text);
    if (key && val !== undefined) style[key] = val;
  }
  return style;
}

export function handleFlowchartHandler(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  return mergeHandlerOutputs(
    pipe(
      ctx.flowchartStatement(),
      map((stmt: any) => handleFlowchartStatement(stmt, handlerCtx)),
    ),
  );
}
