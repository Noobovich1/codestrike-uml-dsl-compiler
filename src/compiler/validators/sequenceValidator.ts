import type {
  CompilerDiagnostic,
  IRSequenceFragment,
  IRSequenceItem,
  ValidatorFn,
  ValidatorInput,
} from '../core/ast';
import { reduce } from '../fp/combinators';

const PARTICIPANT_ROLES: ReadonlySet<string> = new Set([
  'actor',
  'participant',
  'boundary',
  'control',
  'database',
]);

interface SourceLocation {
  readonly line: number;
  readonly column: number;
}

type DepthMap = Readonly<Record<string, number>>;
type LocationMap = Readonly<Record<string, SourceLocation>>;

interface ActivationState {
  readonly depths: DepthMap;
  readonly lastActivatedAt: LocationMap;
  readonly diagnostics: readonly CompilerDiagnostic[];
}

const EMPTY_ACTIVATION_STATE: ActivationState = {
  depths: {},
  lastActivatedAt: {},
  diagnostics: [],
};

function collectDeclaredParticipants(input: ValidatorInput): ReadonlySet<string> {
  const fromNodes = input.diagramIR.nodes
    .filter((node) => PARTICIPANT_ROLES.has(node.kind))
    .map((node) => node.id);

  const fromSymbols = input.symbolTable
    .filter((entry) => PARTICIPANT_ROLES.has(entry.kind))
    .map((entry) => entry.name);

  const fromFacts = input.logicFacts
    .filter((fact) => fact.predicate === 'participant' && fact.args.length > 0)
    .map((fact) => fact.args[0]);

  return new Set([...fromNodes, ...fromSymbols, ...fromFacts]);
}

function mergeBranchStates(
  states: readonly ActivationState[],
): Pick<ActivationState, 'depths' | 'lastActivatedAt'> {
  return reduce<ActivationState, Pick<ActivationState, 'depths' | 'lastActivatedAt'>>(
    (acc, branch) => {
      const mergedDepths: Record<string, number> = { ...acc.depths };
      const mergedLocations: Record<string, SourceLocation> = { ...acc.lastActivatedAt };

      for (const [participant, depth] of Object.entries(branch.depths)) {
        const current = mergedDepths[participant] ?? 0;
        if (depth > current) {
          mergedDepths[participant] = depth;
          const loc = branch.lastActivatedAt[participant];
          if (loc) {
            mergedLocations[participant] = loc;
          }
        } else if (mergedDepths[participant] === undefined) {
          mergedDepths[participant] = depth;
        }
      }

      for (const [participant, loc] of Object.entries(branch.lastActivatedAt)) {
        if (mergedLocations[participant] === undefined) {
          mergedLocations[participant] = loc;
        }
      }

      return {
        depths: mergedDepths,
        lastActivatedAt: mergedLocations,
      };
    },
    { depths: {}, lastActivatedAt: {} },
  )(states);
}

function validateFragmentActivations(
  state: ActivationState,
  fragment: IRSequenceFragment,
): ActivationState {
  if (fragment.branches.length === 0) {
    return state;
  }

  const branchInitial: ActivationState = {
    depths: state.depths,
    lastActivatedAt: state.lastActivatedAt,
    diagnostics: [],
  };

  const evaluatedBranches = fragment.branches.map((branch) =>
    validateActivationItems(branch.items, branchInitial),
  );

  const maySkipAllBranches =
    fragment.operator === 'opt' ||
    fragment.operator === 'loop' ||
    (fragment.operator === 'alt' && fragment.branches.length === 1);

  const mergeCandidates: readonly ActivationState[] = maySkipAllBranches
    ? [branchInitial, ...evaluatedBranches]
    : evaluatedBranches;

  const merged = mergeBranchStates(mergeCandidates);
  const branchDiagnostics = evaluatedBranches.flatMap((b) => b.diagnostics);

  return {
    depths: merged.depths,
    lastActivatedAt: merged.lastActivatedAt,
    diagnostics: [...state.diagnostics, ...branchDiagnostics],
  };
}

function stepActivation(
  state: ActivationState,
  item: IRSequenceItem,
): ActivationState {
  switch (item.kind) {
    case 'activate': {
      const currentDepth = state.depths[item.participant] ?? 0;
      return {
        depths: {
          ...state.depths,
          [item.participant]: currentDepth + 1,
        },
        lastActivatedAt: {
          ...state.lastActivatedAt,
          [item.participant]: {
            line: item.sourceLine,
            column: item.sourceColumn,
          },
        },
        diagnostics: state.diagnostics,
      };
    }

    case 'deactivate': {
      const currentDepth = state.depths[item.participant] ?? 0;
      if (currentDepth <= 0) {
        return {
          ...state,
          diagnostics: [
            ...state.diagnostics,
            {
              type: 'SEMANTIC',
              severity: 'error',
              line: item.sourceLine,
              column: item.sourceColumn,
              message: `Activation Error: Cannot deactivate '${item.participant}' because it is not currently active (depth is 0).`,
            },
          ],
        };
      }
      return {
        ...state,
        depths: {
          ...state.depths,
          [item.participant]: currentDepth - 1,
        },
      };
    }

    case 'fragment':
      return validateFragmentActivations(state, item);

    case 'message':
    case 'note':
      return state;
  }
}

function validateActivationItems(
  items: readonly IRSequenceItem[],
  initial: ActivationState,
): ActivationState {
  return reduce<IRSequenceItem, ActivationState>(stepActivation, initial)(items);
}

function collectUnclosedActivationWarnings(
  state: ActivationState,
): readonly CompilerDiagnostic[] {
  return Object.entries(state.depths)
    .filter(([, depth]) => depth > 0)
    .map(([participant, depth]) => {
      const location = state.lastActivatedAt[participant] ?? { line: 1, column: 1 };
      return {
        type: 'SEMANTIC',
        severity: 'warning',
        line: location.line,
        column: location.column,
        message: `Activation Warning: Participant '${participant}' is still active at the end of the sequence diagram (unclosed depth: ${depth}).`,
      };
    });
}

function uniqueNames(names: readonly string[]): readonly string[] {
  return [...new Set(names.filter((name) => name.length > 0))];
}

function makeUndeclaredDiagnostic(
  participant: string,
  context: string,
  line: number,
  column: number,
): CompilerDiagnostic {
  return {
    type: 'SEMANTIC',
    severity: 'error',
    line,
    column,
    message: `Undeclared Participant: '${participant}' referenced in ${context} has not been declared.`,
  };
}

function collectUndeclaredDiagnostics(
  items: readonly IRSequenceItem[],
  declared: ReadonlySet<string>,
): readonly CompilerDiagnostic[] {
  return reduce<IRSequenceItem, readonly CompilerDiagnostic[]>((acc, item) => {
    switch (item.kind) {
      case 'message': {
        const missing = uniqueNames([item.from, item.to])
          .filter((name) => !declared.has(name))
          .map((name) =>
            makeUndeclaredDiagnostic(name, 'message', item.sourceLine, item.sourceColumn),
          );
        return [...acc, ...missing];
      }

      case 'activate':
      case 'deactivate': {
        if (!declared.has(item.participant)) {
          return [
            ...acc,
            makeUndeclaredDiagnostic(
              item.participant,
              item.kind,
              item.sourceLine,
              item.sourceColumn,
            ),
          ];
        }
        return acc;
      }

      case 'note': {
        const missing = uniqueNames(item.targets)
          .filter((name) => !declared.has(name))
          .map((name) =>
            makeUndeclaredDiagnostic(name, 'note', item.sourceLine, item.sourceColumn),
          );
        return [...acc, ...missing];
      }

      case 'fragment': {
        const nested = item.branches.flatMap((branch) =>
          collectUndeclaredDiagnostics(branch.items, declared),
        );
        return [...acc, ...nested];
      }
    }
  }, [])(items);
}

/**
 * Semantic Rule 6 — Branch-Aware Activation Balance & Participant Verification.
 *
 * Pure FP validator over `IRSequenceItem` trees:
 * 1. Tracks per-participant activation depth using immutable depth maps forked
 *    across `alt`/`else`/`opt`/`loop`/`par` branches.
 * 2. Emits `SEMANTIC` `error` on `deactivate` at depth 0.
 * 3. Emits non-blocking `SEMANTIC` `warning` for participants left active at end.
 * 4. Post-pass verifies all participants referenced in messages, activations,
 *    and notes are declared.
 */
export const validateSequence: ValidatorFn = (
  input: ValidatorInput,
): readonly CompilerDiagnostic[] => {
  if (input.diagramIR.diagramType !== 'sequence') {
    return [];
  }

  const items = input.diagramIR.sequenceItems ?? [];
  if (items.length === 0) {
    return [];
  }

  const finalState = validateActivationItems(items, EMPTY_ACTIVATION_STATE);
  const unclosedWarnings = collectUnclosedActivationWarnings(finalState);
  const declared = collectDeclaredParticipants(input);
  const undeclaredErrors = collectUndeclaredDiagnostics(items, declared);

  return [...finalState.diagnostics, ...unclosedWarnings, ...undeclaredErrors].sort(
    (a, b) => a.line - b.line || a.column - b.column,
  );
};
