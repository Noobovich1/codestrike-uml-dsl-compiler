import type { IRClassMember, IRErAttribute } from '../../compiler/core/ast';
import type { SceneShape } from '../sceneTypes';
import type { ThemePalette } from './themes';

export interface ClassErShapeProps {
  readonly shape: SceneShape;
  readonly theme: ThemePalette;
}

const VISIBILITY_SYMBOL: Readonly<Record<string, string>> = {
  public: '+',
  private: '-',
  protected: '#',
  package: '~',
};

function formatClassMember(member: IRClassMember): string {
  const prefix = VISIBILITY_SYMBOL[member.visibility] ?? '+';
  if (member.kind === 'method') {
    const params = (member.params ?? [])
      .map((p) => `${p.name}: ${p.typeRef}`)
      .join(', ');
    const ret = member.returnType ? `: ${member.returnType}` : '';
    return `${prefix} ${member.name}(${params})${ret}`;
  }
  const typePart = member.typeRef ? `: ${member.typeRef}` : '';
  return `${prefix} ${member.name}${typePart}`;
}

function readClassMembers(shape: SceneShape): readonly IRClassMember[] {
  const raw = shape.metadata?.members;
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter(
    (item): item is IRClassMember =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Record<string, unknown>).name === 'string' &&
      typeof (item as Record<string, unknown>).kind === 'string',
  );
}

function readEnumValues(shape: SceneShape): readonly string[] {
  const raw = shape.metadata?.enumValues;
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter((v): v is string => typeof v === 'string');
}

function readErAttributes(shape: SceneShape): readonly IRErAttribute[] {
  const raw = shape.metadata?.attributes;
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter(
    (item): item is IRErAttribute =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Record<string, unknown>).name === 'string' &&
      typeof (item as Record<string, unknown>).typeRef === 'string',
  );
}

export function ClassBoxShape({ shape, theme }: ClassErShapeProps) {
  const fill = shape.style?.fill ?? theme.nodeFill;
  const stroke = shape.style?.stroke ?? theme.nodeStroke;
  const textColor = shape.style?.color ?? theme.textPrimary;

  const isAbstract = shape.kind === 'abstract' || shape.kind === 'abstract-class';
  const isInterface = shape.kind === 'interface';
  const isEnum = shape.kind === 'enum';

  const explicitStereotype =
    typeof shape.metadata?.stereotype === 'string'
      ? shape.metadata.stereotype
      : undefined;
  const stereotype =
    explicitStereotype ??
    (isInterface
      ? 'interface'
      : isAbstract
        ? 'abstract'
        : isEnum
          ? 'enumeration'
          : undefined);

  const generic =
    typeof shape.metadata?.generic === 'string' ? shape.metadata.generic : undefined;
  const displayName = generic ? `${shape.label}<${generic}>` : shape.label;

  const members = readClassMembers(shape);
  const fields = members.filter((m) => m.kind === 'field');
  const methods = members.filter((m) => m.kind === 'method');
  const enumValues = readEnumValues(shape);

  const headerHeight = stereotype ? 42 : 30;
  const rowHeight = 18;
  const sectionPad = 8;

  const fieldsHeight = fields.length > 0 ? fields.length * rowHeight + sectionPad * 2 : 0;
  const methodsStartY = shape.y + headerHeight + fieldsHeight;

  return (
    <>
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={4}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />

      {/* Header compartment */}
      {stereotype && (
        <text
          x={shape.x + shape.width / 2}
          y={shape.y + 15}
          textAnchor="middle"
          fill={theme.textSecondary}
          fontSize="10.5"
          fontFamily={theme.fontFamily}
        >
          {`«${stereotype}»`}
        </text>
      )}
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + (stereotype ? 32 : 20)}
        textAnchor="middle"
        fill={textColor}
        fontSize="13"
        fontWeight="700"
        fontStyle={isAbstract ? 'italic' : 'normal'}
        fontFamily={theme.fontFamily}
      >
        {displayName}
      </text>

      {/* Enum 2-compartment body */}
      {isEnum ? (
        <>
          <line
            x1={shape.x}
            y1={shape.y + headerHeight}
            x2={shape.x + shape.width}
            y2={shape.y + headerHeight}
            stroke={theme.dividerStroke}
            strokeWidth="1.2"
          />
          {enumValues.map((val, idx) => (
            <text
              key={`${val}-${idx}`}
              x={shape.x + 12}
              y={shape.y + headerHeight + 18 + idx * rowHeight}
              textAnchor="start"
              fill={textColor}
              fontSize="11.5"
              fontFamily={theme.monoFontFamily}
            >
              {val}
            </text>
          ))}
        </>
      ) : (
        <>
          {/* Fields compartment */}
          {(fields.length > 0 || methods.length > 0) && (
            <line
              x1={shape.x}
              y1={shape.y + headerHeight}
              x2={shape.x + shape.width}
              y2={shape.y + headerHeight}
              stroke={theme.dividerStroke}
              strokeWidth="1.2"
            />
          )}
          {fields.map((field, idx) => (
            <text
              key={`f-${field.name}-${idx}`}
              x={shape.x + 10}
              y={shape.y + headerHeight + sectionPad + 12 + idx * rowHeight}
              textAnchor="start"
              fill={textColor}
              fontSize="11.5"
              fontFamily={theme.monoFontFamily}
            >
              {formatClassMember(field)}
            </text>
          ))}

          {/* Methods compartment */}
          {methods.length > 0 && (
            <>
              {fields.length > 0 && (
                <line
                  x1={shape.x}
                  y1={methodsStartY}
                  x2={shape.x + shape.width}
                  y2={methodsStartY}
                  stroke={theme.dividerStroke}
                  strokeWidth="1.2"
                />
              )}
              {methods.map((method, idx) => (
                <text
                  key={`m-${method.name}-${idx}`}
                  x={shape.x + 10}
                  y={methodsStartY + sectionPad + 12 + idx * rowHeight}
                  textAnchor="start"
                  fill={textColor}
                  fontSize="11.5"
                  fontFamily={theme.monoFontFamily}
                >
                  {formatClassMember(method)}
                </text>
              ))}
            </>
          )}
        </>
      )}
    </>
  );
}

function resolveAttributeBadge(
  attr: IRErAttribute,
  theme: ThemePalette,
): { readonly label: string; readonly bg: string; readonly text: string } | undefined {
  const lower = attr.constraints.map((c) => c.toLowerCase());
  if (lower.includes('primary') || lower.includes('pk')) {
    return { label: 'PK', bg: theme.pkBadgeBg, text: theme.pkBadgeText };
  }
  if (lower.includes('ref') || lower.includes('fk') || Boolean(attr.fkTarget)) {
    return { label: 'FK', bg: theme.fkBadgeBg, text: theme.fkBadgeText };
  }
  if (lower.includes('unique') || lower.includes('uk')) {
    return { label: 'UK', bg: theme.ukBadgeBg, text: theme.ukBadgeText };
  }
  return undefined;
}

export function ErEntityShape({ shape, theme }: ClassErShapeProps) {
  const fill = shape.style?.fill ?? theme.nodeFill;
  const stroke = shape.style?.stroke ?? theme.nodeStroke;
  const headerHeight = 32;
  const rowHeight = 22;
  const attributes = readErAttributes(shape);
  const alias =
    typeof shape.metadata?.alias === 'string' ? shape.metadata.alias : undefined;
  const title = alias && alias !== shape.label ? `${shape.label} (${alias})` : shape.label;

  return (
    <>
      {/* Outer entity table border */}
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={5}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />

      {/* Solid header band */}
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={headerHeight}
        rx={5}
        fill={theme.nodeHeaderFill}
      />
      <rect
        x={shape.x}
        y={shape.y + headerHeight - 6}
        width={shape.width}
        height={6}
        fill={theme.nodeHeaderFill}
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + 20}
        textAnchor="middle"
        fill={theme.nodeHeaderText}
        fontSize="13"
        fontWeight="700"
        fontFamily={theme.fontFamily}
      >
        {title}
      </text>

      {/* Attribute rows: [Badge] | [Name] | [Type] */}
      {attributes.map((attr, idx) => {
        const rowY = shape.y + headerHeight + idx * rowHeight;
        const badge = resolveAttributeBadge(attr, theme);
        const textY = rowY + 15;

        return (
          <g key={`${attr.name}-${idx}`}>
            {idx > 0 && (
              <line
                x1={shape.x}
                y1={rowY}
                x2={shape.x + shape.width}
                y2={rowY}
                stroke={theme.dividerStroke}
                strokeWidth="0.8"
              />
            )}

            {badge && (
              <>
                <rect
                  x={shape.x + 8}
                  y={rowY + 4}
                  width={24}
                  height={14}
                  rx={3}
                  fill={badge.bg}
                />
                <text
                  x={shape.x + 20}
                  y={rowY + 14}
                  textAnchor="middle"
                  fill={badge.text}
                  fontSize="9"
                  fontWeight="700"
                  fontFamily={theme.fontFamily}
                >
                  {badge.label}
                </text>
              </>
            )}

            <text
              x={shape.x + 38}
              y={textY}
              textAnchor="start"
              fill={theme.textPrimary}
              fontSize="11.5"
              fontWeight={badge?.label === 'PK' ? '600' : '400'}
              fontFamily={theme.monoFontFamily}
            >
              {attr.name}
            </text>

            <text
              x={shape.x + shape.width - 10}
              y={textY}
              textAnchor="end"
              fill={theme.textSecondary}
              fontSize="11"
              fontFamily={theme.monoFontFamily}
            >
              {attr.typeRef}
            </text>
          </g>
        );
      })}
    </>
  );
}
