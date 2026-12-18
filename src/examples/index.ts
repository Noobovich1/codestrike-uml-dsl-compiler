import {
  CLASS_ER_ERROR_EXAMPLES,
  CLASS_ER_EXAMPLES,
  CLASS_ER_VALID_EXAMPLES,
} from './classErExamples';
import {
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
} from './sequenceExamples';
import {
  STATE_FLOW_ERROR_EXAMPLES,
  STATE_FLOW_EXAMPLES,
  VALID_FLOWCHART_EXAMPLE,
  VALID_STATE_EXAMPLE,
} from './stateFlowExamples';
import type { ExampleCase } from './types';

export type { ExampleCase } from './types';
export {
  CLASS_ER_ERROR_EXAMPLES,
  CLASS_ER_EXAMPLES,
  CLASS_ER_VALID_EXAMPLES,
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
  STATE_FLOW_ERROR_EXAMPLES,
  STATE_FLOW_EXAMPLES,
  VALID_FLOWCHART_EXAMPLE,
  VALID_STATE_EXAMPLE,
};

export const BLANK_EXAMPLE: ExampleCase = {
  id: 'blank-scratchpad',
  title: 'Blank — Empty Scratchpad',
  diagramType: 'flowchart',
  category: 'valid',
  description: 'Start from a clean slate and write any UML DSL diagram.',
  code: '',
};

export const VALID_EXAMPLES: readonly ExampleCase[] = [
  BLANK_EXAMPLE,
  VALID_FLOWCHART_EXAMPLE,
  VALID_STATE_EXAMPLE,
  ...CLASS_ER_VALID_EXAMPLES,
  ...SEQUENCE_VALID_EXAMPLES,
];

export const ERROR_EXAMPLES: readonly ExampleCase[] = [
  ...STATE_FLOW_ERROR_EXAMPLES,
  ...CLASS_ER_ERROR_EXAMPLES,
  ...SEQUENCE_ERROR_EXAMPLES,
];

export const ALL_EXAMPLES: readonly ExampleCase[] = [
  ...VALID_EXAMPLES,
  ...ERROR_EXAMPLES,
];

export const DEFAULT_EXAMPLE_ID = BLANK_EXAMPLE.id;

export const DEFAULT_EXAMPLE: ExampleCase =
  ALL_EXAMPLES.find((example) => example.id === DEFAULT_EXAMPLE_ID) ??
  ALL_EXAMPLES[0];
