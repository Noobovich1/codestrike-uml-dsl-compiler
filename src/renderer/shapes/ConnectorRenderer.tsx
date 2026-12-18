import type { MouseEvent } from 'react';
import type { SceneConnector, ScenePoint } from '../sceneTypes';
import { getMarkerUrl } from './markerUtils';
import type { ThemePalette } from './themes';

export interface ConnectorRendererProps {
  readonly connector: SceneConnector;
  readonly theme: ThemePalette;
  readonly markerPrefix: string;
  readonly onSelectLine?: (line: number, column?: number) => void;
}

function getMidpoint(points: readonly ScenePoint[]): ScenePoint {
  if (points.length === 0) {
    return { x: 0, y: 0 };
  }
  if (points.length === 1) {
    return points[0];
  }
  const midIdx = Math.floor((points.length - 1) / 2);
  const a = points[midIdx];
  const b = points[midIdx + 1];
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  };
}

function getEndpointOffset(from: ScenePoint, to: ScenePoint, dist: number): ScenePoint {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  if (Math.abs(dx) < Math.abs(dy)) {
    // Vertical segment: offset multiplicity label to the right of the line
    return {
      x: from.x + 18,
      y: from.y + (dy / len) * dist + 4,
    };
  }
  // Horizontal segment: offset multiplicity label above the line, clear of markers
  return {
    x: from.x + (dx / len) * dist,
    y: from.y + (dy / len) * dist - 10,
  };
}

export function ConnectorRenderer({
  connector,
  theme,
  markerPrefix,
  onSelectLine,
}: ConnectorRendererProps) {
  if (connector.points.length < 2) {
    return null;
  }

  const pointsAttr = connector.points.map((p) => `${p.x},${p.y}`).join(' ');
  const labelPos = connector.labelPosition ?? getMidpoint(connector.points);
  const startMarkerUrl = getMarkerUrl(markerPrefix, connector.startMarker);
  const endMarkerUrl = getMarkerUrl(markerPrefix, connector.endMarker);

  const isSelfMessage = Boolean(connector.metadata?.selfMessage);
  const labelText = connector.label?.trim();
  const labelWidth = labelText ? Math.max(24, labelText.length * 7 + 12) : 0;

  const first = connector.points[0];
  const second = connector.points[1];
  const last = connector.points[connector.points.length - 1];
  const beforeLast = connector.points[connector.points.length - 2];

  const fromLabelPos = connector.fromLabel
    ? getEndpointOffset(first, second, 26)
    : undefined;
  const toLabelPos = connector.toLabel
    ? getEndpointOffset(last, beforeLast, 26)
    : undefined;

  const handleClick = (e: MouseEvent<SVGGElement>) => {
    e.stopPropagation();
    onSelectLine?.(connector.sourceLine, connector.sourceColumn);
  };

  return (
    <g
      data-connector-id={connector.id}
      data-connector-kind={connector.kind}
      data-source-line={connector.sourceLine}
      data-source-column={connector.sourceColumn}
      onClick={handleClick}
      style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
    >
      {/* Wide transparent hit target for easy click-to-code */}
      <polyline
        points={pointsAttr}
        fill="none"
        stroke="transparent"
        strokeWidth="12"
      />

      {/* Visible connector line */}
      <polyline
        points={pointsAttr}
        fill="none"
        stroke={theme.connectorStroke}
        strokeWidth="1.6"
        strokeDasharray={connector.dashed ? '6 4' : undefined}
        markerStart={startMarkerUrl}
        markerEnd={endMarkerUrl}
        strokeLinejoin="round"
      />

      {/* Center / positioned label with background pill */}
      {labelText && (
        <g>
          <rect
            x={isSelfMessage ? labelPos.x - 4 : labelPos.x - labelWidth / 2}
            y={labelPos.y - 10}
            width={labelWidth}
            height={18}
            rx={4}
            fill={theme.connectorLabelBg}
            fillOpacity="0.92"
          />
          <text
            x={isSelfMessage ? labelPos.x + 2 : labelPos.x}
            y={labelPos.y + 3}
            textAnchor={isSelfMessage ? 'start' : 'middle'}
            fill={theme.textPrimary}
            fontSize="11.5"
            fontFamily={theme.fontFamily}
          >
            {labelText}
          </text>
        </g>
      )}

      {/* From multiplicity / role label */}
      {connector.fromLabel && fromLabelPos && (
        <text
          x={fromLabelPos.x}
          y={fromLabelPos.y}
          textAnchor="middle"
          fill={theme.textSecondary}
          fontSize="11"
          fontFamily={theme.fontFamily}
        >
          {connector.fromLabel}
        </text>
      )}

      {/* To multiplicity / role label */}
      {connector.toLabel && toLabelPos && (
        <text
          x={toLabelPos.x}
          y={toLabelPos.y}
          textAnchor="middle"
          fill={theme.textSecondary}
          fontSize="11"
          fontFamily={theme.fontFamily}
        >
          {connector.toLabel}
        </text>
      )}
    </g>
  );
}
