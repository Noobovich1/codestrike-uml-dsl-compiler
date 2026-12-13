export interface StandaloneSvgOptions {
  readonly width: number;
  readonly height: number;
  readonly backgroundColor?: string;
}

export interface SvgExportOptions extends StandaloneSvgOptions {
  readonly filename?: string;
}

export interface PngExportOptions extends SvgExportOptions {
  readonly scale?: number;
}

function escapeXmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function buildStandaloneSvgMarkup(
  innerMarkup: string,
  options: StandaloneSvgOptions,
): string {
  const width = Math.max(1, Math.ceil(options.width));
  const height = Math.max(1, Math.ceil(options.height));
  const bgRect = options.backgroundColor
    ? `<rect x="0" y="0" width="${width}" height="${height}" fill="${escapeXmlAttr(options.backgroundColor)}" />`
    : '';

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    bgRect,
    innerMarkup,
    '</svg>',
  ].join('');
}

export function serializeSvgElement(
  svgElement: SVGSVGElement,
  options: StandaloneSvgOptions,
): string {
  const width = Math.max(1, Math.ceil(options.width));
  const height = Math.max(1, Math.ceil(options.height));

  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  clone.setAttribute('viewBox', `0 0 ${width} ${height}`);
  clone.removeAttribute('style');
  clone.removeAttribute('class');

  const viewportLayer = clone.querySelector('[data-viewport-layer="true"]');
  if (viewportLayer) {
    viewportLayer.setAttribute('transform', 'translate(0, 0) scale(1)');
  }

  if (options.backgroundColor) {
    const existingBg = clone.querySelector('[data-canvas-bg="true"]');
    if (!existingBg) {
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bg.setAttribute('x', '0');
      bg.setAttribute('y', '0');
      bg.setAttribute('width', String(width));
      bg.setAttribute('height', String(height));
      bg.setAttribute('fill', options.backgroundColor);
      const defs = clone.querySelector('defs');
      if (defs?.nextSibling) {
        clone.insertBefore(bg, defs.nextSibling);
      } else {
        clone.insertBefore(bg, clone.firstChild);
      }
    }
  }

  const serializer = new XMLSerializer();
  return serializer.serializeToString(clone);
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadSvg(
  svgElement: SVGSVGElement,
  options: SvgExportOptions,
): void {
  const svgMarkup = serializeSvgElement(svgElement, options);
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  triggerBlobDownload(blob, options.filename ?? 'diagram.svg');
}

export function exportSvgToPng(
  svgElement: SVGSVGElement,
  options: PngExportOptions,
): Promise<void> {
  const scale = options.scale ?? 2;
  const width = Math.max(1, Math.ceil(options.width));
  const height = Math.max(1, Math.ceil(options.height));
  const svgMarkup = serializeSvgElement(svgElement, options);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  return new Promise<void>((resolve, reject) => {
    const img = new window.Image();

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(width * scale);
        canvas.height = Math.ceil(height * scale);

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Could not acquire 2D canvas context for PNG export.');
        }

        if (options.backgroundColor) {
          ctx.fillStyle = options.backgroundColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((pngBlob) => {
          URL.revokeObjectURL(svgUrl);
          if (!pngBlob) {
            reject(new Error('Failed to generate PNG blob from SVG canvas.'));
            return;
          }
          triggerBlobDownload(pngBlob, options.filename ?? 'diagram.png');
          resolve();
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(svgUrl);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      reject(new Error('Failed to load serialized SVG image for PNG export.'));
    };

    img.src = svgUrl;
  });
}
