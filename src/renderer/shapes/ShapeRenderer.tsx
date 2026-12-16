import type { KeyboardEvent, MouseEvent } from 'react';
import type { SceneShape } from '../sceneTypes';
import { ClassBoxShape, ErEntityShape } from './ClassErShapes';
import {
  CircleConnectorShape,
  CylinderShape,
  DiamondShape,
  DogEarNoteShape,
  FinalStateShape,
  ForkJoinBarShape,
  HistoryStateShape,
  InitialStateShape,
  ParallelogramShape,
  PillShape,
  ProcessShape,
  StateBoxShape,
  SubroutineShape,
} from './FlowStateShapes';
import type { ThemePalette } from './themes';

export interface ShapeRendererProps {
  readonly shape: SceneShape;
  readonly theme: ThemePalette;
  readonly onSelectLine?: (line: number, column?: number) => void;
}

function renderShapeBody(shape: SceneShape, theme: ThemePalette) {
  switch (shape.kind) {
    case 'start':
    case 'stop':
    case 'terminal':
      return <PillShape shape={shape} theme={theme} />;
    case 'process':
    case 'step':
      return <ProcessShape shape={shape} theme={theme} />;
    case 'decision':
    case 'decide':
    case 'choice':
      return <DiamondShape shape={shape} theme={theme} />;
    case 'io':
    case 'input':
      return <ParallelogramShape shape={shape} theme={theme} />;
    case 'database':
      return <CylinderShape shape={shape} theme={theme} />;
    case 'subroutine':
      return <SubroutineShape shape={shape} theme={theme} />;
    case 'connector':
    case 'circle':
      return <CircleConnectorShape shape={shape} theme={theme} />;
    case 'state':
      return <StateBoxShape shape={shape} theme={theme} />;
    case 'initial':
      return <InitialStateShape shape={shape} theme={theme} />;
    case 'final':
      return <FinalStateShape shape={shape} theme={theme} />;
    case 'history':
      return <HistoryStateShape shape={shape} theme={theme} />;
    case 'fork':
    case 'join':
      return <ForkJoinBarShape shape={shape} theme={theme} />;
    case 'note':
      return <DogEarNoteShape shape={shape} theme={theme} />;
    case 'class':
    case 'abstract':
    case 'abstract-class':
    case 'interface':
    case 'enum':
      return <ClassBoxShape shape={shape} theme={theme} />;
    case 'entity':
      return <ErEntityShape shape={shape} theme={theme} />;
    default:
      return <ProcessShape shape={shape} theme={theme} />;
  }
}

export function ShapeRenderer({
  shape,
  theme,
  onSelectLine,
}: ShapeRendererProps) {
  const handleClick = (e: MouseEvent<SVGGElement>) => {
    e.stopPropagation();
    onSelectLine?.(shape.sourceLine, shape.sourceColumn);
  };

  const handleKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (onSelectLine && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.stopPropagation();
      onSelectLine(shape.sourceLine, shape.sourceColumn);
    }
  };

  return (
    <g
      role={onSelectLine ? 'button' : undefined}
      tabIndex={onSelectLine ? 0 : undefined}
      aria-label={
        onSelectLine
          ? `${shape.kind} ${shape.label}, line ${shape.sourceLine}`
          : undefined
      }
      data-shape-id={shape.id}
      data-shape-kind={shape.kind}
      data-source-line={shape.sourceLine}
      data-source-column={shape.sourceColumn}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{ cursor: onSelectLine ? 'pointer' : 'default' }}
    >
      {renderShapeBody(shape, theme)}
    </g>
  );
}
