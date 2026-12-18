import type {
  HandlerContext,
  HandlerOutput,
  IRGroup,
  IRNode,
  IRStateAction,
  LogicFact,
  SymbolEntry,
} from '../core/ast';
import { EMPTY_HANDLER_OUTPUT } from '../core/ast';
import type {
  CompositeDeclContext,
  NoteStatementContext,
  PseudoDeclContext,
  StateDeclContext,
  StateInnerContext,
  StateInnerStatementContext,
  StateStatementContext,
} from '../../generated/DiagramDSLParser';
import { checkDomain, map, pipe, reduce } from '../fp/combinators';
import { fact } from '../logic/logicEngine';

const STATE_DIAGRAM = 'state' as const;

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

const parseNotePosition = (
  ctx: NoteStatementContext,
): 'left of' | 'right of' | 'over' => {
  const raw = ctx.notePosition().getText();
  if (raw === 'leftof') return 'left of';
  if (raw === 'rightof') return 'right of';
  return 'over';
};

const emitNote = (
  noteCtx: NoteStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput =>
  handlerCtx.handleNote({
    position: parseNotePosition(noteCtx),
    targets: noteCtx.ID().map((t) => t.getText()),
    text: cleanStr(noteCtx.STRING().getText()),
    line: lineOf(noteCtx),
    column: colOf(noteCtx),
  });

const makeSymbol = (
  name: string,
  kind: string,
  line: number,
  column: number,
  scope: string,
  metadata?: Readonly<Record<string, unknown>>,
): SymbolEntry => ({
  name,
  kind,
  scope,
  line,
  column,
  ...(metadata && Object.keys(metadata).length > 0 ? { metadata } : {}),
});

const makeNode = (
  id: string,
  label: string,
  kind: string,
  line: number,
  column: number,
  parentId?: string,
  actions?: readonly IRStateAction[],
  metadata?: Readonly<Record<string, unknown>>,
): IRNode => ({
  id,
  label,
  kind,
  ...(parentId ? { parentId } : {}),
  ...(actions && actions.length > 0 ? { actions } : {}),
  ...(metadata && Object.keys(metadata).length > 0 ? { metadata } : {}),
  sourceLine: line,
  sourceColumn: column,
});

export function handleStateStatement(
  ctx: StateStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.stateDecl()) {
    return handleStateDecl(ctx.stateDecl()!, handlerCtx);
  }
  if (ctx.compositeDecl()) {
    return handleCompositeDecl(ctx.compositeDecl()!, handlerCtx);
  }
  if (ctx.pseudoDecl()) {
    return handlePseudoDecl(ctx.pseudoDecl()!, handlerCtx);
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleStateDecl(
  ctx: StateDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([STATE_DIAGRAM])(
    handlerCtx.diagramType,
    'state declaration',
    line,
    column,
  );

  const modifier = ctx._modifier?.text;
  const name = ctx._name?.text ?? '';
  const alias = cleanStr(ctx._alias?.text);
  const label = alias || name;

  const kind =
    modifier === 'initial'
      ? 'initial'
      : modifier === 'final'
        ? 'final'
        : 'state';

  const symbolKind =
    modifier === 'initial'
      ? 'InitialState'
      : modifier === 'final'
        ? 'FinalState'
        : 'State';

  const metadata: Record<string, unknown> = {};
  if (modifier === 'initial') {
    metadata.isInitial = true;
  } else if (modifier === 'final') {
    metadata.isFinal = true;
  }

  const innerItems: readonly StateInnerContext[] =
    ctx.stateBlockBody()?.stateInner() ?? [];

  const actions: readonly IRStateAction[] = innerItems
    .filter((inner) => Boolean(inner._phase && inner._action))
    .map((inner) => ({
      trigger: (inner._phase?.text ?? 'do') as IRStateAction['trigger'],
      text: cleanStr(inner._action?.text),
    }));

  const bodyOutput = mergeHandlerOutputs(
    pipe(
      innerItems,
      map((inner) => handleStateInner(inner, handlerCtx)),
    ),
  );

  const node = makeNode(
    name,
    label,
    kind,
    line,
    column,
    handlerCtx.parentId,
    actions,
    metadata,
  );

  const symbol = makeSymbol(
    name,
    symbolKind,
    line,
    column,
    handlerCtx.currentScope,
    metadata,
  );

  const containerScope = handlerCtx.parentId ?? handlerCtx.currentScope;
  const facts: LogicFact[] = [
    fact('node', [name, kind], line, column),
    fact('contains', [containerScope, name], line, column),
  ];

  if (modifier === 'initial') {
    facts.push(fact('initial', [name], line, column));
  } else if (modifier === 'final') {
    facts.push(fact('final', [name], line, column));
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
  ctx: CompositeDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([STATE_DIAGRAM])(
    handlerCtx.diagramType,
    'composite state',
    line,
    column,
  );

  const name = ctx._name?.text ?? '';
  const alias = cleanStr(ctx._alias?.text);
  const label = alias || name;

  const symbol = makeSymbol(
    name,
    'CompositeState',
    line,
    column,
    handlerCtx.currentScope,
  );

  const containerScope = handlerCtx.parentId ?? handlerCtx.currentScope;
  const facts: LogicFact[] = [
    fact('node', [name, 'CompositeState'], line, column),
    fact('contains', [containerScope, name], line, column),
  ];

  const childCtx: HandlerContext = {
    ...handlerCtx,
    currentScope: name,
    parentId: name,
  };

  const innerOutput = mergeHandlerOutputs(
    pipe(
      ctx.stateInnerStatement(),
      map((stmt) => handleStateInnerStatement(stmt, childCtx)),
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
    kind: 'composite',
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

export function handlePseudoDecl(
  ctx: PseudoDeclContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  const line = lineOf(ctx);
  const column = colOf(ctx);
  const diagnostics = checkDomain([STATE_DIAGRAM])(
    handlerCtx.diagramType,
    'pseudo-state',
    line,
    column,
  );

  const kind = ctx._kind?.text ?? 'choice';
  const name = ctx._name?.text ?? '';
  const label = kind === 'history' ? 'H' : name;

  const node = makeNode(name, label, kind, line, column, handlerCtx.parentId);

  const symbol = makeSymbol(
    name,
    `PseudoState(${kind})`,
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

export function handleStateInner(
  ctx: StateInnerContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.noteStatement()) {
    return emitNote(ctx.noteStatement()!, handlerCtx);
  }

  const phase = ctx._phase?.text ?? '';
  const action = cleanStr(ctx._action?.text);
  const line = lineOf(ctx);
  const column = colOf(ctx);

  return {
    nodes: [],
    edges: [],
    groups: [],
    sequenceItems: [],
    symbols: [],
    diagnostics: [],
    facts: phase ? [fact('stateAction', [phase, action], line, column)] : [],
  };
}

export function handleStateInnerStatement(
  ctx: StateInnerStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  if (ctx.stateStatement()) {
    return handleStateStatement(ctx.stateStatement()!, handlerCtx);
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
  if (ctx.noteStatement()) {
    return emitNote(ctx.noteStatement()!, handlerCtx);
  }
  return EMPTY_HANDLER_OUTPUT;
}

export function handleStateHandler(
  ctx: StateStatementContext,
  handlerCtx: HandlerContext,
): HandlerOutput {
  return handleStateStatement(ctx, handlerCtx);
}
