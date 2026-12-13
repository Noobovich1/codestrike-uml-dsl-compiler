import type { ThemePalette } from './themes';

export interface SvgMarkerDefsProps {
  readonly idPrefix: string;
  readonly theme: ThemePalette;
}

export function SvgMarkerDefs({ idPrefix, theme }: SvgMarkerDefsProps) {
  const stroke = theme.connectorStroke;
  const fillBg = theme.canvasBg;

  return (
    <defs>
      {/* Solid filled arrow (Flowchart, State, Sequence sync message) */}
      <marker
        id={`${idPrefix}-solid-arrow`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="8"
        markerHeight="8"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 10 5 L 0 9 z" fill={stroke} />
      </marker>

      {/* Open V arrow (Class association/dependency, Sequence reply) */}
      <marker
        id={`${idPrefix}-open-arrow`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="8"
        markerHeight="8"
        orient="auto-start-reverse"
      >
        <path
          d="M 1 1 L 9 5 L 1 9"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>

      {/* Hollow triangle (Class extends / implements) */}
      <marker
        id={`${idPrefix}-hollow-triangle`}
        viewBox="0 0 12 12"
        refX="11"
        refY="6"
        markerWidth="10"
        markerHeight="10"
        orient="auto-start-reverse"
      >
        <path
          d="M 1 1 L 11 6 L 1 11 z"
          fill={fillBg}
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </marker>

      {/* Solid diamond (Class composition / contains) */}
      <marker
        id={`${idPrefix}-solid-diamond`}
        viewBox="0 0 14 10"
        refX="1"
        refY="5"
        markerWidth="12"
        markerHeight="9"
        orient="auto"
      >
        <path
          d="M 1 5 L 7 1 L 13 5 L 7 9 z"
          fill={stroke}
          stroke={stroke}
          strokeWidth="1.2"
        />
      </marker>

      {/* Hollow diamond (Class aggregation / aggregates) */}
      <marker
        id={`${idPrefix}-hollow-diamond`}
        viewBox="0 0 14 10"
        refX="1"
        refY="5"
        markerWidth="12"
        markerHeight="9"
        orient="auto"
      >
        <path
          d="M 1 5 L 7 1 L 13 5 L 7 9 z"
          fill={fillBg}
          stroke={stroke}
          strokeWidth="1.4"
        />
      </marker>

      {/* ER Crow's-foot: Exactly One (||) — end */}
      <marker
        id={`${idPrefix}-er-one`}
        viewBox="0 0 16 14"
        refX="15"
        refY="7"
        markerWidth="14"
        markerHeight="12"
        orient="auto"
      >
        <line x1="7" y1="2" x2="7" y2="12" stroke={stroke} strokeWidth="1.6" />
        <line x1="12" y1="2" x2="12" y2="12" stroke={stroke} strokeWidth="1.6" />
      </marker>

      {/* ER Crow's-foot: Exactly One (||) — start */}
      <marker
        id={`${idPrefix}-er-one-start`}
        viewBox="0 0 16 14"
        refX="1"
        refY="7"
        markerWidth="14"
        markerHeight="12"
        orient="auto"
      >
        <line x1="4" y1="2" x2="4" y2="12" stroke={stroke} strokeWidth="1.6" />
        <line x1="9" y1="2" x2="9" y2="12" stroke={stroke} strokeWidth="1.6" />
      </marker>

      {/* ER Crow's-foot: Zero or One (o|) — end */}
      <marker
        id={`${idPrefix}-er-zero-one`}
        viewBox="0 0 20 14"
        refX="19"
        refY="7"
        markerWidth="16"
        markerHeight="12"
        orient="auto"
      >
        <circle cx="6" cy="7" r="3.5" fill={fillBg} stroke={stroke} strokeWidth="1.5" />
        <line x1="14" y1="2" x2="14" y2="12" stroke={stroke} strokeWidth="1.6" />
      </marker>

      {/* ER Crow's-foot: Zero or One (|o) — start */}
      <marker
        id={`${idPrefix}-er-zero-one-start`}
        viewBox="0 0 20 14"
        refX="1"
        refY="7"
        markerWidth="16"
        markerHeight="12"
        orient="auto"
      >
        <line x1="6" y1="2" x2="6" y2="12" stroke={stroke} strokeWidth="1.6" />
        <circle cx="14" cy="7" r="3.5" fill={fillBg} stroke={stroke} strokeWidth="1.5" />
      </marker>

      {/* ER Crow's-foot: One or Many (|{) — end */}
      <marker
        id={`${idPrefix}-er-many`}
        viewBox="0 0 20 14"
        refX="19"
        refY="7"
        markerWidth="16"
        markerHeight="12"
        orient="auto"
      >
        <line x1="5" y1="2" x2="5" y2="12" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M 19 2 L 9 7 L 19 12 M 9 7 L 19 7"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </marker>

      {/* ER Crow's-foot: One or Many (}|) — start */}
      <marker
        id={`${idPrefix}-er-many-start`}
        viewBox="0 0 20 14"
        refX="1"
        refY="7"
        markerWidth="16"
        markerHeight="12"
        orient="auto"
      >
        <path
          d="M 1 2 L 11 7 L 1 12 M 1 7 L 11 7"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line x1="15" y1="2" x2="15" y2="12" stroke={stroke} strokeWidth="1.6" />
      </marker>

      {/* ER Crow's-foot: Zero or Many (o{) — end */}
      <marker
        id={`${idPrefix}-er-zero-many`}
        viewBox="0 0 22 14"
        refX="21"
        refY="7"
        markerWidth="18"
        markerHeight="12"
        orient="auto"
      >
        <circle cx="5.5" cy="7" r="3.5" fill={fillBg} stroke={stroke} strokeWidth="1.5" />
        <path
          d="M 21 2 L 11 7 L 21 12 M 11 7 L 21 7"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </marker>

      {/* ER Crow's-foot: Zero or Many (}o) — start */}
      <marker
        id={`${idPrefix}-er-zero-many-start`}
        viewBox="0 0 22 14"
        refX="1"
        refY="7"
        markerWidth="18"
        markerHeight="12"
        orient="auto"
      >
        <path
          d="M 1 2 L 11 7 L 1 12 M 1 7 L 11 7"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="16.5" cy="7" r="3.5" fill={fillBg} stroke={stroke} strokeWidth="1.5" />
      </marker>
    </defs>
  );
}
