import type {
  CompilerDiagnostic,
  HandlerContext,
  HandlerOutput,
  IRGroup,
  IREdge,
  IRNode,
  IRStateAction,
  LogicFact,
  SymbolEntry,
} from '../core/ast';
import { EMPTY_HANDLER_OUTPUT } from '../core/ast';
import { fact } from '../logic/logicEngine';

const STATE_DIAGRAM: 'state' = 'state';

const mergeHandlerOutputs = (
  outputs: readonly HandlerOutput[],
): HandlerOutput =>
  outputs.reduce(
    (acc, out) => ({
      nodes: [...acc.nodes, ...out.nodes],
      edges: [...acc.edges, ...out.edges],
      groups: [...acc.groups, ...out.groups],
      sequenceItems: [...acc.sequenceItems, ...out.sequenceItems],
      symbols: [...acc.symbols, ...out.symbols],
      diagnostics: [...acc.diagnostics, ...out.diagnostics],
      facts: [...acc.facts, ...out.facts],
    }),
    {
      nodes: [],
      edges: [],
      groups: [],
      sequenceItems: [],
      symbols: [],
      diagnostics: [],
      facts: [],
    },
  );

const cleanStr = (raw?: string | null): string =>
  raw ? raw.replace(/^"|"$/g, '') : '';

const colOf = (ctx: any): number => (ctx.start?.charPositionInLine ?? 0) + 1;
const lineOf = (ctx: any): number => ctx.start?.line ?? 1;

const makeSymbol = (
  name: string,
  kind: string,
  line: number,
  column: number,
  scope: string,
  metadata?: Record<string, unknown>,
): SymbolEntry => ({
  name,
  kind,
  scope,
  line,
  column,
  ...(metadata ? { metadata } : {}),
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
  parentId?: string,
  actions?: readonly IRStateAction[],
  metadata?: Record<string, unknown>,
): IRNode => ({
  id,
  label,
  kind,
  parentId,
  ...(actions ? { actions } : {}),
  ...(metadata ? { metadata } : {}),
  sourceLine: line,
  sourceColumn: column,
});

export function handleStateStatement(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  return handleStateDecl(ctx.stateStatement(), handlerCtx);
}

export function handleStateDecl(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain(
    [STATE_DIAGRAM],
    'state declaration',
    line,
    column,
  )(handlerCtx.diagramType);

  const modifier = ctx._modifier?.text;
  const name = ctx._name!.text!;
  const alias = cleanStr(ctx._alias?.text);
  const label = alias || name;

  const kind = modifier === 'initial' ? 'initial-state' : 'state';

  const node = makeNode(
    name,
    label,
    kind,
    line,
    column,
    undefined,
    [{ kind: 'entry', trigger: 'entry', text: label, sourceLine: line, sourceColumn: column }],
    {},
  );

  const metadata: Record<string, unknown> = {};
  if (modifier === 'initial') {
    metadata.isInitial = true;
  } else if (modifier === 'final') {
    metadata.isFinal = true;
  }

  const symbol: SymbolEntry = makeSymbol(
    name,
    kind,
    line,
    column,
    handlerCtx.currentScope,
    metadata,
  );

  const facts: LogicFact[] = [
    makeFact('node', [name, kind], line, column),
    makeFact('contains', [handlerCtx.currentScope, name], line, column),
  ];

  if (modifier === 'initial') {
    facts.push(makeFact('initial', [name], line, column));
  } else if (modifier === 'final') {
    facts.push(makeFact('final', [name], line, column));
  }

  let bodyOutput: HandlerOutput = EMPTY_HANDLER_OUTPUT;
  if (ctx.stateBlockBody()) {
    bodyOutput = mergeHandlerOutputs(
      ctx.stateBlockBody().stateInner().map((inner: any) =>
        handleStateInner(inner, handlerCtx),
      ),
    );
  } else if (ctx.stateInnerStatement()) {
    bodyOutput = mergeHandlerOutputs(
      [ctx.stateInnerStatement()].map((inner: any) =>
        handleStateInnerStatement(inner, handlerCtx),
      ),
    );
  }

  return {
    nodes: [node, ...bodyOutput.nodes],
    edges: [...bodyOutput.edges],
    groups: [...bodyOutput.groups],
    sequenceItems: [...bodyOutput.sequenceItems],
    symbols: [symbol, ...bodyOutput.symbols],
    diagnostics: [...diagnostics, ...bodyOutput.diagnostics],
    facts: [...facts, ...bodyOutput.facts],
  };
}

export function handleCompositeDecl(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain(
    [STATE_DIAGRAM],
    'composite state',
    line,
    column,
  )(handlerCtx.diagramType);

  const name = ctx._name!.text!;
  const alias = cleanStr(ctx._alias?.text);
  const label = alias || name;

  const symbol: SymbolEntry = makeSymbol(
    name,
    'CompositeState',
    line,
    column,
    handlerCtx.currentScope,
  );

  const group: IRGroup = {
    id: name,
    label,
    kind: 'composite',
    childIds: [],
    sourceLine: line,
    sourceColumn: column,
  };

  const facts: LogicFact[] = [
    makeFact('node', [name, 'CompositeState'], line, column),
    makeFact('contains', [handlerCtx.currentScope, name], line, column),
  ];

  const childCtx: HandlerContext = {
    ...handlerCtx,
    currentScope: name,
    parentId: name,
  };

  const innerOutput = mergeHandlerOutputs(
    ctx.stateInnerStatement().map((stmt: any) =>
      handleStateInnerStatement(stmt, childCtx),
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

export function handlePseudoDecl(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain(
    [STATE_DIAGRAM],
    'pseudo-state',
    line,
    column,
  )(handlerCtx.diagramType);

  const kind = ctx._kind?.text ?? 'choice';
  const name = ctx._name!.text!;
  const label = kind === 'history' ? 'H' : name;

  const node = makeNode(name, label, kind, line, column);

  const symbol: SymbolEntry = makeSymbol(
    name,
    `PseudoState(${kind})`,
    line,
    column,
    handlerCtx.currentScope,
  );

  const facts: LogicFact[] = [
    makeFact('node', [name, kind], line, column),
    makeFact('contains', [handlerCtx.currentScope, name], line, column),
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

export function handleStateInner(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.noteStatement()) {
    return handlerCtx.handleNote({
      position: ctx.noteStatement().notePosition().getText().replace('of', ' of ') as any,
      targets: ctx.noteStatement().ID().map((t: any) => t.getText()),
      text: cleanStr(ctx.noteStatement().STRING().getText()),
      line: lineOf(ctx),
      column: colOf(ctx),
    });
  }

  const phase = ctx._phase?.text;
  const action = cleanStr(ctx._action?.getText());
  const line = lineOf(ctx);
  const column = colOf(ctx);

  const metadata: Record<string, unknown> = {};
  if (phase) metadata[phase] = action;

  return {
    nodes: [],
    edges: [],
    groups: [],
    sequenceItems: [],
    symbols: [],
    diagnostics: [],
    facts: [makeFact('stateAction', [phase ?? '', action], line, column)],
  };
}

export function handleStateInnerStatement(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.stateStatement()) {
    return handleStateStatement(ctx.stateStatement(), handlerCtx);
  }
  if (ctx.commonTransition()) {
    return handlerCtx.handleTransition({
      from: ctx.commonTransition()._from_!.getText(),
      to: ctx.commonTransition()._to!.getText(),
      guard: ctx.commonTransition().guard?.getText(),
      label: cleanStr(ctx.commonTransition().label?.getText()),
      action: cleanStr(ctx.commonTransition().action?.getText()),
      line: lineOf(ctx),
      column: colOf(ctx),
    });
  }
  if (ctx.noteStatement()) {
    return handlerCtx.handleNote({
      position: ctx.noteStatement().notePosition().getText().replace('of', ' of ') as any,
      targets: ctx.noteStatement().ID().map((t: any) => t.getText()),
      text: cleanStr(ctx.noteStatement().STRING().getText()),
      line: lineOf(ctx),
      column: colOf(ctx),
    });
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleStateHandler(
  ctx: any,
  handlerCtx: HandlerContext,
): HandlerOutput {
  return mergeHandlerOutputs(
    ctx.stateStatement().map((stmt: any) =>
      handleStateStatement(stmt, handlerCtx),
    ),
  );
}

import { checkDomain } from '../fp/combinators';
