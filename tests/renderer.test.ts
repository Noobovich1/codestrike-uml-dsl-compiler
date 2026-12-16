import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { CompilationResult, DiagramIR, DiagramTheme } from '../src/compiler/core/ast';
import { layoutSequenceDiagram } from '../src/renderer/layout/sequenceLayout';
import type {
  SceneConnector,
  SceneContainer,
  SceneGraph,
  SceneLifeline,
  SceneShape,
} from '../src/renderer/sceneTypes';
import {
  DEFAULT_VIEWPORT,
  MAX_ZOOM,
  MIN_ZOOM,
  clampZoom,
  resetViewport,
  zoomAtPoint,
  zoomIn,
  zoomOut,
} from '../src/renderer/viewport';
import {
  THEME_PALETTES,
  getThemePalette,
} from '../src/renderer/shapes/themes';
import {
  ConnectorRenderer,
  ContainerRenderer,
  LifelineRenderer,
  ShapeRenderer,
  SvgMarkerDefs,
  getMarkerUrl,
} from '../src/renderer/shapes';
import { buildStandaloneSvgMarkup } from '../src/renderer/svgExport';
import { SvgDiagramCanvas } from '../src/renderer/SvgDiagramCanvas';

describe('Viewport Math (Zoom / Pan / Reset)', () => {
  it('clamps zoom values within [MIN_ZOOM, MAX_ZOOM]', () => {
    expect(clampZoom(0.05)).toBe(MIN_ZOOM);
    expect(clampZoom(10)).toBe(MAX_ZOOM);
    expect(clampZoom(1.25)).toBe(1.25);
  });

  it('zooms in, zooms out, and resets viewport cleanly', () => {
    const zoomedIn = zoomIn(DEFAULT_VIEWPORT);
    expect(zoomedIn.scale).toBeGreaterThan(1);

    const zoomedOut = zoomOut(DEFAULT_VIEWPORT);
    expect(zoomedOut.scale).toBeLessThan(1);

    const panned = { scale: 1.8, translateX: 120, translateY: -80 };
    expect(resetViewport()).toEqual(DEFAULT_VIEWPORT);
    expect(zoomAtPoint(panned, 2.0, { x: 200, y: 150 }).scale).toBeCloseTo(2.0);
  });
});

describe('Theme Palettes', () => {
  it('provides distinct immutable palettes for all 5 DiagramTheme values', () => {
    const themes: readonly DiagramTheme[] = [
      'default',
      'neutral',
      'dark',
      'forest',
      'base',
    ];
    for (const name of themes) {
      const palette = getThemePalette(name);
      expect(palette).toBe(THEME_PALETTES[name]);
      expect(palette.canvasBg).toMatch(/^#/);
      expect(palette.nodeFill).toMatch(/^#/);
      expect(palette.nodeStroke).toMatch(/^#/);
      expect(palette.textPrimary).toMatch(/^#/);
      expect(palette.pkBadgeBg).toMatch(/^#/);
      expect(palette.fkBadgeBg).toMatch(/^#/);
      expect(palette.ukBadgeBg).toMatch(/^#/);
    }
    expect(getThemePalette('dark').canvasBg).not.toBe(
      getThemePalette('default').canvasBg,
    );
  });
});

describe('SVG Markers & Connectors', () => {
  it('renders all UML arrow and ER crow-foot marker definitions with scoped IDs', () => {
    const theme = getThemePalette('default');
    const html = renderToStaticMarkup(
      createElement(
        'svg',
        null,
        createElement(SvgMarkerDefs, { idPrefix: 'diag1', theme }),
      ),
    );

    expect(html).not.toContain('foreignObject');
    for (const markerName of [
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
    ]) {
      expect(html).toContain(`id="diag1-${markerName}"`);
    }
    expect(getMarkerUrl('diag1', 'solid-arrow')).toBe('url(#diag1-solid-arrow)');
    expect(getMarkerUrl('diag1', undefined)).toBeUndefined();
  });

  it('renders connector polyline, dashed stroke, markers, label, multiplicities, and sourceLine', () => {
    const theme = getThemePalette('default');
    const connector: SceneConnector = {
      id: 'c1',
      fromId: 'A',
      toId: 'B',
      kind: 'composition',
      points: [
        { x: 100, y: 100 },
        { x: 300, y: 100 },
      ],
      label: 'contains',
      fromLabel: '1',
      toLabel: '0..*',
      dashed: true,
      startMarker: 'solid-diamond',
      endMarker: 'open-arrow',
      sourceLine: 14,
      sourceColumn: 3,
    };

    const html = renderToStaticMarkup(
      createElement(
        'svg',
        null,
        createElement(ConnectorRenderer, {
          connector,
          theme,
          markerPrefix: 'm',
        }),
      ),
    );

    expect(html).toContain('data-source-line="14"');
    expect(html).toContain('stroke-dasharray');
    expect(html).toContain('marker-start="url(#m-solid-diamond)"');
    expect(html).toContain('marker-end="url(#m-open-arrow)"');
    expect(html).toContain('contains');
    expect(html).toContain('0..*');
    expect(html).not.toContain('foreignObject');
  });
});

describe('Shape Primitives for All 5 UML Domains', () => {
  const theme = getThemePalette('default');

  const renderShape = (shape: SceneShape): string =>
    renderToStaticMarkup(
      createElement(
        'svg',
        null,
        createElement(ShapeRenderer, { shape, theme }),
      ),
    );

  it('renders Flowchart shapes (start, stop, process, decision, io, database, subroutine, circle) and applies style overrides', () => {
    const kinds = [
      'start',
      'stop',
      'process',
      'decision',
      'io',
      'database',
      'subroutine',
      'connector',
    ];

    for (const kind of kinds) {
      const html = renderShape({
        id: `n-${kind}`,
        kind,
        label: `Label ${kind}`,
        x: 20,
        y: 30,
        width: 140,
        height: 52,
        style: kind === 'process' ? { fill: '#bbf', stroke: '#333', color: '#111' } : undefined,
        sourceLine: 5,
      });

      expect(html).toContain('data-source-line="5"');
      expect(html).toContain(`Label ${kind}`);
      expect(html).not.toContain('foreignObject');

      if (kind === 'process') {
        expect(html).toContain('fill="#bbf"');
        expect(html).toContain('stroke="#333"');
      }
      if (kind === 'decision' || kind === 'io') {
        expect(html).toContain('<polygon');
      }
      if (kind === 'connector') {
        expect(html).toContain('<circle');
      }
      if (kind === 'database') {
        expect(html).toContain('<ellipse');
      }
    }
  });

  it('renders State Machine shapes (initial, final, state with actions, history, choice, fork, join, note)', () => {
    const stateHtml = renderShape({
      id: 'st-active',
      kind: 'state',
      label: 'Active',
      x: 10,
      y: 10,
      width: 180,
      height: 84,
      metadata: {
        actions: [
          { trigger: 'entry', text: 'init()' },
          { trigger: 'exit', text: 'cleanup()' },
        ],
      },
      sourceLine: 9,
    });
    expect(stateHtml).toContain('Active');
    expect(stateHtml).toContain('entry / init()');
    expect(stateHtml).toContain('exit / cleanup()');

    const historyHtml = renderShape({
      id: 'h1',
      kind: 'history',
      label: 'H',
      x: 0,
      y: 0,
      width: 28,
      height: 28,
      sourceLine: 11,
    });
    expect(historyHtml).toContain('<circle');
    expect(historyHtml).toContain('>H<');

    for (const kind of ['initial', 'final', 'choice', 'fork', 'join', 'note']) {
      const html = renderShape({
        id: `s-${kind}`,
        kind,
        label: kind === 'note' ? 'Encrypted session' : kind,
        x: 0,
        y: 0,
        width: 100,
        height: 40,
        sourceLine: 12,
      });
      expect(html).toContain('data-source-line="12"');
      expect(html).not.toContain('foreignObject');
    }
  });

  it('renders Class Diagram compartment boxes (class, abstract, interface, enum) with stereotypes, generics, and visibility prefixes', () => {
    const classHtml = renderShape({
      id: 'Cart',
      kind: 'class',
      label: 'Cart',
      x: 0,
      y: 0,
      width: 220,
      height: 140,
      metadata: {
        generic: 'T',
        members: [
          {
            kind: 'field',
            visibility: 'private',
            name: 'items',
            typeRef: 'List<T>',
            sourceLine: 4,
            sourceColumn: 5,
          },
          {
            kind: 'method',
            visibility: 'public',
            name: 'add',
            params: [{ name: 'item', typeRef: 'T' }],
            returnType: 'void',
            sourceLine: 5,
            sourceColumn: 5,
          },
        ],
      },
      sourceLine: 3,
    });

    expect(classHtml).toContain('Cart&lt;T&gt;');
    expect(classHtml).toContain('- items: List&lt;T&gt;');
    expect(classHtml).toContain('+ add(item: T): void');
    expect(classHtml).not.toContain('foreignObject');

    const ifaceHtml = renderShape({
      id: 'Identifiable',
      kind: 'interface',
      label: 'Identifiable',
      x: 0,
      y: 0,
      width: 180,
      height: 90,
      sourceLine: 2,
    });
    expect(ifaceHtml).toContain('«interface»');

    const abstractHtml = renderShape({
      id: 'Entity',
      kind: 'abstract',
      label: 'Entity',
      x: 0,
      y: 0,
      width: 180,
      height: 90,
      sourceLine: 6,
    });
    expect(abstractHtml).toContain('«abstract»');
    expect(abstractHtml).toContain('font-style="italic"');

    const enumHtml = renderShape({
      id: 'Role',
      kind: 'enum',
      label: 'Role',
      x: 0,
      y: 0,
      width: 160,
      height: 100,
      metadata: { enumValues: ['ADMIN', 'USER'] },
      sourceLine: 10,
    });
    expect(enumHtml).toContain('«enumeration»');
    expect(enumHtml).toContain('ADMIN');
    expect(enumHtml).toContain('USER');
  });

  it('renders ER Entity tables with PK, FK, and UK badges', () => {
    const erHtml = renderShape({
      id: 'Order',
      kind: 'entity',
      label: 'Order',
      x: 0,
      y: 0,
      width: 240,
      height: 130,
      metadata: {
        attributes: [
          { name: 'id', typeRef: 'int', constraints: ['primary'], sourceLine: 3, sourceColumn: 5 },
          { name: 'user_id', typeRef: 'int', constraints: ['ref'], sourceLine: 4, sourceColumn: 5 },
          { name: 'code', typeRef: 'string', constraints: ['unique'], sourceLine: 5, sourceColumn: 5 },
        ],
      },
      sourceLine: 2,
    });

    expect(erHtml).toContain('Order');
    expect(erHtml).toContain('PK');
    expect(erHtml).toContain('FK');
    expect(erHtml).toContain('UK');
    expect(erHtml).toContain('user_id');
    expect(erHtml).not.toContain('foreignObject');
  });

  it('renders Sequence lifelines (actor, participant, boundary, control, database) and activation bars', () => {
    const roles = ['actor', 'participant', 'boundary', 'control', 'database'];
    for (const role of roles) {
      const lifeline: SceneLifeline = {
        id: `ll-${role}`,
        participantId: role,
        label: `Role ${role}`,
        role,
        x: 120,
        topY: 96,
        bottomY: 360,
        activations: [
          { startY: 130, endY: 220, depth: 1, sourceLine: 8 },
          { startY: 150, endY: 200, depth: 2, sourceLine: 9 },
        ],
        sourceLine: 3,
      };
      const html = renderToStaticMarkup(
        createElement(
          'svg',
          null,
          createElement(LifelineRenderer, { lifeline, theme }),
        ),
      );
      expect(html).toContain(`Role ${role}`);
      expect(html).toContain('data-source-line="3"');
      expect(html).toContain('data-source-line="8"');
      expect(html).toContain('data-source-line="9"');
      expect(html).not.toContain('foreignObject');
    }
  });

  it('renders containers across domains (group, composite, package, alt/par/loop/opt with dividers)', () => {
    const containers: readonly SceneContainer[] = [
      { id: 'g1', kind: 'group', label: 'Processing', x: 10, y: 10, width: 200, height: 150, dashed: true, sourceLine: 4 },
      { id: 'c1', kind: 'composite', label: 'SubFlow', x: 10, y: 10, width: 220, height: 160, sourceLine: 6 },
      { id: 'p1', kind: 'package', label: 'Domain', x: 10, y: 10, width: 260, height: 180, sourceLine: 2 },
      {
        id: 'f1',
        kind: 'alt',
        label: 'Valid',
        x: 20,
        y: 120,
        width: 340,
        height: 180,
        dividers: [{ y: 210, label: 'Invalid' }],
        sourceLine: 10,
      },
    ];

    for (const container of containers) {
      const html = renderToStaticMarkup(
        createElement(
          'svg',
          null,
          createElement(ContainerRenderer, { container, theme }),
        ),
      );
      expect(html).toContain(container.label);
      expect(html).toContain(`data-source-line="${container.sourceLine}"`);
      expect(html).not.toContain('foreignObject');
      if (container.kind === 'alt') {
        expect(html).toContain('alt');
        expect(html).toContain('[Valid]');
        expect(html).toContain('[Invalid]');
      }
    }
  });
});

describe('SvgDiagramCanvas & Standalone SVG Export', () => {
  const sampleScene: SceneGraph = {
    width: 480,
    height: 320,
    theme: 'dark',
    containers: [],
    shapes: [
      {
        id: 'S',
        kind: 'start',
        label: 'Start',
        x: 40,
        y: 40,
        width: 120,
        height: 44,
        sourceLine: 2,
      },
    ],
    connectors: [],
  };

  it('renders a clear error screen when result.success is false', () => {
    const failedResult: CompilationResult = {
      success: false,
      diagramType: 'sequence',
      diagnostics: [
        {
          type: 'SEMANTIC',
          severity: 'error',
          line: 7,
          column: 3,
          message: 'Cannot deactivate API at depth 0',
        },
      ],
      symbolTable: [],
      logicFacts: [],
    };

    const html = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: failedResult }),
    );
    expect(html).toContain('Cannot deactivate API at depth 0');
    expect(html).toContain('Ln 7');
    expect(html).toContain('SEMANTIC');
  });

  it('renders SVG diagram with zero foreignObject and toolbar controls when compilation succeeds', () => {
    const okResult: CompilationResult = {
      success: true,
      diagramType: 'flowchart',
      sceneGraph: sampleScene,
      diagnostics: [
        {
          type: 'SEMANTIC',
          severity: 'warning',
          line: 5,
          column: 1,
          message: 'Unreachable node',
        },
      ],
      symbolTable: [],
      logicFacts: [],
    };

    const html = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: okResult }),
    );
    expect(html).toContain('<svg');
    expect(html).toContain('role="group"');
    expect(html).toContain('Start');
    expect(html).toContain('data-source-line="2"');
    expect(html).toContain('100%');
    expect(html).toContain('aria-label="Zoom in"');
    expect(html).toContain('aria-label="Zoom out"');
    expect(html).toContain('aria-label="Reset zoom and pan"');
    expect(html).not.toContain('foreignObject');
  });

  it('builds standalone SVG XML markup with xmlns, viewBox, and background', () => {
    const xml = buildStandaloneSvgMarkup('<g><rect x="0" y="0" width="10" height="10"/></g>', {
      width: 480,
      height: 320,
      backgroundColor: '#ffffff',
    });
    expect(xml).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(xml).toContain('viewBox="0 0 480 320"');
    expect(xml).toContain('width="480"');
    expect(xml).toContain('height="320"');
    expect(xml).toContain('fill="#ffffff"');
    expect(xml).not.toContain('foreignObject');
  });

  it('integrates end-to-end with layoutSequenceDiagram across all sequence primitives', () => {
    const ir: DiagramIR = {
      diagramType: 'sequence',
      title: 'Auth Flow',
      direction: 'TB',
      theme: 'forest',
      autonumber: true,
      nodes: [
        { id: 'U', label: 'User', kind: 'actor', sourceLine: 2, sourceColumn: 1 },
        { id: 'UI', label: 'Login UI', kind: 'boundary', sourceLine: 3, sourceColumn: 1 },
        { id: 'Ctrl', label: 'Auth Ctrl', kind: 'control', sourceLine: 4, sourceColumn: 1 },
        { id: 'DB', label: 'Users DB', kind: 'database', sourceLine: 5, sourceColumn: 1 },
      ],
      edges: [],
      groups: [],
      sequenceItems: [
        { kind: 'message', from: 'U', to: 'UI', label: 'Submit login', dashed: false, sourceLine: 7, sourceColumn: 1 },
        { kind: 'activate', participant: 'UI', sourceLine: 8, sourceColumn: 1 },
        { kind: 'message', from: 'UI', to: 'Ctrl', label: 'verify()', dashed: false, sourceLine: 9, sourceColumn: 1 },
        {
          kind: 'fragment',
          operator: 'alt',
          branches: [
            {
              label: 'Valid',
              items: [
                { kind: 'message', from: 'Ctrl', to: 'DB', label: 'queryUser()', dashed: false, sourceLine: 11, sourceColumn: 3 },
                { kind: 'message', from: 'DB', to: 'Ctrl', label: 'userRecord', dashed: true, sourceLine: 12, sourceColumn: 3 },
              ],
            },
            {
              label: 'Invalid',
              items: [
                { kind: 'message', from: 'Ctrl', to: 'UI', label: '401 Error', dashed: true, sourceLine: 14, sourceColumn: 3 },
              ],
            },
          ],
          sourceLine: 10,
          sourceColumn: 1,
        },
        { kind: 'deactivate', participant: 'UI', sourceLine: 16, sourceColumn: 1 },
        { kind: 'note', position: 'over', targets: ['U', 'Ctrl'], text: 'Session encrypted', sourceLine: 17, sourceColumn: 1 },
      ],
    };

    const sceneGraph = layoutSequenceDiagram(ir);
    const compiled: CompilationResult = {
      success: true,
      diagramType: 'sequence',
      diagramIR: ir,
      sceneGraph,
      diagnostics: [],
      symbolTable: [],
      logicFacts: [],
    };

    const html = renderToStaticMarkup(
      createElement(SvgDiagramCanvas, { result: compiled }),
    );
    expect(html).toContain('1. Submit login');
    expect(html).toContain('2. verify()');
    expect(html).toContain('3. queryUser()');
    expect(html).toContain('[Valid]');
    expect(html).toContain('[Invalid]');
    expect(html).toContain('Session encrypted');
    expect(html).toContain('fill="#f0fdf4"');
    expect(html).not.toContain('foreignObject');
  });
});
