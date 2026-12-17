import type { CompilerDiagnostic, DiagramKind } from '../core/ast';

export type UnaryFn<A, B> = (input: A) => B;

export function pipe<A, B>(a: A, fn1: UnaryFn<A, B>): B;
export function pipe<A, B, C>(a: A, fn1: UnaryFn<A, B>, fn2: UnaryFn<B, C>): C;
export function pipe<A, B, C, D>(
  a: A,
  fn1: UnaryFn<A, B>,
  fn2: UnaryFn<B, C>,
  fn3: UnaryFn<C, D>,
): D;
export function pipe<A, B, C, D, E>(
  a: A,
  fn1: UnaryFn<A, B>,
  fn2: UnaryFn<B, C>,
  fn3: UnaryFn<C, D>,
  fn4: UnaryFn<D, E>,
): E;
export function pipe<A, B, C, D, E, F>(
  a: A,
  fn1: UnaryFn<A, B>,
  fn2: UnaryFn<B, C>,
  fn3: UnaryFn<C, D>,
  fn4: UnaryFn<D, E>,
  fn5: UnaryFn<E, F>,
): F;
export function pipe<A, B, C, D, E, F, G>(
  a: A,
  fn1: UnaryFn<A, B>,
  fn2: UnaryFn<B, C>,
  fn3: UnaryFn<C, D>,
  fn4: UnaryFn<D, E>,
  fn5: UnaryFn<E, F>,
  fn6: UnaryFn<F, G>,
): G;
export function pipe(initial: unknown, ...fns: ReadonlyArray<UnaryFn<unknown, unknown>>): unknown {
  return fns.reduce((acc, fn) => fn(acc), initial);
}

export function identity<A>(value: A): A {
  return value;
}

export function compose<A, B, C>(f: UnaryFn<B, C>, g: UnaryFn<A, B>): UnaryFn<A, C> {
  return (x: A) => f(g(x));
}

export function curry<A, B, C>(fn: (a: A, b: B) => C): (a: A) => (b: B) => C {
  return (a: A) => (b: B) => fn(a, b);
}

export const map =
  <A, B>(fn: (item: A, index: number) => B) =>
  (items: readonly A[]): readonly B[] =>
    items.map(fn);

export const filter =
  <A>(predicate: (item: A, index: number) => boolean) =>
  (items: readonly A[]): readonly A[] =>
    items.filter(predicate);

export const reduce =
  <A, B>(fn: (acc: B, item: A, index: number) => B, initial: B) =>
  (items: readonly A[]): B =>
    items.reduce(fn, initial);

export const any =
  <A>(predicate: (item: A) => boolean) =>
  (items: readonly A[]): boolean =>
    items.some(predicate);

export const all =
  <A>(predicate: (item: A) => boolean) =>
  (items: readonly A[]): boolean =>
    items.every(predicate);

export const flatMap =
  <A, B>(fn: (item: A, index: number) => readonly B[]) =>
  (items: readonly A[]): readonly B[] =>
    items.flatMap(fn);

export const find =
  <A>(predicate: (item: A) => boolean) =>
  (items: readonly A[]): A | undefined =>
    items.find(predicate);

/**
 * Deduplicates an immutable array preserving the first occurrence for each key.
 */
export const uniqueBy =
  <A, K>(keyFn: (item: A) => K) =>
  (items: readonly A[]): readonly A[] => {
    const seen = new Set<K>();
    const result: A[] = [];
    for (const item of items) {
      const key = keyFn(item);
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
    return result;
  };

export function hasBlockingSyntaxErrors(diagnostics: readonly CompilerDiagnostic[]): boolean {
  return diagnostics.some(
    (d) => (d.type === 'LEXICAL' || d.type === 'SYNTAX') && d.severity === 'error',
  );
}

export function whenNoSyntaxErrors<T extends { readonly diagnostics: readonly CompilerDiagnostic[] }>(
  step: UnaryFn<T, T>,
): UnaryFn<T, T> {
  return (state: T): T => (hasBlockingSyntaxErrors(state.diagnostics) ? state : step(state));
}

export const checkDomain =
  (allowed: readonly DiagramKind[]) =>
  (
    actual: DiagramKind,
    constructName: string,
    line: number,
    column: number,
  ): readonly CompilerDiagnostic[] =>
    allowed.includes(actual)
      ? []
      : [
          {
            type: 'SEMANTIC',
            severity: 'error',
            line,
            column,
            message: `Domain Error: '${constructName}' cannot be used inside a '${actual}' diagram.`,
          },
        ];
