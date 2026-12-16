const KNOWN_MARKERS = new Set<string>([
  'solid-arrow',
  'open-arrow',
  'hollow-triangle',
  'solid-diamond',
  'hollow-diamond',
  'er-one',
  'er-one-start',
  'er-zero-one',
  'er-zero-one-start',
  'er-many',
  'er-many-start',
  'er-zero-many',
  'er-zero-many-start',
]);

export function getMarkerUrl(
  idPrefix: string,
  markerName?: string,
): string | undefined {
  if (!markerName) {
    return undefined;
  }
  const normalized = markerName.trim();
  if (!KNOWN_MARKERS.has(normalized)) {
    return undefined;
  }
  return `url(#${idPrefix}-${normalized})`;
}
