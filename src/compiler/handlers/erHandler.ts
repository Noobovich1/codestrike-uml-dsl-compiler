import type { ParserRuleContext, Token } from 'antlr4ng';
import type {
  EntityDeclContext,
  ErAttributeContext,
  ErConstraintContext,
  ErRelationContext,
  ErStatementContext,
} from '../../generated/DiagramDSLParser';
import {
  EMPTY_HANDLER_OUTPUT,
  type HandlerContext,
  type HandlerOutput,
  type IREdge,
  type IRErAttribute,
  type IRNode,
  type LogicFact,
  type SymbolEntry,
} from '../core/ast';
import { checkDomain } from '../fp/combinators';
import { fact } from '../logic/logicEngine';
import { formatTypeRef } from './classHandler';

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

function mapErMultiplicity(cardinality: string): {
  readonly fromMultiplicity: string;
  readonly toMultiplicity: string;
} {
  switch (cardinality) {
    case '1-1':
      return { fromMultiplicity: '1', toMultiplicity: '1' };
    case '1-N':
      return { fromMultiplicity: '1', toMultiplicity: 'N' };
    case '1-0..N':
      return { fromMultiplicity: '1', toMultiplicity: '0..N' };
    case 'N-M':
      return { fromMultiplicity: 'N', toMultiplicity: 'M' };
    default:
      return { fromMultiplicity: '1', toMultiplicity: 'N' };
  }
}

interface ParsedErAttribute {
  readonly attribute: IRErAttribute;
  readonly symbol: SymbolEntry;
  readonly facts: readonly LogicFact[];
}

function parseErConstraint(
  entityName: string,
  attrName: string,
  constraintCtx: ErConstraintContext,
): {
  readonly label: string;
  readonly fkTarget?: { readonly entity: string; readonly attribute: string };
  readonly fkFact?: LogicFact;
} {
  const { line, column } = getRulePosition(constraintCtx);

  if (constraintCtx._targetEntity || constraintCtx.ID().length >= 2) {
    const targetEntity =
      constraintCtx._targetEntity?.text ?? constraintCtx.ID(0)?.getText() ?? '';
    const targetAttr =
      constraintCtx._targetAttr?.text ?? constraintCtx.ID(1)?.getText() ?? '';
    return {
      label: 'ref',
      fkTarget: { entity: targetEntity, attribute: targetAttr },
      fkFact: fact(
        'fkRef',
        [entityName, attrName, targetEntity, targetAttr],
        line,
        column,
      ),
    };
  }

  if (constraintCtx._defaultVal || constraintCtx.literal()) {
    return { label: 'default' };
  }

  return { label: constraintCtx.getText() };
}

function parseErAttribute(
  entityName: string,
  attrCtx: ErAttributeContext,
): ParsedErAttribute {
  const { line, column } = getRulePosition(attrCtx);
  const attrName = attrCtx._name?.text ?? attrCtx.ID().getText();
  const typeRef = formatTypeRef(attrCtx._attrType ?? attrCtx.typeRef());
  const comment = cleanString(
    attrCtx._comment?.text ?? attrCtx.STRING()?.getText(),
  );

  const constraints: string[] = [];
  let fkTarget: { readonly entity: string; readonly attribute: string } | undefined;
  const facts: LogicFact[] = [
    fact('entityAttr', [entityName, attrName, typeRef], line, column),
  ];

  for (const constraintCtx of attrCtx.erConstraint()) {
    const parsed = parseErConstraint(entityName, attrName, constraintCtx);
    constraints.push(parsed.label);
    if (parsed.fkTarget) {
      fkTarget = parsed.fkTarget;
    }
    if (parsed.fkFact) {
      facts.push(parsed.fkFact);
    }
  }

  if (constraints.includes('primary')) {
    facts.push(fact('primaryKey', [entityName, attrName], line, column));
  }
  if (constraints.includes('unique')) {
    facts.push(fact('uniqueKey', [entityName, attrName], line, column));
  }

  const attribute: IRErAttribute = {
    name: attrName,
    typeRef,
    constraints,
    ...(comment ? { comment } : {}),
    ...(fkTarget ? { fkTarget } : {}),
    sourceLine: line,
    sourceColumn: column,
  };

  const symbol: SymbolEntry = {
    name: attrName,
    kind: 'attribute',
    scope: entityName,
    line,
    column,
    metadata: {
      typeRef,
      constraints,
      ...(fkTarget ? { fkTarget } : {}),
      ...(comment ? { comment } : {}),
    },
  };

  return { attribute, symbol, facts };
}

function handleEntityDecl(
  ctx: HandlerContext,
  decl: EntityDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const diagnostics = checkDomain(['er'])(
    ctx.diagramType,
    'entity',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const alias = cleanString(decl._alias?.text ?? decl.STRING()?.getText());

  const parsedAttrs = decl
    .erAttribute()
    .map((attrCtx) => parseErAttribute(name, attrCtx));

  const attributes = parsedAttrs.map((a) => a.attribute);
  const attrSymbols = parsedAttrs.map((a) => a.symbol);
  const attrFacts = parsedAttrs.flatMap((a) => a.facts);

  const node: IRNode = {
    id: name,
    label: name,
    kind: 'entity',
    attributes,
    metadata: {
      ...(alias ? { alias } : {}),
      attributes,
    },
    sourceLine: line,
    sourceColumn: column,
  };

  const entitySymbol: SymbolEntry = {
    name,
    kind: 'entity',
    scope: ctx.currentScope,
    line,
    column,
    metadata: alias ? { alias } : undefined,
  };

  return {
    ...EMPTY_HANDLER_OUTPUT,
    nodes: [node],
    symbols: [entitySymbol, ...attrSymbols],
    facts: [fact('entity', [name], line, column), ...attrFacts],
  };
}

function handleErRelation(
  ctx: HandlerContext,
  rel: ErRelationContext,
): HandlerOutput {
  const { line, column } = getRulePosition(rel);
  const cardinality = (rel._cardinality ?? rel.erCardinality()).getText();
  const diagnostics = checkDomain(['er'])(
    ctx.diagramType,
    `erRelation (${cardinality})`,
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const ids = rel.ID();
  const left = rel._left?.text ?? ids[0]?.getText() ?? '';
  const right = rel._right?.text ?? ids[1]?.getText() ?? '';
  const label = cleanString(rel._label?.text ?? rel.STRING()?.getText());
  const { fromMultiplicity, toMultiplicity } = mapErMultiplicity(cardinality);

  const edge: IREdge = {
    id: `${left}-${cardinality}-${right}@${line}:${column}`,
    from: left,
    to: right,
    kind: cardinality,
    fromMultiplicity,
    toMultiplicity,
    ...(label ? { label } : {}),
    metadata: { cardinality },
    sourceLine: line,
    sourceColumn: column,
  };

  return {
    ...EMPTY_HANDLER_OUTPUT,
    edges: [edge],
    facts: [fact('erRelation', [left, cardinality, right], line, column)],
  };
}

/**
 * Purely handles an `erStatement` (`entityDecl`, `erRelation`).
 */
export function handleErStatement(
  ctx: HandlerContext,
  stmt: ErStatementContext,
): HandlerOutput {
  const entity = stmt.entityDecl();
  if (entity) {
    return handleEntityDecl(ctx, entity);
  }

  const rel = stmt.erRelation();
  if (rel) {
    return handleErRelation(ctx, rel);
  }

  const pos = getTokenPosition(stmt.start);
  return {
    ...EMPTY_HANDLER_OUTPUT,
    diagnostics: checkDomain(['er'])(
      ctx.diagramType,
      'erStatement',
      pos.line,
      pos.column,
    ),
  };
}
