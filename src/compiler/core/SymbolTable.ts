import type { CompilerDiagnostic, SymbolEntry } from './ast';

export interface ScopeNode {
  readonly name: string;
  readonly parentName: string | null;
  readonly symbols: ReadonlyMap<string, SymbolEntry>;
  readonly children: ReadonlyMap<string, ScopeNode>;
}

export interface DefineSymbolResult {
  readonly table: SymbolTable;
  readonly duplicate?: SymbolEntry;
}

export interface SymbolDuplicate {
  readonly entry: SymbolEntry;
  readonly existing: SymbolEntry;
}

const MEMBER_KINDS = new Set<string>([
  'field',
  'method',
  'attribute',
  'enum_value',
]);

function isContainerMemberEntry(entry: SymbolEntry): boolean {
  return (
    MEMBER_KINDS.has(entry.kind) ||
    entry.scope.includes('::')
  );
}

function normalizeContainerScope(scope: string): string {
  if (scope.startsWith('Class::')) {
    return scope.slice('Class::'.length);
  }
  if (scope.startsWith('Entity::')) {
    return scope.slice('Entity::'.length);
  }
  if (scope.startsWith('Enum::')) {
    return scope.slice('Enum::'.length);
  }
  return scope;
}

function createEmptyScopeNode(name: string, parentName: string | null): ScopeNode {
  return {
    name,
    parentName,
    symbols: new Map<string, SymbolEntry>(),
    children: new Map<string, ScopeNode>(),
  };
}

function insertIntoScopeTree(
  root: ScopeNode,
  scopePath: readonly string[],
  entry: SymbolEntry,
): ScopeNode {
  if (scopePath.length === 0 || (scopePath.length === 1 && scopePath[0] === 'global')) {
    const nextSymbols = new Map(root.symbols);
    nextSymbols.set(entry.name, entry);
    return { ...root, symbols: nextSymbols };
  }

  const [head, ...tail] = scopePath;
  const existingChild = root.children.get(head) ?? createEmptyScopeNode(head, root.name);
  const updatedChild = insertIntoScopeTree(existingChild, tail, entry);
  const nextChildren = new Map(root.children);
  nextChildren.set(head, updatedChild);
  return { ...root, children: nextChildren };
}

function findScopeNode(
  root: ScopeNode,
  scopeName: string,
): ScopeNode | undefined {
  if (root.name === scopeName) {
    return root;
  }
  const direct = root.children.get(scopeName);
  if (direct) {
    return direct;
  }
  for (const child of root.children.values()) {
    const found = findScopeNode(child, scopeName);
    if (found) {
      return found;
    }
  }
  return undefined;
}

/**
 * Persistent (immutable) Scope Tree for the UML-DSL compiler.
 *
 * Separates:
 * - Diagram-global IDs (classes, interfaces, enums, entities, states, nodes, participants)
 * - Container-scoped members (`Class::field`, `Class::method`, `Entity::attr`)
 *   so e.g. `Customer.id` and `Order.id` never falsely collide.
 */
export class SymbolTable {
  readonly rootScope: ScopeNode;
  readonly globalIndex: ReadonlyMap<string, SymbolEntry>;
  readonly memberIndex: ReadonlyMap<string, SymbolEntry>;
  readonly entries: readonly SymbolEntry[];

  private constructor(
    rootScope: ScopeNode,
    globalIndex: ReadonlyMap<string, SymbolEntry>,
    memberIndex: ReadonlyMap<string, SymbolEntry>,
    entries: readonly SymbolEntry[],
  ) {
    this.rootScope = rootScope;
    this.globalIndex = globalIndex;
    this.memberIndex = memberIndex;
    this.entries = entries;
  }

  static empty(): SymbolTable {
    return new SymbolTable(
      createEmptyScopeNode('global', null),
      new Map<string, SymbolEntry>(),
      new Map<string, SymbolEntry>(),
      [],
    );
  }

  static fromEntries(entries: readonly SymbolEntry[]): {
    readonly table: SymbolTable;
    readonly duplicates: readonly SymbolDuplicate[];
  } {
    let table = SymbolTable.empty();
    const duplicates: SymbolDuplicate[] = [];

    for (const entry of entries) {
      const res = table.define(entry);
      table = res.table;
      if (res.duplicate) {
        duplicates.push({ entry, existing: res.duplicate });
      }
    }

    return { table, duplicates };
  }

  /**
   * Registers a diagram-global symbol (optionally nested under a lexical
   * parent scope such as a `package`, `composite`, or `group`).
   */
  defineGlobal(entry: SymbolEntry): DefineSymbolResult {
    const existing = this.globalIndex.get(entry.name);
    if (existing) {
      return { table: this, duplicate: existing };
    }

    const nextGlobal = new Map(this.globalIndex);
    nextGlobal.set(entry.name, entry);

    const scopePath =
      entry.scope && entry.scope !== 'global' ? [entry.scope] : ['global'];
    const nextRoot = insertIntoScopeTree(this.rootScope, scopePath, entry);

    return {
      table: new SymbolTable(
        nextRoot,
        nextGlobal,
        this.memberIndex,
        [...this.entries, entry],
      ),
    };
  }

  /**
   * Registers a container-scoped member (`Class::field`, `Class::method`,
   * `Entity::attr`) without polluting diagram-global IDs.
   */
  defineMember(
    containerName: string,
    entry: Omit<SymbolEntry, 'scope'> & { readonly scope?: string },
  ): DefineSymbolResult {
    const container = normalizeContainerScope(containerName);
    const memberKey = `${container}::${entry.name}`;
    const existing = this.memberIndex.get(memberKey);
    if (existing) {
      return { table: this, duplicate: existing };
    }

    const normalizedEntry: SymbolEntry = {
      name: entry.name,
      kind: entry.kind,
      scope: entry.scope ?? container,
      line: entry.line,
      column: entry.column,
      metadata: entry.metadata,
    };

    const nextMembers = new Map(this.memberIndex);
    nextMembers.set(memberKey, normalizedEntry);
    const nextRoot = insertIntoScopeTree(
      this.rootScope,
      [container],
      normalizedEntry,
    );

    return {
      table: new SymbolTable(
        nextRoot,
        this.globalIndex,
        nextMembers,
        [...this.entries, normalizedEntry],
      ),
    };
  }

  /**
   * Dispatches `defineMember` vs `defineGlobal` based on symbol kind/scope.
   */
  define(entry: SymbolEntry): DefineSymbolResult {
    if (isContainerMemberEntry(entry) && entry.scope && entry.scope !== 'global') {
      return this.defineMember(entry.scope, entry);
    }
    return this.defineGlobal(entry);
  }

  lookupGlobal(name: string): SymbolEntry | undefined {
    return this.globalIndex.get(name);
  }

  lookupMember(containerName: string, memberName: string): SymbolEntry | undefined {
    const container = normalizeContainerScope(containerName);
    return this.memberIndex.get(`${container}::${memberName}`);
  }

  /**
   * Looks up a symbol starting from `scope` and walking up to `global`.
   */
  lookup(name: string, scope = 'global'): SymbolEntry | undefined {
    if (scope !== 'global') {
      const container = normalizeContainerScope(scope);
      const member = this.memberIndex.get(`${container}::${name}`);
      if (member) {
        return member;
      }

      const scopeNode = findScopeNode(this.rootScope, container);
      const inScope = scopeNode?.symbols.get(name);
      if (inScope) {
        return inScope;
      }
    }

    return this.globalIndex.get(name);
  }

  getMembers(containerName: string): readonly SymbolEntry[] {
    const container = normalizeContainerScope(containerName);
    const prefix = `${container}::`;
    const result: SymbolEntry[] = [];
    for (const [key, entry] of this.memberIndex.entries()) {
      if (key.startsWith(prefix)) {
        result.push(entry);
      }
    }
    return result;
  }

  toArray(): readonly SymbolEntry[] {
    return this.entries;
  }
}

export function createSymbolTable(): SymbolTable {
  return SymbolTable.empty();
}

export function duplicateSymbolsToDiagnostics(
  duplicates: readonly SymbolDuplicate[],
): readonly CompilerDiagnostic[] {
  return duplicates.map(({ entry, existing }) => ({
    type: 'SEMANTIC',
    severity: 'error',
    line: entry.line,
    column: entry.column,
    message: `Duplicate symbol '${entry.name}' in scope '${entry.scope}' (first declared at line ${existing.line}, column ${existing.column}).`,
  }));
}
