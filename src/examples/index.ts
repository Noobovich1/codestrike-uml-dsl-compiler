import { FALLBACK_FLOW_STATE_EXAMPLES } from '../components/defaultExamples';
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
import type { ExampleCase } from './types';

export type { ExampleCase } from './types';
export {
  CLASS_ER_ERROR_EXAMPLES,
  CLASS_ER_EXAMPLES,
  CLASS_ER_VALID_EXAMPLES,
  SEQUENCE_ERROR_EXAMPLES,
  SEQUENCE_EXAMPLES,
  SEQUENCE_VALID_EXAMPLES,
};

export const VALID_EXAMPLES: readonly ExampleCase[] = [
  ...FALLBACK_FLOW_STATE_EXAMPLES,
  ...CLASS_ER_VALID_EXAMPLES,
  ...SEQUENCE_VALID_EXAMPLES,
];

export const ERROR_EXAMPLES: readonly ExampleCase[] = [
  ...CLASS_ER_ERROR_EXAMPLES,
  ...SEQUENCE_ERROR_EXAMPLES,
];

export const ALL_EXAMPLES: readonly ExampleCase[] = [
  ...VALID_EXAMPLES,
  ...ERROR_EXAMPLES,
];

export const DEFAULT_EXAMPLE_ID = 'sequence-payment-gateway';

export const DEFAULT_EXAMPLE: ExampleCase =
  ALL_EXAMPLES.find((example) => example.id === DEFAULT_EXAMPLE_ID) ??
  ALL_EXAMPLES[0];
