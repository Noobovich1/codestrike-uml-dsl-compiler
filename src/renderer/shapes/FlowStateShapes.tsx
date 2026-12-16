import type { IRStateAction } from '../../compiler/core/ast';
import type { SceneShape } from '../sceneTypes';
import type { ThemePalette } from './themes';

export interface ShapePrimitiveProps {
  readonly shape: SceneShape;
  readonly theme: ThemePalette;
}

function resolveColors(
  shape: SceneShape,
  defaultFill: string,
  defaultStroke: string,
  defaultText: string,
): { readonly fill: string; readonly stroke: string; readonly color: string } {
  return {
    fill: shape.style?.fill ?? defaultFill,
    stroke: shape.style?.stroke ?? defaultStroke,
    color: shape.style?.color ?? defaultText,
  };
}

function readStateActions(shape: SceneShape): readonly IRStateAction[] {
  const raw = shape.metadata?.actions;
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter(
    (item): item is IRStateAction =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as Record<string, unknown>).trigger === 'string' &&
      typeof (item as Record<string, unknown>).text === 'string',
  );
}

export function PillShape({ shape, theme }: ShapePrimitiveProps) {
  const isStop = shape.kind === 'stop';
  const { fill, stroke, color } = resolveColors(
    shape,
    isStop ? theme.stopFill : theme.startFill,
    isStop ? theme.stopStroke : theme.startStroke,
    theme.textPrimary,
  );
  const rx = shape.height / 2;

  return (
    <>
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={rx}
        ry={rx}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + shape.height / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function ProcessShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );

  return (
    <>
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={6}
        ry={6}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + shape.height / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="500"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function DiamondShape({ shape, theme }: ShapePrimitiveProps) {
  const isChoice = shape.kind === 'choice';
  const { fill, stroke, color } = resolveColors(
    shape,
    isChoice ? theme.nodeFill : theme.decisionFill,
    isChoice ? theme.nodeStroke : theme.decisionStroke,
    theme.textPrimary,
  );

  const cx = shape.x + shape.width / 2;
  const cy = shape.y + shape.height / 2;
  const points = [
    `${cx},${shape.y}`,
    `${shape.x + shape.width},${cy}`,
    `${cx},${shape.y + shape.height}`,
    `${shape.x},${cy}`,
  ].join(' ');

  return (
    <>
      <polygon points={points} fill={fill} stroke={stroke} strokeWidth="1.6" />
      {!isChoice && shape.label && (
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fill={color}
          fontSize="12.5"
          fontWeight="500"
          fontFamily={theme.fontFamily}
        >
          {shape.label}
        </text>
      )}
    </>
  );
}

export function ParallelogramShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const skew = Math.min(18, shape.width * 0.16);
  const points = [
    `${shape.x + skew},${shape.y}`,
    `${shape.x + shape.width},${shape.y}`,
    `${shape.x + shape.width - skew},${shape.y + shape.height}`,
    `${shape.x},${shape.y + shape.height}`,
  ].join(' ');

  return (
    <>
      <polygon points={points} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + shape.height / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="500"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function CylinderShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const rx = shape.width / 2;
  const ry = Math.min(10, shape.height * 0.22);
  const cx = shape.x + rx;
  const topY = shape.y + ry;
  const bottomY = shape.y + shape.height - ry;

  const bodyPath = [
    `M ${shape.x} ${topY}`,
    `L ${shape.x} ${bottomY}`,
    `A ${rx} ${ry} 0 0 0 ${shape.x + shape.width} ${bottomY}`,
    `L ${shape.x + shape.width} ${topY}`,
  ].join(' ');

  return (
    <>
      <path d={bodyPath} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <ellipse
        cx={cx}
        cy={topY}
        rx={rx}
        ry={ry}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <text
        x={cx}
        y={shape.y + shape.height / 2 + ry * 0.4 + 3}
        textAnchor="middle"
        fill={color}
        fontSize="12.5"
        fontWeight="500"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function SubroutineShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const inset = 8;

  return (
    <>
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={3}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <line
        x1={shape.x + inset}
        y1={shape.y}
        x2={shape.x + inset}
        y2={shape.y + shape.height}
        stroke={stroke}
        strokeWidth="1.4"
      />
      <line
        x1={shape.x + shape.width - inset}
        y1={shape.y}
        x2={shape.x + shape.width - inset}
        y2={shape.y + shape.height}
        stroke={stroke}
        strokeWidth="1.4"
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + shape.height / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="500"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function CircleConnectorShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const cx = shape.x + shape.width / 2;
  const cy = shape.y + shape.height / 2;
  const r = Math.min(shape.width, shape.height) / 2;

  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fill={color}
        fontSize="12"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}

export function StateBoxShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const actions = readStateActions(shape);
  const headerHeight = actions.length > 0 ? 30 : shape.height;

  return (
    <>
      <rect
        x={shape.x}
        y={shape.y}
        width={shape.width}
        height={shape.height}
        rx={12}
        ry={12}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + headerHeight / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="13"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
      {actions.length > 0 && (
        <>
          <line
            x1={shape.x}
            y1={shape.y + headerHeight}
            x2={shape.x + shape.width}
            y2={shape.y + headerHeight}
            stroke={theme.dividerStroke}
            strokeWidth="1.2"
          />
          {actions.map((act, idx) => (
            <text
              key={`${act.trigger}-${idx}`}
              x={shape.x + 12}
              y={shape.y + headerHeight + 17 + idx * 17}
              textAnchor="start"
              fill={theme.textSecondary}
              fontSize="11.5"
              fontFamily={theme.monoFontFamily}
            >
              {`${act.trigger} / ${act.text}`}
            </text>
          ))}
        </>
      )}
    </>
  );
}

export function InitialStateShape({ shape, theme }: ShapePrimitiveProps) {
  const cx = shape.x + shape.width / 2;
  const cy = shape.y + shape.height / 2;
  const r = Math.min(8, Math.min(shape.width, shape.height) / 2);

  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={shape.style?.fill ?? theme.pseudoDarkFill}
    />
  );
}

export function FinalStateShape({ shape, theme }: ShapePrimitiveProps) {
  const cx = shape.x + shape.width / 2;
  const cy = shape.y + shape.height / 2;
  const outerR = Math.min(11, Math.min(shape.width, shape.height) / 2);
  const innerR = Math.max(4, outerR * 0.55);
  const stroke = shape.style?.stroke ?? theme.pseudoDarkFill;

  return (
    <>
      <circle
        cx={cx}
        cy={cy}
        r={outerR}
        fill={theme.canvasBg}
        stroke={stroke}
        strokeWidth="2"
      />
      <circle cx={cx} cy={cy} r={innerR} fill={stroke} />
    </>
  );
}

export function HistoryStateShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.nodeFill,
    theme.nodeStroke,
    theme.textPrimary,
  );
  const cx = shape.x + shape.width / 2;
  const cy = shape.y + shape.height / 2;
  const r = Math.min(14, Math.min(shape.width, shape.height) / 2);

  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fill={color}
        fontSize="12"
        fontWeight="700"
        fontFamily={theme.fontFamily}
      >
        H
      </text>
    </>
  );
}

export function ForkJoinBarShape({ shape, theme }: ShapePrimitiveProps) {
  return (
    <rect
      x={shape.x}
      y={shape.y}
      width={shape.width}
      height={shape.height}
      rx={2}
      fill={shape.style?.fill ?? theme.pseudoDarkFill}
    />
  );
}

export function DogEarNoteShape({ shape, theme }: ShapePrimitiveProps) {
  const { fill, stroke, color } = resolveColors(
    shape,
    theme.noteFill,
    theme.noteStroke,
    theme.textPrimary,
  );
  const fold = Math.min(12, shape.width * 0.2, shape.height * 0.35);
  const right = shape.x + shape.width;
  const bottom = shape.y + shape.height;

  const bodyPoints = [
    `${shape.x},${shape.y}`,
    `${right - fold},${shape.y}`,
    `${right},${shape.y + fold}`,
    `${right},${bottom}`,
    `${shape.x},${bottom}`,
  ].join(' ');

  const foldPoints = [
    `${right - fold},${shape.y}`,
    `${right - fold},${shape.y + fold}`,
    `${right},${shape.y + fold}`,
  ].join(' ');

  return (
    <>
      <polygon points={bodyPoints} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <polygon
        points={foldPoints}
        fill={theme.noteFoldFill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <text
        x={shape.x + shape.width / 2}
        y={shape.y + shape.height / 2 + 4}
        textAnchor="middle"
        fill={color}
        fontSize="12"
        fontFamily={theme.fontFamily}
      >
        {shape.label}
      </text>
    </>
  );
}
