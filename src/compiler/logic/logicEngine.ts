import type { LogicFact } from '../core/ast';

export interface LogicAtom {
  readonly predicate: string;
  readonly args: readonly string[];
}

export interface HornRule {
  readonly head: LogicAtom;
  readonly body: readonly LogicAtom[];
}

export type Substitution = Readonly<Record<string, string>>;

export interface KnowledgeBase {
  readonly facts: readonly LogicFact[];
  readonly rules: readonly HornRule[];
}

export function isLogicVariable(term: string): boolean {
  return term.startsWith('?') || term === '_';
}

function isNamedVariable(term: string): boolean {
  return term.startsWith('?');
}

export function fact(
  predicate: string,
  args: readonly string[],
  line?: number,
  column?: number,
): LogicFact {
  return { predicate, args, line, column };
}

export function atom(predicate: string, args: readonly string[]): LogicAtom {
  return { predicate, args };
}

export function rule(head: LogicAtom, body: readonly LogicAtom[]): HornRule {
  return { head, body };
}

export function createKnowledgeBase(
  facts: readonly LogicFact[] = [],
  rules: readonly HornRule[] = [],
): KnowledgeBase {
  return { facts, rules };
}

/**
 * Transitively resolves a term through a substitution map.
 */
export function resolveTerm(term: string, subst: Substitution): string {
  let current = term;
  const seen = new Set<string>();
  while (isNamedVariable(current) && Object.hasOwn(subst, current)) {
    if (seen.has(current)) {
      break;
    }
    seen.add(current);
    current = subst[current];
  }
  return current;
}

/**
 * Applies a substitution to every argument of a LogicAtom.
 */
export function applySubstitution(
  target: LogicAtom,
  subst: Substitution,
): LogicAtom {
  return {
    predicate: target.predicate,
    args: target.args.map((arg) => resolveTerm(arg, subst)),
  };
}

/**
 * Unifies two terms under an existing substitution.
 * Wildcard `_` matches any term without introducing a binding.
 */
export function unifyTerms(
  left: string,
  right: string,
  subst: Substitution,
): Substitution | null {
  const t1 = resolveTerm(left, subst);
  const t2 = resolveTerm(right, subst);

  if (t1 === '_' || t2 === '_') {
    return subst;
  }
  if (t1 === t2) {
    return subst;
  }
  if (isNamedVariable(t1)) {
    return { ...subst, [t1]: t2 };
  }
  if (isNamedVariable(t2)) {
    return { ...subst, [t2]: t1 };
  }
  return null;
}

/**
 * Unifies two LogicAtoms under an existing substitution.
 */
export function unifyAtoms(
  left: LogicAtom,
  right: LogicAtom,
  subst: Substitution,
): Substitution | null {
  if (left.predicate !== right.predicate || left.args.length !== right.args.length) {
    return null;
  }

  let current: Substitution = subst;
  for (let i = 0; i < left.args.length; i++) {
    const next = unifyTerms(left.args[i], right.args[i], current);
    if (next === null) {
      return null;
    }
    current = next;
  }
  return current;
}

function predicateKey(predicate: string, arity: number): string {
  return `${predicate}/${arity}`;
}

/**
 * Builds a canonical variant key for an atom so alpha-equivalent goals
 * (e.g. `ancestor(?X#1, ?X#1)` and `ancestor(?Y#4, ?Y#4)`) share the same key.
 */
function canonicalAtomKey(target: LogicAtom): string {
  const varIds = new Map<string, number>();
  let nextVarId = 0;

  const encodedArgs = target.args.map((arg) => {
    if (arg === '_') {
      return '_';
    }
    if (isNamedVariable(arg)) {
      let id = varIds.get(arg);
      if (id === undefined) {
        id = nextVarId++;
        varIds.set(arg, id);
      }
      return `$${id}`;
    }
    return `c:${JSON.stringify(arg)}`;
  });

  return `${target.predicate}(${encodedArgs.join(',')})`;
}

/**
 * Canonicalizes any remaining named variables in a derived answer atom
 * into deterministic `?__v0`, `?__v1`, ... names for table storage.
 */
function canonicalizeAnswerAtom(target: LogicAtom): LogicAtom {
  const varMap = new Map<string, string>();
  let nextIdx = 0;

  return {
    predicate: target.predicate,
    args: target.args.map((arg) => {
      if (!isNamedVariable(arg)) {
        return arg;
      }
      let renamed = varMap.get(arg);
      if (renamed === undefined) {
        renamed = `?__v${nextIdx++}`;
        varMap.set(arg, renamed);
      }
      return renamed;
    }),
  };
}

function renameAtomVars(target: LogicAtom, suffix: number): LogicAtom {
  return {
    predicate: target.predicate,
    args: target.args.map((arg) =>
      isNamedVariable(arg) ? `${arg}#${suffix}` : arg,
    ),
  };
}

function standardizeRuleApart(hornRule: HornRule, suffix: number): HornRule {
  return {
    head: renameAtomVars(hornRule.head, suffix),
    body: hornRule.body.map((bodyAtom) => renameAtomVars(bodyAtom, suffix)),
  };
}

interface TableEntry {
  readonly answerKeys: Set<string>;
  readonly answers: LogicAtom[];
}

/**
 * Cycle-safe Prolog-style inference engine supporting:
 * - Unification (with named `?Var` bindings and `_` wildcards)
 * - SLD Backtracking over conjunctions of goals
 * - Tabling + per-branch `visitedGoals` cycle-cutting with iterative fixpoint
 *   evaluation, guaranteeing clean termination and completeness on both
 *   right-recursive and left-/mutually-recursive cyclic graphs.
 */
export function query(
  kb: KnowledgeBase,
  goals: readonly LogicAtom[],
): readonly Substitution[] {
  if (goals.length === 0) {
    return [{}];
  }

  // Index facts and rules by predicate/arity for O(1) lookup.
  const factsByKey = new Map<string, LogicFact[]>();
  for (const f of kb.facts) {
    const key = predicateKey(f.predicate, f.args.length);
    const bucket = factsByKey.get(key);
    if (bucket) {
      bucket.push(f);
    } else {
      factsByKey.set(key, [f]);
    }
  }

  const rulesByKey = new Map<string, HornRule[]>();
  for (const r of kb.rules) {
    const key = predicateKey(r.head.predicate, r.head.args.length);
    const bucket = rulesByKey.get(key);
    if (bucket) {
      bucket.push(r);
    } else {
      rulesByKey.set(key, [r]);
    }
  }

  // Collect distinct named query variables for final projection.
  const queryVars: string[] = [];
  const queryVarSet = new Set<string>();
  for (const g of goals) {
    for (const arg of g.args) {
      if (isNamedVariable(arg) && !queryVarSet.has(arg)) {
        queryVarSet.add(arg);
        queryVars.push(arg);
      }
    }
  }

  const table = new Map<string, TableEntry>();
  let freshCounter = 1;
  let tableChanged = false;

  const getOrCreateTableEntry = (goalKey: string): TableEntry => {
    let entry = table.get(goalKey);
    if (!entry) {
      entry = { answerKeys: new Set<string>(), answers: [] };
      table.set(goalKey, entry);
    }
    return entry;
  };

  const recordAnswer = (entry: TableEntry, rawAnswer: LogicAtom): void => {
    const canonical = canonicalizeAnswerAtom(rawAnswer);
    const ansKey = canonicalAtomKey(canonical);
    if (!entry.answerKeys.has(ansKey)) {
      entry.answerKeys.add(ansKey);
      entry.answers.push(canonical);
      tableChanged = true;
    }
  };

  let evaluatedThisPass = new Set<string>();

  const solveSingleGoal = (
    instantiatedGoal: LogicAtom,
    visitedGoals: ReadonlySet<string>,
  ): readonly LogicAtom[] => {
    const goalKey = canonicalAtomKey(instantiatedGoal);
    const entry = getOrCreateTableEntry(goalKey);

    // Cycle-cutting: if this goal variant is already active on the current
    // derivation branch, do not recurse; return answers tabled so far.
    if (visitedGoals.has(goalKey)) {
      return entry.answers;
    }

    // Intra-iteration memoization: reuse answers already computed in this pass.
    if (evaluatedThisPass.has(goalKey)) {
      return entry.answers;
    }
    evaluatedThisPass.add(goalKey);

    const nextVisited = new Set(visitedGoals);
    nextVisited.add(goalKey);

    const pKey = predicateKey(
      instantiatedGoal.predicate,
      instantiatedGoal.args.length,
    );

    // 1. Match against ground/base facts.
    const matchingFacts = factsByKey.get(pKey);
    if (matchingFacts) {
      for (const f of matchingFacts) {
        const unified = unifyAtoms(instantiatedGoal, f, {});
        if (unified !== null) {
          recordAnswer(entry, applySubstitution(instantiatedGoal, unified));
        }
      }
    }

    // 2. Match against Horn rules with SLD backtracking.
    const matchingRules = rulesByKey.get(pKey);
    if (matchingRules) {
      for (const r of matchingRules) {
        const renamed = standardizeRuleApart(r, freshCounter++);
        const headSubst = unifyAtoms(instantiatedGoal, renamed.head, {});
        if (headSubst === null) {
          continue;
        }

        const bodySolutions = solveGoalList(renamed.body, headSubst, nextVisited);
        for (const sol of bodySolutions) {
          recordAnswer(entry, applySubstitution(instantiatedGoal, sol));
        }
      }
    }

    return entry.answers;
  };

  const solveGoalList = (
    remainingGoals: readonly LogicAtom[],
    subst: Substitution,
    visitedGoals: ReadonlySet<string>,
  ): readonly Substitution[] => {
    if (remainingGoals.length === 0) {
      return [subst];
    }

    const [firstGoal, ...restGoals] = remainingGoals;
    const instantiated = applySubstitution(firstGoal, subst);
    const answers = solveSingleGoal(instantiated, visitedGoals);

    const results: Substitution[] = [];
    for (const answerAtom of answers) {
      const freshAnswer = renameAtomVars(answerAtom, freshCounter++);
      const nextSubst = unifyAtoms(instantiated, freshAnswer, subst);
      if (nextSubst === null) {
        continue;
      }

      if (restGoals.length === 0) {
        results.push(nextSubst);
      } else {
        const tailSolutions = solveGoalList(restGoals, nextSubst, visitedGoals);
        for (const tailSol of tailSolutions) {
          results.push(tailSol);
        }
      }
    }

    return results;
  };

  // Iterative fixpoint tabling: repeat until no new tabled answers are derived.
  let rawSolutions: readonly Substitution[] = [];
  do {
    tableChanged = false;
    evaluatedThisPass = new Set<string>();
    rawSolutions = solveGoalList(goals, {}, new Set<string>());
  } while (tableChanged);

  // Project onto top-level query variables and deduplicate substitutions.
  const deduped: Substitution[] = [];
  const seenKeys = new Set<string>();

  for (const sol of rawSolutions) {
    const projected: Record<string, string> = {};
    const keyParts: string[] = [];

    for (const v of queryVars) {
      const resolved = resolveTerm(v, sol);
      if (!isNamedVariable(resolved) || queryVarSet.has(resolved)) {
        projected[v] = resolved;
        keyParts.push(`${v}=${JSON.stringify(resolved)}`);
      } else {
        keyParts.push(`${v}=<unbound>`);
      }
    }

    const dedupKey = keyParts.join('|');
    if (!seenKeys.has(dedupKey)) {
      seenKeys.add(dedupKey);
      deduped.push(projected);
    }
  }

  return deduped;
}
