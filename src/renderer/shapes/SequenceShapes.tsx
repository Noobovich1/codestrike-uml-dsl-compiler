import type { MouseEvent } from 'react';
import type { SceneContainer, SceneLifeline } from '../sceneTypes';
import type { ThemePalette } from './themes';

export interface LifelineRendererProps {
  readonly lifeline: SceneLifeline;
  readonly theme: ThemePalette;
  readonly onSelectLine?: (line: number, column?: number) => void;
}

export interface ContainerRendererProps {
  readonly container: SceneContainer;
  readonly theme: ThemePalette;
  readonly onSelectLine?: (line: number, column?: number) => void;
}

function measureBoxWidth(label: string): number {
  return Math.max(100, Math.ceil(label.length * 7.8 + 28));
}

function ParticipantHeader({
  role,
  label,
  x,
  topY,
  theme,
}: {
  readonly role: string;
  readonly label: string;
  readonly x: number;
  readonly topY: number;
  readonly theme: ThemePalette;
}) {
  const stroke = theme.nodeStroke;
  const fill = theme.nodeFill;

  if (role === 'actor') {
    const headY = topY - 54;
    return (
      <g>
        <circle cx={x} cy={headY} r={8} fill={fill} stroke={stroke} strokeWidth="1.6" />
        <line x1={x} y1={headY + 8} x2={x} y2={headY + 24} stroke={stroke} strokeWidth="1.6" />
        <line x1={x - 12} y1={headY + 14} x2={x + 12} y2={headY + 14} stroke={stroke} strokeWidth="1.6" />
        <line x1={x} y1={headY + 24} x2={x - 10} y2={headY + 36} stroke={stroke} strokeWidth="1.6" />
        <line x1={x} y1={headY + 24} x2={x + 10} y2={headY + 36} stroke={stroke} strokeWidth="1.6" />
        <text
          x={x}
          y={topY - 2}
          textAnchor="middle"
          fill={theme.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {label}
        </text>
      </g>
    );
  }

  if (role === 'boundary') {
    const cy = topY - 34;
    return (
      <g>
        <line x1={x - 20} y1={cy - 12} x2={x - 20} y2={cy + 12} stroke={stroke} strokeWidth="1.8" />
        <line x1={x - 20} y1={cy} x2={x - 10} y2={cy} stroke={stroke} strokeWidth="1.6" />
        <circle cx={x + 2} cy={cy} r={12} fill={fill} stroke={stroke} strokeWidth="1.6" />
        <text
          x={x}
          y={topY - 4}
          textAnchor="middle"
          fill={theme.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {label}
        </text>
      </g>
    );
  }

  if (role === 'control') {
    const cy = topY - 34;
    return (
      <g>
        <circle cx={x} cy={cy} r={12} fill={fill} stroke={stroke} strokeWidth="1.6" />
        <path
          d={`M ${x - 2} ${cy - 16} L ${x + 4} ${cy - 12} L ${x - 2} ${cy - 8}`}
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={x}
          y={topY - 4}
          textAnchor="middle"
          fill={theme.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {label}
        </text>
      </g>
    );
  }

  if (role === 'database') {
    const w = 44;
    const h = 30;
    const left = x - w / 2;
    const y = topY - 50;
    const rx = w / 2;
    const ry = 6;
    const bodyPath = [
      `M ${left} ${y + ry}`,
      `L ${left} ${y + h - ry}`,
      `A ${rx} ${ry} 0 0 0 ${left + w} ${y + h - ry}`,
      `L ${left + w} ${y + ry}`,
    ].join(' ');

    return (
      <g>
        <path d={bodyPath} fill={fill} stroke={stroke} strokeWidth="1.6" />
        <ellipse cx={x} cy={y + ry} rx={rx} ry={ry} fill={fill} stroke={stroke} strokeWidth="1.6" />
        <text
          x={x}
          y={topY - 4}
          textAnchor="middle"
          fill={theme.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {label}
        </text>
      </g>
    );
  }

  const boxWidth = measureBoxWidth(label);
  const boxHeight = 36;
  return (
    <g>
      <rect
        x={x - boxWidth / 2}
        y={topY - boxHeight - 6}
        width={boxWidth}
        height={boxHeight}
        rx={6}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      <text
        x={x}
        y={topY - boxHeight / 2 - 2}
        textAnchor="middle"
        fill={theme.textPrimary}
        fontSize="12.5"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {label}
      </text>
    </g>
  );
}

export function LifelineRenderer({
  lifeline,
  theme,
  onSelectLine,
}: LifelineRendererProps) {
  const footerWidth = measureBoxWidth(lifeline.label);
  const footerHeight = 28;
  const barWidth = 10;

  const handleLifelineClick = (e: MouseEvent<SVGGElement>) => {
    e.stopPropagation();
    onSelectLine?.(lifeline.sourceLine, lifeline.sourceColumn);
  };

  return (
    <g
      data-lifeline-id={lifeline.id}
      data-participant-id={lifeline.participantId}
      data-source-line={lifeline.sourceLine}
      data-source-column={lifeline.sourceColumn}
      onClick={handleLifelineClick}
      style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
    >
      {/* Dashed vertical timeline */}
      <line
        x1={lifeline.x}
        y1={lifeline.topY}
        x2={lifeline.x}
        y2={lifeline.bottomY}
        stroke={theme.lifelineStroke}
        strokeWidth="1.4"
        strokeDasharray="6 4"
      />

      {/* Role-specific participant header */}
      <ParticipantHeader
        role={lifeline.role}
        label={lifeline.label}
        x={lifeline.x}
        topY={lifeline.topY}
        theme={theme}
      />

      {/* Footer participant box */}
      <rect
        x={lifeline.x - footerWidth / 2}
        y={lifeline.bottomY}
        width={footerWidth}
        height={footerHeight}
        rx={5}
        fill={theme.nodeFill}
        stroke={theme.nodeStroke}
        strokeWidth="1.3"
      />
      <text
        x={lifeline.x}
        y={lifeline.bottomY + 18}
        textAnchor="middle"
        fill={theme.textPrimary}
        fontSize="11.5"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {lifeline.label}
      </text>

      {/* Nested activation bars */}
      {lifeline.activations.map((bar, idx) => {
        const offsetX = (bar.depth - 1) * 6;
        const barX = lifeline.x - barWidth / 2 + offsetX;
        const barHeight = Math.max(12, bar.endY - bar.startY);

        return (
          <rect
            key={`act-${idx}-${bar.startY}`}
            x={barX}
            y={bar.startY}
            width={barWidth}
            height={barHeight}
            rx={2}
            fill={theme.activationFill}
            stroke={theme.activationStroke}
            strokeWidth="1.3"
            data-source-line={bar.sourceLine}
            onClick={(e) => {
              e.stopPropagation();
              onSelectLine?.(bar.sourceLine);
            }}
            style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
          />
        );
      })}
    </g>
  );
}

const FRAGMENT_OPERATORS = new Set(['alt', 'par', 'loop', 'opt']);

export function ContainerRenderer({
  container,
  theme,
  onSelectLine,
}: ContainerRendererProps) {
  const handleClick = (e: MouseEvent<SVGGElement>) => {
    e.stopPropagation();
    onSelectLine?.(container.sourceLine, container.sourceColumn);
  };

  const isFragment = FRAGMENT_OPERATORS.has(container.kind);
  const isPackage = container.kind === 'package' || container.kind === 'namespace';
  const isComposite = container.kind === 'composite';

  if (isFragment) {
    const tabWidth = Math.max(46, container.kind.length * 9 + 20);
    const tabHeight = 22;
    const cut = 8;
    const tabPoints = [
      `${container.x},${container.y}`,
      `${container.x + tabWidth},${container.y}`,
      `${container.x + tabWidth},${container.y + tabHeight - cut}`,
      `${container.x + tabWidth - cut},${container.y + tabHeight}`,
      `${container.x},${container.y + tabHeight}`,
    ].join(' ');

    return (
      <g
        data-container-id={container.id}
        data-container-kind={container.kind}
        data-source-line={container.sourceLine}
        data-source-column={container.sourceColumn}
        onClick={handleClick}
        style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
      >
        <rect
          x={container.x}
          y={container.y}
          width={container.width}
          height={container.height}
          fill={theme.containerFill}
          fillOpacity="0.35"
          stroke={theme.containerStroke}
          strokeWidth="1.5"
        />
        <polygon
          points={tabPoints}
          fill={theme.containerHeaderFill}
          stroke={theme.containerStroke}
          strokeWidth="1.4"
        />
        <text
          x={container.x + 8}
          y={container.y + 15}
          textAnchor="start"
          fill={theme.textPrimary}
          fontSize="11.5"
          fontWeight="700"
          fontFamily={theme.fontFamily}
        >
          {container.kind}
        </text>
        {container.label && (
          <text
            x={
              typeof container.metadata?.guardLabelX === 'number'
                ? container.metadata.guardLabelX
                : container.x + tabWidth + 10
            }
            y={container.y + 15}
            textAnchor="start"
            fill={theme.textSecondary}
            fontSize="11.5"
            fontFamily={theme.fontFamily}
          >
            {`[${container.label}]`}
          </text>
        )}

        {(container.dividers ?? []).map((div, idx) => {
          const dividerLabelXs = container.metadata?.dividerLabelXs as
            | readonly number[]
            | undefined;
          const divLabelX = dividerLabelXs?.[idx] ?? container.x + 12;
          return (
            <g key={`div-${idx}-${div.y}`}>
              <line
                x1={container.x}
                y1={div.y}
                x2={container.x + container.width}
                y2={div.y}
                stroke={theme.containerStroke}
                strokeWidth="1.2"
                strokeDasharray="6 4"
              />
              {div.label && (
                <text
                  x={divLabelX}
                  y={div.y + 16}
                  textAnchor="start"
                  fill={theme.textSecondary}
                  fontSize="11.5"
                  fontFamily={theme.fontFamily}
                >
                  {`[${div.label}]`}
                </text>
              )}
            </g>
          );
        })}
      </g>
    );
  }

  if (isPackage) {
    const tabWidth = Math.max(72, Math.min(container.width * 0.6, container.label.length * 8 + 24));
    const tabHeight = 24;
    return (
      <g
        data-container-id={container.id}
        data-container-kind={container.kind}
        data-source-line={container.sourceLine}
        data-source-column={container.sourceColumn}
        onClick={handleClick}
        style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
      >
        <rect
          x={container.x}
          y={container.y}
          width={tabWidth}
          height={tabHeight}
          rx={3}
          fill={theme.containerHeaderFill}
          stroke={theme.containerStroke}
          strokeWidth="1.5"
        />
        <rect
          x={container.x}
          y={container.y + tabHeight - 2}
          width={container.width}
          height={Math.max(24, container.height - tabHeight + 2)}
          rx={3}
          fill={theme.containerFill}
          fillOpacity="0.45"
          stroke={theme.containerStroke}
          strokeWidth="1.5"
        />
        <text
          x={container.x + 10}
          y={container.y + 16}
          textAnchor="start"
          fill={theme.textPrimary}
          fontSize="12"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {container.label}
        </text>
      </g>
    );
  }

  if (isComposite) {
    const headerHeight = 28;
    return (
      <g
        data-container-id={container.id}
        data-container-kind={container.kind}
        data-source-line={container.sourceLine}
        data-source-column={container.sourceColumn}
        onClick={handleClick}
        style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
      >
        <rect
          x={container.x}
          y={container.y}
          width={container.width}
          height={container.height}
          rx={12}
          ry={12}
          fill={theme.containerFill}
          fillOpacity="0.45"
          stroke={theme.containerStroke}
          strokeWidth="1.6"
        />
        <line
          x1={container.x}
          y1={container.y + headerHeight}
          x2={container.x + container.width}
          y2={container.y + headerHeight}
          stroke={theme.containerStroke}
          strokeWidth="1.2"
        />
        <text
          x={container.x + 14}
          y={container.y + 19}
          textAnchor="start"
          fill={theme.textPrimary}
          fontSize="12.5"
          fontWeight="600"
          fontFamily={theme.fontFamily}
        >
          {container.label}
        </text>
      </g>
    );
  }

  // Default: Flowchart group / dashed container box
  return (
    <g
      data-container-id={container.id}
      data-container-kind={container.kind}
      data-source-line={container.sourceLine}
      data-source-column={container.sourceColumn}
      onClick={handleClick}
      style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
    >
      <rect
        x={container.x}
        y={container.y}
        width={container.width}
        height={container.height}
        rx={8}
        ry={8}
        fill={theme.containerFill}
        fillOpacity="0.45"
        stroke={theme.containerStroke}
        strokeWidth="1.5"
        strokeDasharray={container.dashed === false ? undefined : '6 4'}
      />
      <text
        x={container.x + 12}
        y={container.y + 19}
        textAnchor="start"
        fill={theme.textSecondary}
        fontSize="12"
        fontWeight="600"
        fontFamily={theme.fontFamily}
      >
        {container.label}
      </text>
    </g>
  );
}
