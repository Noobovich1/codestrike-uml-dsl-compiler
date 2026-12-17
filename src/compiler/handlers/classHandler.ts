import type { ParserRuleContext, Token } from 'antlr4ng';
import {
  type ClassDeclContext,
  type ClassMemberContext,
  type ClassRelationContext,
  type ClassStatementContext,
  type EnumDeclContext,
  FieldDeclContext,
  type InterfaceDeclContext,
  MethodDeclContext,
  type PackageDeclContext,
  type TypeRefContext,
} from '../../generated/DiagramDSLParser';
import {
  EMPTY_HANDLER_OUTPUT,
  type HandlerContext,
  type HandlerOutput,
  type IRClassMember,
  type IREdge,
  type IRGroup,
  type IRMethodParam,
  type IRNode,
  type LogicFact,
  type SymbolEntry,
} from '../core/ast';
import { checkDomain } from '../fp/combinators';
import { fact } from '../logic/logicEngine';
import { mergeHandlerOutputs } from './sequenceHandler';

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

function normalizeVisibility(raw?: string | null): IRClassMember['visibility'] {
  switch (raw) {
    case 'private':
    case '-':
      return 'private';
    case 'protected':
    case '#':
      return 'protected';
    case 'package':
    case '~':
      return 'package';
    case 'public':
    case '+':
    default:
      return 'public';
  }
}

/**
 * Purely formats an ExpressionRules `typeRef` AST node into a canonical string
 * such as `List<Order>`, `string[]`, or `decimal(10, 2)`.
 */
export function formatTypeRef(typeCtx?: TypeRefContext | null): string {
  if (!typeCtx) {
    return '';
  }

  const baseType = typeCtx._baseType?.text ?? typeCtx.ID()?.getText() ?? '';
  if (!baseType) {
    return '';
  }

  const sizeTokens =
    typeCtx._typeSizes.length > 0
      ? typeCtx._typeSizes.map((t) => t.text ?? '').filter(Boolean)
      : typeCtx.INT_LIT().map((t) => t.getText());
  if (sizeTokens.length > 0) {
    return `${baseType}(${sizeTokens.join(', ')})`;
  }

  const typeArgCtx = typeCtx.typeArgList();
  const typeArgs = typeArgCtx
    ? typeArgCtx
        .typeRef()
        .map((arg) => formatTypeRef(arg))
        .filter(Boolean)
    : [];
  const genericSuffix = typeArgs.length > 0 ? `<${typeArgs.join(', ')}>` : '';

  const arrayDims = typeCtx.children.filter(
    (child) => child.getText() === '[',
  ).length;
  const arraySuffix = '[]'.repeat(arrayDims);

  return `${baseType}${genericSuffix}${arraySuffix}`;
}

/**
 * Normalizes a method signature for Logic Programming contract comparison:
 * ignores parameter names, strips whitespace, and defaults omitted return
 * types to `void`.
 */
export function normalizeMethodSignature(
  name: string,
  params: readonly IRMethodParam[],
  returnType?: string,
): string {
  const paramTypes = params
    .map((p) => p.typeRef.replace(/\s+/g, ''))
    .join(',');
  const normalizedReturn = (returnType ?? 'void').replace(/\s+/g, '') || 'void';
  return `${name}(${paramTypes}):${normalizedReturn}`;
}

interface ParsedClassMembers {
  readonly members: readonly IRClassMember[];
  readonly symbols: readonly SymbolEntry[];
  readonly facts: readonly LogicFact[];
}

function parseClassMembers(
  ownerName: string,
  memberCtxs: readonly ClassMemberContext[],
): ParsedClassMembers {
  const members: IRClassMember[] = [];
  const symbols: SymbolEntry[] = [];
  const facts: LogicFact[] = [];

  for (const memberCtx of memberCtxs) {
    if (memberCtx instanceof MethodDeclContext) {
      const { line, column } = getRulePosition(memberCtx);
      const visibility = normalizeVisibility(memberCtx.visibility()?.getText());
      const modifiers = memberCtx
        .memberModifier()
        .map((m) => m.getText())
        .filter(Boolean);
      const name = memberCtx._name?.text ?? memberCtx.ID().getText();
      const params: readonly IRMethodParam[] = (
        memberCtx.paramList()?.param() ?? []
      ).map((p) => ({
        name: p._name?.text ?? p.ID().getText(),
        typeRef: formatTypeRef(p._paramType ?? p.typeRef()),
      }));
      const rawReturn = formatTypeRef(
        memberCtx._returnType ?? memberCtx.typeRef(),
      );
      const returnType = rawReturn || undefined;

      members.push({
        kind: 'method',
        visibility,
        name,
        params,
        ...(returnType ? { returnType } : {}),
        sourceLine: line,
        sourceColumn: column,
      });

      symbols.push({
        name,
        kind: 'method',
        scope: ownerName,
        line,
        column,
        metadata: {
          visibility,
          params,
          returnType: returnType ?? 'void',
          modifiers,
        },
      });

      facts.push(
        fact(
          'declaresMethod',
          [ownerName, normalizeMethodSignature(name, params, returnType)],
          line,
          column,
        ),
      );
    } else if (memberCtx instanceof FieldDeclContext) {
      const { line, column } = getRulePosition(memberCtx);
      const visibility = normalizeVisibility(memberCtx.visibility()?.getText());
      const modifiers = memberCtx
        .memberModifier()
        .map((m) => m.getText())
        .filter(Boolean);
      const name = memberCtx._name?.text ?? memberCtx.ID().getText();
      const typeRef = formatTypeRef(
        memberCtx._fieldType ?? memberCtx.typeRef(),
      );
      const literalCtx = memberCtx._defaultVal ?? memberCtx.literal();
      const defaultVal = literalCtx ? literalCtx.getText() : undefined;

      members.push({
        kind: 'field',
        visibility,
        name,
        typeRef,
        sourceLine: line,
        sourceColumn: column,
      });

      symbols.push({
        name,
        kind: 'field',
        scope: ownerName,
        line,
        column,
        metadata: {
          visibility,
          typeRef,
          modifiers,
          ...(defaultVal !== undefined ? { defaultVal } : {}),
        },
      });

      facts.push(fact('declaresField', [ownerName, name, typeRef], line, column));
    }
  }

  return { members, symbols, facts };
}

function handlePackageDecl(
  ctx: HandlerContext,
  decl: PackageDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const diagnostics = checkDomain(['class'])(
    ctx.diagramType,
    'package',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const childCtx: HandlerContext = {
    ...ctx,
    currentScope: name,
    parentId: name,
  };
  const inner = mergeHandlerOutputs(
    decl.classStatement().map((stmt) => handleClassStatement(childCtx, stmt)),
  );

  const childIds = [
    ...inner.nodes.filter((n) => n.parentId === name).map((n) => n.id),
    ...inner.groups.filter((g) => g.parentId === name).map((g) => g.id),
  ];

  const group: IRGroup = {
    id: name,
    label: name,
    kind: 'package',
    ...(ctx.parentId ? { parentId: ctx.parentId } : {}),
    childIds,
    sourceLine: line,
    sourceColumn: column,
  };

  const pkgSymbol: SymbolEntry = {
    name,
    kind: 'package',
    scope: ctx.currentScope,
    line,
    column,
  };

  return {
    ...inner,
    groups: [group, ...inner.groups],
    symbols: [pkgSymbol, ...inner.symbols],
    facts: [fact('package', [name], line, column), ...inner.facts],
  };
}

function handleClassDecl(
  ctx: HandlerContext,
  decl: ClassDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const isAbstract = Boolean(decl._isAbstract);
  const kind = isAbstract ? 'abstract' : 'class';
  const diagnostics = checkDomain(['class'])(
    ctx.diagramType,
    isAbstract ? 'abstract class' : 'class',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID(0)?.getText() ?? '';
  const genericList =
    decl
      .typeParams()
      ?.ID()
      .map((t) => t.getText()) ?? [];
  const generic = genericList.length > 0 ? genericList.join(', ') : undefined;

  const parentToken = decl._parent;
  const parent = parentToken?.text ?? undefined;
  const parentPos = parentToken
    ? getTokenPosition(parentToken)
    : { line, column };

  const ifaceNodes = decl.ifaceList()?.ID() ?? [];
  const ifaceNames = ifaceNodes.map((idNode) => idNode.getText());

  const parsedMembers = parseClassMembers(name, decl.classMember());

  const node: IRNode = {
    id: name,
    label: name,
    kind,
    ...(ctx.parentId ? { parentId: ctx.parentId } : {}),
    ...(isAbstract ? { stereotype: 'abstract' } : {}),
    ...(generic ? { generic } : {}),
    members: parsedMembers.members,
    metadata: {
      isAbstract,
      ...(isAbstract ? { stereotype: 'abstract' } : {}),
      ...(generic ? { generic } : {}),
      ...(parent ? { extends: parent } : {}),
      ...(ifaceNames.length > 0 ? { implements: ifaceNames } : {}),
      members: parsedMembers.members,
    },
    sourceLine: line,
    sourceColumn: column,
  };

  const edges: IREdge[] = [];
  if (parent) {
    edges.push({
      id: `${name}-extends->${parent}@${parentPos.line}:${parentPos.column}`,
      from: name,
      to: parent,
      kind: 'extends',
      dashed: false,
      sourceLine: parentPos.line,
      sourceColumn: parentPos.column,
    });
  }
  for (const ifaceNode of ifaceNodes) {
    const ifaceName = ifaceNode.getText();
    const ifacePos = getTokenPosition(ifaceNode.symbol);
    edges.push({
      id: `${name}-implements->${ifaceName}@${ifacePos.line}:${ifacePos.column}`,
      from: name,
      to: ifaceName,
      kind: 'implements',
      dashed: true,
      sourceLine: ifacePos.line,
      sourceColumn: ifacePos.column,
    });
  }

  const classSymbol: SymbolEntry = {
    name,
    kind,
    scope: ctx.currentScope,
    line,
    column,
    metadata: {
      isAbstract,
      ...(generic ? { generic } : {}),
      ...(parent ? { extends: parent } : {}),
      ...(ifaceNames.length > 0 ? { implements: ifaceNames } : {}),
    },
  };

  const facts: LogicFact[] = [
    fact('typeKind', [name, kind], line, column),
    fact(isAbstract ? 'abstractClass' : 'concreteClass', [name], line, column),
  ];
  if (parent) {
    facts.push(fact('extends', [name, parent], parentPos.line, parentPos.column));
  }
  for (const ifaceNode of ifaceNodes) {
    const ifacePos = getTokenPosition(ifaceNode.symbol);
    facts.push(
      fact('implements', [name, ifaceNode.getText()], ifacePos.line, ifacePos.column),
    );
  }
  facts.push(...parsedMembers.facts);

  return {
    ...EMPTY_HANDLER_OUTPUT,
    nodes: [node],
    edges,
    symbols: [classSymbol, ...parsedMembers.symbols],
    facts,
  };
}

function handleInterfaceDecl(
  ctx: HandlerContext,
  decl: InterfaceDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const diagnostics = checkDomain(['class'])(
    ctx.diagramType,
    'interface',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const genericList =
    decl
      .typeParams()
      ?.ID()
      .map((t) => t.getText()) ?? [];
  const generic = genericList.length > 0 ? genericList.join(', ') : undefined;

  const extendedNodes = decl.ifaceList()?.ID() ?? [];
  const extendedNames = extendedNodes.map((idNode) => idNode.getText());
  const parsedMembers = parseClassMembers(name, decl.classMember());

  const node: IRNode = {
    id: name,
    label: name,
    kind: 'interface',
    ...(ctx.parentId ? { parentId: ctx.parentId } : {}),
    stereotype: 'interface',
    ...(generic ? { generic } : {}),
    members: parsedMembers.members,
    metadata: {
      stereotype: 'interface',
      ...(generic ? { generic } : {}),
      ...(extendedNames.length > 0 ? { extends: extendedNames } : {}),
      members: parsedMembers.members,
    },
    sourceLine: line,
    sourceColumn: column,
  };

  const edges: IREdge[] = extendedNodes.map((idNode) => {
    const parentIface = idNode.getText();
    const pos = getTokenPosition(idNode.symbol);
    return {
      id: `${name}-extends->${parentIface}@${pos.line}:${pos.column}`,
      from: name,
      to: parentIface,
      kind: 'extends',
      dashed: false,
      sourceLine: pos.line,
      sourceColumn: pos.column,
    };
  });

  const ifaceSymbol: SymbolEntry = {
    name,
    kind: 'interface',
    scope: ctx.currentScope,
    line,
    column,
    metadata: {
      ...(generic ? { generic } : {}),
      ...(extendedNames.length > 0 ? { extends: extendedNames } : {}),
    },
  };

  const facts: LogicFact[] = [
    fact('interface', [name], line, column),
    fact('typeKind', [name, 'interface'], line, column),
    ...extendedNodes.map((idNode) => {
      const pos = getTokenPosition(idNode.symbol);
      return fact('extends', [name, idNode.getText()], pos.line, pos.column);
    }),
    ...parsedMembers.facts,
  ];

  return {
    ...EMPTY_HANDLER_OUTPUT,
    nodes: [node],
    edges,
    symbols: [ifaceSymbol, ...parsedMembers.symbols],
    facts,
  };
}

function handleEnumDecl(
  ctx: HandlerContext,
  decl: EnumDeclContext,
): HandlerOutput {
  const { line, column } = getRulePosition(decl);
  const diagnostics = checkDomain(['class'])(
    ctx.diagramType,
    'enum',
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const name = decl._name?.text ?? decl.ID().getText();
  const valueCtxs = decl.enumValue();
  const enumValues = valueCtxs.map((v) => v.getText());

  const node: IRNode = {
    id: name,
    label: name,
    kind: 'enum',
    ...(ctx.parentId ? { parentId: ctx.parentId } : {}),
    stereotype: 'enumeration',
    enumValues,
    metadata: {
      stereotype: 'enumeration',
      enumValues,
    },
    sourceLine: line,
    sourceColumn: column,
  };

  const enumSymbol: SymbolEntry = {
    name,
    kind: 'enum',
    scope: ctx.currentScope,
    line,
    column,
    metadata: { enumValues },
  };

  const valueSymbols: readonly SymbolEntry[] = valueCtxs.map((v) => {
    const pos = getRulePosition(v);
    return {
      name: v.getText(),
      kind: 'enum_value',
      scope: name,
      line: pos.line,
      column: pos.column,
    };
  });

  return {
    ...EMPTY_HANDLER_OUTPUT,
    nodes: [node],
    symbols: [enumSymbol, ...valueSymbols],
    facts: [
      fact('enum', [name], line, column),
      fact('typeKind', [name, 'enum'], line, column),
    ],
  };
}

function handleClassRelation(
  ctx: HandlerContext,
  rel: ClassRelationContext,
): HandlerOutput {
  const { line, column } = getRulePosition(rel);
  const relOp = rel._relOp?.text ?? 'associates';
  const diagnostics = checkDomain(['class'])(
    ctx.diagramType,
    relOp,
    line,
    column,
  );
  if (diagnostics.length > 0) {
    return { ...EMPTY_HANDLER_OUTPUT, diagnostics };
  }

  const ids = rel.ID();
  const left = rel._left?.text ?? ids[0]?.getText() ?? '';
  const right = rel._right?.text ?? ids[1]?.getText() ?? '';
  const leftMult = cleanString(rel._leftMult?.text);
  const rightMult = cleanString(rel._rightMult?.text);
  const label = cleanString(rel._label?.text);

  const edge: IREdge = {
    id: `${left}-${relOp}->${right}@${line}:${column}`,
    from: left,
    to: right,
    kind: relOp,
    ...(leftMult ? { fromMultiplicity: leftMult } : {}),
    ...(rightMult ? { toMultiplicity: rightMult } : {}),
    ...(label ? { label } : {}),
    dashed: relOp === 'depends' || relOp === 'implements',
    sourceLine: line,
    sourceColumn: column,
  };

  let relationFact: LogicFact;
  if (relOp === 'extends') {
    relationFact = fact('extends', [left, right], line, column);
  } else if (relOp === 'implements') {
    relationFact = fact('implements', [left, right], line, column);
  } else {
    relationFact = fact('classRelation', [left, relOp, right], line, column);
  }

  return {
    ...EMPTY_HANDLER_OUTPUT,
    edges: [edge],
    facts: [relationFact],
  };
}

/**
 * Purely handles a `classStatement` (`packageDecl`, `classDecl`,
 * `interfaceDecl`, `enumDecl`, `classRelation`).
 */
export function handleClassStatement(
  ctx: HandlerContext,
  stmt: ClassStatementContext,
): HandlerOutput {
  const pkg = stmt.packageDecl();
  if (pkg) {
    return handlePackageDecl(ctx, pkg);
  }

  const cls = stmt.classDecl();
  if (cls) {
    return handleClassDecl(ctx, cls);
  }

  const iface = stmt.interfaceDecl();
  if (iface) {
    return handleInterfaceDecl(ctx, iface);
  }

  const enm = stmt.enumDecl();
  if (enm) {
    return handleEnumDecl(ctx, enm);
  }

  const rel = stmt.classRelation();
  if (rel) {
    return handleClassRelation(ctx, rel);
  }

  const pos = getTokenPosition(stmt.start);
  return {
    ...EMPTY_HANDLER_OUTPUT,
    diagnostics: checkDomain(['class'])(
      ctx.diagramType,
      'classStatement',
      pos.line,
      pos.column,
    ),
  };
}
