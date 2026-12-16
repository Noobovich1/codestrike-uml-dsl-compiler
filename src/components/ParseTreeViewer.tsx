import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import type { ParseTreeNode } from '../compiler/core/ast';
import {
  collectExpandablePaths,
  collectExpandablePathsUpToDepth,
  countParseTreeNodes,
} from './ideHelpers';

export interface ParseTreeViewerProps {
  readonly root?: ParseTreeNode;
  readonly onJumpToLine?: (line: number, column?: number) => void;
}

interface TreeNodeRowProps {
  readonly node: ParseTreeNode;
  readonly path: string;
  readonly depth: number;
  readonly expandedPaths: ReadonlySet<string>;
  readonly onToggle: (path: string) => void;
  readonly onJumpToLine?: (line: number, column?: number) => void;
}

function TreeNodeRow({
  node,
  path,
  depth,
  expandedPaths,
  onToggle,
  onJumpToLine,
}: TreeNodeRowProps) {
  const hasChildren = node.children.length > 0;
  const isExpanded = expandedPaths.has(path);
  const isRule = node.kind === 'rule';

  return (
    <div>
      <div
        className="ide-tree-row"
        style={{ paddingLeft: `${depth * 16 + 6}px` }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          {hasChildren ? (
            <button
              type="button"
              onClick={() => onToggle(path)}
              aria-label={isExpanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                padding: 0,
                border: 'none',
                background: 'transparent',
                color: 'var(--paper-muted)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {isExpanded ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
            </button>
          ) : (
            <span style={{ display: 'inline-block', width: '18px', flexShrink: 0 }} />
          )}

          <span
            style={{
              padding: '1px 5px',
              borderRadius: '3px',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              background: isRule ? 'var(--rule-bg)' : 'var(--token-bg)',
              color: isRule ? 'var(--rule-ink)' : 'var(--token-ink)',
              flexShrink: 0,
            }}
          >
            {isRule ? 'RULE' : 'TOKEN'}
          </span>

          <button
            type="button"
            onClick={() => {
              if (node.line !== undefined) {
                onJumpToLine?.(node.line, node.column);
              }
            }}
            style={{
              border: 'none',
              background: 'transparent',
              padding: 0,
              color: 'var(--paper-ink)',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              cursor: node.line !== undefined && onJumpToLine ? 'pointer' : 'default',
              textAlign: 'left',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            <strong>{node.name}</strong>
            {!isRule && node.text !== undefined && (
              <span style={{ color: 'var(--pass-light)', marginLeft: '6px' }}>
                {JSON.stringify(node.text)}
              </span>
            )}
          </button>
        </div>

        {node.line !== undefined && (
          <span
            style={{
              flexShrink: 0,
              color: 'var(--paper-subtle)',
              fontSize: '11px',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            Ln {node.line}
            {node.column !== undefined ? `:${node.column}` : ''}
          </span>
        )}
      </div>

      {hasChildren && isExpanded && (
        <div>
          {node.children.map((child, idx) => (
            <TreeNodeRow
              key={`${path}.${idx}`}
              node={child}
              path={`${path}.${idx}`}
              depth={depth + 1}
              expandedPaths={expandedPaths}
              onToggle={onToggle}
              onJumpToLine={onJumpToLine}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ParseTreeViewer({ root, onJumpToLine }: ParseTreeViewerProps) {
  const allExpandablePaths = useMemo(() => collectExpandablePaths(root), [root]);
  const defaultDepthPaths = useMemo(
    () => collectExpandablePathsUpToDepth(root, 2),
    [root],
  );
  const totalNodes = useMemo(() => countParseTreeNodes(root), [root]);

  const [expandMode, setExpandMode] = useState<'default' | 'all' | 'none' | 'custom'>('default');
  const [customExpanded, setCustomExpanded] = useState<ReadonlySet<string>>(() => new Set(['0']));

  const expandedPaths: ReadonlySet<string> = useMemo(() => {
    if (expandMode === 'none') {
      return new Set<string>();
    }
    if (expandMode === 'all') {
      return new Set<string>(allExpandablePaths);
    }
    if (expandMode === 'default') {
      return new Set<string>(defaultDepthPaths);
    }
    return customExpanded;
  }, [allExpandablePaths, customExpanded, defaultDepthPaths, expandMode]);

  const handleExpandAll = () => {
    setExpandMode('all');
  };

  const handleCollapseAll = () => {
    setExpandMode('none');
  };

  const handleToggle = (path: string) => {
    const next = new Set(expandedPaths);
    if (next.has(path)) {
      next.delete(path);
    } else {
      next.add(path);
    }
    setExpandMode('custom');
    setCustomExpanded(next);
  };

  if (!root) {
    return (
      <div className="ide-empty-state">
        <div className="ide-empty-panel">
          <h3 className="ide-empty-title">No Parse Tree available</h3>
          <p className="ide-empty-desc">
            Enter a valid DSL header and statements in the editor to inspect the ANTLR4 parse tree.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      <div className="ide-tree-toolbar">
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--paper-muted)' }}>
          ANTLR4 Parse Tree · {totalNodes} node{totalNodes === 1 ? '' : 's'} · Click any node to jump
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" className="ide-paper-btn" onClick={handleExpandAll}>
            <ChevronsUpDown size={12} aria-hidden="true" />
            <span>Expand All</span>
          </button>
          <button type="button" className="ide-paper-btn" onClick={handleCollapseAll}>
            <ChevronsDownUp size={12} aria-hidden="true" />
            <span>Collapse All</span>
          </button>
        </div>
      </div>

      <div className="ide-tree-box">
        <TreeNodeRow
          node={root}
          path="0"
          depth={0}
          expandedPaths={expandedPaths}
          onToggle={handleToggle}
          onJumpToLine={onJumpToLine}
        />
      </div>
    </div>
  );
}
