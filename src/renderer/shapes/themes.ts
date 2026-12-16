import type { DiagramTheme } from '../../compiler/core/ast';

export interface ThemePalette {
  readonly name: DiagramTheme;
  readonly canvasBg: string;
  readonly nodeFill: string;
  readonly nodeStroke: string;
  readonly nodeHeaderFill: string;
  readonly nodeHeaderText: string;
  readonly startFill: string;
  readonly startStroke: string;
  readonly stopFill: string;
  readonly stopStroke: string;
  readonly decisionFill: string;
  readonly decisionStroke: string;
  readonly noteFill: string;
  readonly noteStroke: string;
  readonly noteFoldFill: string;
  readonly containerFill: string;
  readonly containerStroke: string;
  readonly containerHeaderFill: string;
  readonly connectorStroke: string;
  readonly connectorLabelBg: string;
  readonly lifelineStroke: string;
  readonly activationFill: string;
  readonly activationStroke: string;
  readonly pseudoDarkFill: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly dividerStroke: string;
  readonly pkBadgeBg: string;
  readonly pkBadgeText: string;
  readonly fkBadgeBg: string;
  readonly fkBadgeText: string;
  readonly ukBadgeBg: string;
  readonly ukBadgeText: string;
  readonly fontFamily: string;
  readonly monoFontFamily: string;
}

const FONT_SANS = 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

export const THEME_PALETTES: Readonly<Record<DiagramTheme, ThemePalette>> = {
  default: {
    name: 'default',
    canvasBg: '#f8fafc',
    nodeFill: '#ffffff',
    nodeStroke: '#334155',
    nodeHeaderFill: '#1e293b',
    nodeHeaderText: '#f8fafc',
    startFill: '#dcfce7',
    startStroke: '#15803d',
    stopFill: '#fee2e2',
    stopStroke: '#b91c1c',
    decisionFill: '#fef9c3',
    decisionStroke: '#a16207',
    noteFill: '#fef3c7',
    noteStroke: '#d97706',
    noteFoldFill: '#fde68a',
    containerFill: '#f1f5f9',
    containerStroke: '#64748b',
    containerHeaderFill: '#e2e8f0',
    connectorStroke: '#334155',
    connectorLabelBg: '#ffffff',
    lifelineStroke: '#64748b',
    activationFill: '#dbeafe',
    activationStroke: '#2563eb',
    pseudoDarkFill: '#0f172a',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    dividerStroke: '#cbd5e1',
    pkBadgeBg: '#f59e0b',
    pkBadgeText: '#ffffff',
    fkBadgeBg: '#2563eb',
    fkBadgeText: '#ffffff',
    ukBadgeBg: '#7c3aed',
    ukBadgeText: '#ffffff',
    fontFamily: FONT_SANS,
    monoFontFamily: FONT_MONO,
  },
  neutral: {
    name: 'neutral',
    canvasBg: '#fafafa',
    nodeFill: '#f4f4f5',
    nodeStroke: '#52525b',
    nodeHeaderFill: '#3f3f46',
    nodeHeaderText: '#fafafa',
    startFill: '#e4e4e7',
    startStroke: '#3f3f46',
    stopFill: '#e4e4e7',
    stopStroke: '#27272a',
    decisionFill: '#f4f4f5',
    decisionStroke: '#52525b',
    noteFill: '#f4f4f5',
    noteStroke: '#71717a',
    noteFoldFill: '#d4d4d8',
    containerFill: '#f4f4f5',
    containerStroke: '#71717a',
    containerHeaderFill: '#e4e4e7',
    connectorStroke: '#3f3f46',
    connectorLabelBg: '#fafafa',
    lifelineStroke: '#71717a',
    activationFill: '#d4d4d8',
    activationStroke: '#52525b',
    pseudoDarkFill: '#18181b',
    textPrimary: '#18181b',
    textSecondary: '#52525b',
    dividerStroke: '#d4d4d8',
    pkBadgeBg: '#52525b',
    pkBadgeText: '#ffffff',
    fkBadgeBg: '#71717a',
    fkBadgeText: '#ffffff',
    ukBadgeBg: '#a1a1aa',
    ukBadgeText: '#18181b',
    fontFamily: FONT_SANS,
    monoFontFamily: FONT_MONO,
  },
  dark: {
    name: 'dark',
    canvasBg: '#0f172a',
    nodeFill: '#1e293b',
    nodeStroke: '#64748b',
    nodeHeaderFill: '#0284c7',
    nodeHeaderText: '#f8fafc',
    startFill: '#064e3b',
    startStroke: '#34d399',
    stopFill: '#7f1d1d',
    stopStroke: '#f87171',
    decisionFill: '#422006',
    decisionStroke: '#facc15',
    noteFill: '#3b2f13',
    noteStroke: '#f59e0b',
    noteFoldFill: '#5c4619',
    containerFill: '#131d31',
    containerStroke: '#475569',
    containerHeaderFill: '#1e293b',
    connectorStroke: '#94a3b8',
    connectorLabelBg: '#0f172a',
    lifelineStroke: '#64748b',
    activationFill: '#1d4ed8',
    activationStroke: '#60a5fa',
    pseudoDarkFill: '#e2e8f0',
    textPrimary: '#f1f5f9',
    textSecondary: '#94a3b8',
    dividerStroke: '#334155',
    pkBadgeBg: '#d97706',
    pkBadgeText: '#ffffff',
    fkBadgeBg: '#2563eb',
    fkBadgeText: '#ffffff',
    ukBadgeBg: '#7c3aed',
    ukBadgeText: '#ffffff',
    fontFamily: FONT_SANS,
    monoFontFamily: FONT_MONO,
  },
  forest: {
    name: 'forest',
    canvasBg: '#f0fdf4',
    nodeFill: '#ffffff',
    nodeStroke: '#166534',
    nodeHeaderFill: '#14532d',
    nodeHeaderText: '#f0fdf4',
    startFill: '#bbf7d0',
    startStroke: '#15803d',
    stopFill: '#fecaca',
    stopStroke: '#991b1b',
    decisionFill: '#ecfccb',
    decisionStroke: '#4d7c0f',
    noteFill: '#fef9c3',
    noteStroke: '#854d0e',
    noteFoldFill: '#fde047',
    containerFill: '#dcfce7',
    containerStroke: '#15803d',
    containerHeaderFill: '#bbf7d0',
    connectorStroke: '#166534',
    connectorLabelBg: '#f0fdf4',
    lifelineStroke: '#15803d',
    activationFill: '#bbf7d0',
    activationStroke: '#15803d',
    pseudoDarkFill: '#14532d',
    textPrimary: '#052e16',
    textSecondary: '#166534',
    dividerStroke: '#86efac',
    pkBadgeBg: '#ca8a04',
    pkBadgeText: '#ffffff',
    fkBadgeBg: '#0d9488',
    fkBadgeText: '#ffffff',
    ukBadgeBg: '#4d7c0f',
    ukBadgeText: '#ffffff',
    fontFamily: FONT_SANS,
    monoFontFamily: FONT_MONO,
  },
  base: {
    name: 'base',
    canvasBg: '#ffffff',
    nodeFill: '#fffbeb',
    nodeStroke: '#b45309',
    nodeHeaderFill: '#92400e',
    nodeHeaderText: '#fffbeb',
    startFill: '#dcfce7',
    startStroke: '#15803d',
    stopFill: '#fee2e2',
    stopStroke: '#b91c1c',
    decisionFill: '#ffedd5',
    decisionStroke: '#c2410c',
    noteFill: '#fef3c7',
    noteStroke: '#b45309',
    noteFoldFill: '#fde68a',
    containerFill: '#fefce8',
    containerStroke: '#a16207',
    containerHeaderFill: '#fef08a',
    connectorStroke: '#78350f',
    connectorLabelBg: '#ffffff',
    lifelineStroke: '#a16207',
    activationFill: '#fed7aa',
    activationStroke: '#c2410c',
    pseudoDarkFill: '#451a03',
    textPrimary: '#451a03',
    textSecondary: '#78350f',
    dividerStroke: '#fcd34d',
    pkBadgeBg: '#d97706',
    pkBadgeText: '#ffffff',
    fkBadgeBg: '#2563eb',
    fkBadgeText: '#ffffff',
    ukBadgeBg: '#9333ea',
    ukBadgeText: '#ffffff',
    fontFamily: FONT_SANS,
    monoFontFamily: FONT_MONO,
  },
};

export function getThemePalette(theme: DiagramTheme | undefined): ThemePalette {
  if (theme && theme in THEME_PALETTES) {
    return THEME_PALETTES[theme];
  }
  return THEME_PALETTES.default;
}
