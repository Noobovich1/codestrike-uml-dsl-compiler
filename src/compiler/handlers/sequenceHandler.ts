import type { ParserRuleContext, Token } from 'antlr4ng';
import type {
  ActivationStmtContext,
  AltBlockContext,
  CommonTransitionContext,
  DatabaseDeclContext,
  LoopBlockContext,
  NoteStatementContext,
  OptBlockContext,
  ParBlockContext,
  ParticipantDeclContext,
  SequenceInnerStatementContext,
  SequenceStatementContext,
} from '../../generated/DiagramDSLParser';
import {
  EMPTY_HANDLER_OUTPUT,
  type HandlerContext,
  type HandlerOutput,
  type IRSequenceFragment,
  type IRSequenceFragmentBranch,
  type NoteInput,
  type TransitionInput,
} from '../core/ast';
import { checkDomain } from '../fp/combinators';

function cleanString(raw?: string | null): string {
  if (!raw) {
    return '';
  }
  return raw.replace(/^"|"$/g, '');
}

function getRulePosition(ctx: ParserRuleContext): {
  readonly line: number;
  readonly column: number;
} {
  const start = ctx.start;
  return {
    line: start?.line ?? 1,
    column: start !== null ? start.column + 1 : 1,
  };
}

function getTokenPosition(token?: Token | null): {
  readonly line: number;
  readonly column: number;
} {
  return {
    line: token?.line ?? 1,
    column: token !== null && token !== undefined ? token.column + 1 : 1,
  };
}

function normalizeNotePosition(raw: string): NoteInput['position'] {
  if (raw.startsWith('left')) {
    return 'left of';
  }
  if (raw.startsWith('right')) {
    return 'right of';
  }
  return 'over';
}

/**
 * Purely merges an array of `HandlerOutput` objects into one immutable `HandlerOutput`.
 */
export function mergeHandlerOutputs(
  outputs: readonly HandlerOutput[],
): HandlerOutput {
  return outputs.reduce<HandlerOutput>(
    (acc, cur) => ({
      nodes: [...acc.nodes, ...cur.nodes],
      edges: [...acc.edges, ...cur.edges],
      groups: [...acc.groups, ...cur.groups],
      sequenceItems: [...acc.sequenceItems, ...cur.sequenceItems],
      symbols: [...acc.symbols, ...cur.symbols],
      diagnostics: [...acc.diagnostics, ...cur.diagnostics],
      facts: [...acc.facts, ...cur.facts],
    }),
    EMPTY_HANDLER_OUTPUT,
  );
}

function buildParticipantOutput(
  ctx: HandlerContext,
  name: string,
  role: string,
  alias: string,
  line: number,
  column: number,
): HandlerOutput {
  return {
    ...EMPTY_HANDLER_OUTPUT,
    nodes: [
      {
        id: name,
        label: alias || name,
        kind: role,
        sourceLine: line,
        sourceColumn: column,
      },
    ],
    symbols: [
      {
        name,
        kind: role,
        scope: ctx.currentScope,
        line,
        column,
        metadata: alias ? { alias } : undefined,
      },
    ],
    facts: [
      {
        predicate: 'participant',
        args: [name, role],
        line,
        column,
      },
    ],
  };
}

/**
 * Purely handles `databaseDecl` (`database Name "Label"?`) in sequence diagrams
 * (shared with flowchart at grammar level).
 */
export function handleSequenceDatabaseDecl(
  ctx: HandlerContext,
  decl: DatabaseDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const diagnostics = checkDomain(['sequence', 'flowchart'])(
    ctx.diagramType,
    'database',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const label = cleanString(decl._label?.text ?? decl.STRING()?.getText());
  return buildParticipantOutput(ctx, name, 'database', label, line, column);
}

function handleParticipantDecl(
  ctx: HandlerContext,
  decl: ParticipantDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const role = decl.participantRole().getText() || 'participant';
  const diagnostics = checkDomain(['sequence'])(
    ctx.diagramType,
    role,
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const alias = cleanString(decl._alias?.text ?? decl.STRING()?.getText());
  return buildParticipantOutput(ctx, name, role, alias, line, column);
}

function handleActivationStmt(
  ctx: HandlerContext,
  stmt: ActivationStmtContext,
): HandlerOutput {
  const { line, column } = getRulePosition(stmt);
  const rawAction = stmt._action?.text === 'deactivate' ? 'deactivate' : 'activate';
  const diagnostics = checkDomain(['sequence'])(
    ctx.diagramType,
    rawAction,
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const participant = stmt._target?.text ?? stmt.ID().getText();
  return {
    ...EMPTY_HANDLER_OUTPUT,
    sequenceItems: [
      {
        kind: rawAction,
        participant,
        sourceLine: line,
        sourceColumn: column,
      },
    ],
  };
}

function handleCommonTransitionInSequence(
  ctx: HandlerContext,
  trans: CommonTransitionContext,
): HandlerOutput {
  const { line, column } = getRulePosition(trans);
  const ids = trans.ID();
  const from = trans._from_?.text ?? ids[0]?.getText() ?? '';
  const to = trans._to?.text ?? ids[1]?.getText() ?? '';
  const arrow = trans._arrow?.text ?? '->';
  const label = cleanString(trans._label?.text);
  const guard = trans._guard ? trans._guard.getText() : undefined;
  const action = trans._action ? cleanString(trans._action.text) : undefined;

  const input: TransitionInput = {
    from,
    to,
    dashed: arrow === '-->',
    label: label || undefined,
    guard,
    action,
    line,
    column,
  };
  return ctx.handleTransition(input);
}

function handleNoteInSequence(
  ctx: HandlerContext,
  note: NoteStatementContext,
): HandlerOutput {
  const { line, column } = getRulePosition(note);
  const position = normalizeNotePosition(note.notePosition().getText());
  const targets =
    note._targets.length > 0
      ? note._targets.map((t) => t.text ?? '').filter(Boolean)
      : note.ID().map((id) => id.getText());
  const text = cleanString(note._text?.text ?? note.STRING().getText());

  const input: NoteInput = {
    position,
    targets,
    text,
    line,
    column,
  };
  return ctx.handleNote(input);
}

interface RawBranch {
  readonly label: string;
  readonly statements: readonly SequenceInnerStatementContext[];
}

function buildFragmentOutput(
  ctx: HandlerContext,
  operator: IRSequenceFragment['operator'],
  rawBranches: readonly RawBranch[],
  line: number,
  column: number,
): HandlerOutput {
  const diagnostics = checkDomain(['sequence'])(
    ctx.diagramType,
    operator,
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const evaluatedBranches = rawBranches.map((branch) => {
    const merged = mergeHandlerOutputs(
      branch.statements.map((stmt) => handleSequenceInnerStatement(ctx, stmt)),
    );
    const irBranch: IRSequenceFragmentBranch = {
      label: branch.label,
      items: merged.sequenceItems,
    };
    return { irBranch, merged };
  });

  const sideEffects = mergeHandlerOutputs(
    evaluatedBranches.map(({ merged }) => ({
      ...merged,
      sequenceItems: [],
    })),
  );

  const fragment: IRSequenceFragment = {
    kind: 'fragment',
    operator,
    branches: evaluatedBranches.map(({ irBranch }) => irBranch),
    sourceLine: line,
    sourceColumn: column,
  };

  return {
    ...sideEffects,
    sequenceItems: [fragment],
  };
}

function handleLoopBlock(
  ctx: HandlerContext,
  block: LoopBlockContext,
): HandlerOutput {
  const { line, column } = getRulePosition(block);
  const label = cleanString(block._condition?.text ?? block.STRING().getText());
  return buildFragmentOutput(
    ctx,
    'loop',
    [{ label, statements: block.sequenceInnerStatement() }],
    line,
    column,
  );
}

function handleOptBlock(
  ctx: HandlerContext,
  block: OptBlockContext,
): HandlerOutput {
  const { line, column } = getRulePosition(block);
  const label = cleanString(block._condition?.text ?? block.STRING().getText());
  return buildFragmentOutput(
    ctx,
    'opt',
    [{ label, statements: block.sequenceInnerStatement() }],
    line,
    column,
  );
}

function handleAltBlock(
  ctx: HandlerContext,
  block: AltBlockContext,
): HandlerOutput {
  const { line, column } = getRulePosition(block);
  const mainLabel = cleanString(
    block._condition?.text ?? block.STRING().getText(),
  );
  const elseBranches: readonly RawBranch[] = block.elseBranch().map((eb) => ({
    label: cleanString(eb._condition?.text ?? eb.STRING()?.getText()),
    statements: eb.sequenceInnerStatement(),
  }));

  return buildFragmentOutput(
    ctx,
    'alt',
    [
      { label: mainLabel, statements: block.sequenceInnerStatement() },
      ...elseBranches,
    ],
    line,
    column,
  );
}

function handleParBlock(
  ctx: HandlerContext,
  block: ParBlockContext,
): HandlerOutput {
  const { line, column } = getRulePosition(block);
  const mainLabel = cleanString(block._label?.text ?? block.STRING().getText());
  const andBranches: readonly RawBranch[] = block.andBranch().map((ab) => ({
    label: cleanString(ab._label?.text ?? ab.STRING()?.getText()),
    statements: ab.sequenceInnerStatement(),
  }));

  return buildFragmentOutput(
    ctx,
    'par',
    [
      { label: mainLabel, statements: block.sequenceInnerStatement() },
      ...andBranches,
    ],
    line,
    column,
  );
}

/**
 * Recursively handles a `sequenceInnerStatement` inside `loop`/`opt`/`alt`/`par`.
 */
export function handleSequenceInnerStatement(
  ctx: HandlerContext,
  inner: SequenceInnerStatementContext,
): HandlerOutput {
  const trans = inner.commonTransition();
  if (trans) {
    return handleCommonTransitionInSequence(ctx, trans);
  }

  const activation = inner.activationStmt();
  if (activation) {
    return handleActivationStmt(ctx, activation);
  }

  const note = inner.noteStatement();
  if (note) {
    return handleNoteInSequence(ctx, note);
  }

  const loop = inner.loopBlock();
  if (loop) {
    return handleLoopBlock(ctx, loop);
  }

  const opt = inner.optBlock();
  if (opt) {
    return handleOptBlock(ctx, opt);
  }

  const alt = inner.altBlock();
  if (alt) {
    return handleAltBlock(ctx, alt);
  }

  const par = inner.parBlock();
  if (par) {
    return handleParBlock(ctx, par);
  }

  const pos = getTokenPosition(inner.start);
  return {
    ...EMPTY_HANDLER_OUTPUT,
    diagnostics: checkDomain(['sequence'])(
      ctx.diagramType,
      'sequenceInnerStatement',
      pos.line,
      pos.column,
    ),
  };
}

/**
 * Purely handles a top-level `sequenceStatement` (`participantDecl`,
 * `activationStmt`, `loopBlock`, `optBlock`, `altBlock`, `parBlock`).
 */
export function handleSequenceStatement(
  ctx: HandlerContext,
  stmt: SequenceStatementContext,
): HandlerOutput {
  const participant = stmt.participantDecl();
  if (participant) {
    return handleParticipantDecl(ctx, participant);
  }

  const activation = stmt.activationStmt();
  if (activation) {
    return handleActivationStmt(ctx, activation);
  }

  const loop = stmt.loopBlock();
  if (loop) {
    return handleLoopBlock(ctx, loop);
  }

  const opt = stmt.optBlock();
  if (opt) {
    return handleOptBlock(ctx, opt);
  }

  const alt = stmt.altBlock();
  if (alt) {
    return handleAltBlock(ctx, alt);
  }

  const par = stmt.parBlock();
  if (par) {
    return handleParBlock(ctx, par);
  }

  return EMPTY_HANDLER_OUTPUT;
}
