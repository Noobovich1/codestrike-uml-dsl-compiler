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
 * Phase 0 stub — full cycle-safe unification, backtracking & tabling
 * will be implemented in feature/compiler-lp-oop-er.
 */
export function query(
  _kb: KnowledgeBase,
  _goals: readonly LogicAtom[],
): readonly Substitution[] {
  return [];
}
