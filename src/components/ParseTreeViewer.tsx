import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import type { ParseTreeNode } from '../compiler/core/ast';
import { collectExpandablePaths } from './ideHelpers';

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
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '3px 6px',
          paddingLeft: `${depth * 16 + 6}px`,
          fontFamily: 'monospace',
          fontSize: '12px',
          borderRadius: '4px',
        }}
      >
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
              color: '#475569',
              cursor: 'pointer',
            }}
          >
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        ) : (
          <span style={{ display: 'inline-block', width: '18px' }} />
        )}

        <span
          style={{
            padding: '1px 6px',
            borderRadius: '4px',
            fontSize: '10px',
            fontWeight: 700,
            background: isRule ? '#dbeafe' : '#fef3c7',
            color: isRule ? '#1d4ed8' : '#92400e',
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
            color: '#0f172a',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            cursor: node.line !== undefined && onJumpToLine ? 'pointer' : 'default',
            textAlign: 'left',
          }}
        >
          <strong>{node.name}</strong>
          {!isRule && node.text !== undefined && (
            <span style={{ color: '#047857', marginLeft: '6px' }}>
              {JSON.stringify(node.text)}
            </span>
          )}
          {node.line !== undefined && (
            <span style={{ color: '#64748b', marginLeft: '8px', fontSize: '11px' }}>
              Ln {node.line}
              {node.column !== undefined ? `:${node.column}` : ''}
            </span>
          )}
        </button>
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
  const [collapsedOverride, setCollapsedOverride] = useState<'all' | 'none' | 'custom'>('none');
  const [customExpanded, setCustomExpanded] = useState<ReadonlySet<string>>(() => new Set(['0']));

  const expandedPaths: ReadonlySet<string> = useMemo(() => {
    if (collapsedOverride === 'all') {
      return new Set<string>();
    }
    if (collapsedOverride === 'none') {
      return new Set<string>(allExpandablePaths);
    }
    return customExpanded;
  }, [allExpandablePaths, collapsedOverride, customExpanded]);

  const handleExpandAll = () => {
    setCollapsedOverride('none');
  };

  const handleCollapseAll = () => {
    setCollapsedOverride('all');
  };

  const handleToggle = (path: string) => {
    const next = new Set(expandedPaths);
    if (next.has(path)) {
      next.delete(path);
    } else {
      next.add(path);
    }
    setCollapsedOverride('custom');
    setCustomExpanded(next);
  };

  if (!root) {
    return (
      <div style={{ color: '#64748b', fontSize: '13px', padding: '12px' }}>
        No Parse Tree available.
      </div>
    );
  }

  const controlBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 10px',
    fontSize: '12px',
    fontWeight: 600,
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    background: '#ffffff',
    color: '#0f172a',
    cursor: 'pointer',
  } as const;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569' }}>
          ANTLR4 Parse Tree (Click any node to jump to DSL line)
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" onClick={handleExpandAll} style={controlBtnStyle}>
            <ChevronsUpDown size={13} />
            <span>Expand All</span>
          </button>
          <button type="button" onClick={handleCollapseAll} style={controlBtnStyle}>
            <ChevronsDownUp size={13} />
            <span>Collapse All</span>
          </button>
        </div>
      </div>

      <div
        style={{
          background: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '10px',
          overflowX: 'auto',
        }}
      >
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
