import type { KeyboardEvent, ReactNode } from 'react';
import './DataTable.css';

export interface DataTableColumn<T> {
  /** Stable identifier, also used as the React key for the cell. */
  key: string;
  header: ReactNode;
  /** CSS grid track: '190px', '1fr', 'minmax(120px, 1fr)'. */
  width: string;
  align?: 'left' | 'right';
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  /** Key of the row rendered in the selected state (the mockup tints it #F7F7F6). */
  selectedKey?: string | null;
  onRowClick?: (row: T) => void;
  /** Pagination or summary strip pinned under the last row. */
  footer?: ReactNode;
  emptyMessage?: string;
  /** Accessible name for the table. */
  label?: string;
}

/**
 * CSS-grid table. A real `<table>` cannot hold the mockup's mixed fixed/fluid tracks
 * with a shared gutter, so this uses grid rows with ARIA table semantics instead.
 * Rows are focusable and activate on Enter/Space when `onRowClick` is provided.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  selectedKey = null,
  onRowClick,
  footer,
  emptyMessage = 'No results',
  label,
}: DataTableProps<T>) {
  const gridTemplateColumns = columns.map((column) => column.width).join(' ');
  const interactive = Boolean(onRowClick);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, row: T) => {
    if (!onRowClick) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick(row);
    }
  };

  return (
    <div className="am-table" role="table" aria-label={label}>
      <div className="am-table__scroll">
        <div className="am-table__head" role="row" style={{ gridTemplateColumns }}>
          {columns.map((column) => (
            <span
              key={column.key}
              role="columnheader"
              className={`am-table__cell am-table__cell--${column.align ?? 'left'}`}
            >
              {column.header}
            </span>
          ))}
        </div>

        {rows.length === 0 ? (
          <div className="am-table__empty">{emptyMessage}</div>
        ) : (
          rows.map((row) => {
            const key = rowKey(row);
            const selected = key === selectedKey;
            return (
              <div
                key={key}
                role="row"
                aria-selected={interactive ? selected : undefined}
                tabIndex={interactive ? 0 : undefined}
                onClick={interactive ? () => onRowClick?.(row) : undefined}
                onKeyDown={interactive ? (event) => handleKeyDown(event, row) : undefined}
                className={[
                  'am-table__row',
                  interactive ? 'am-table__row--interactive' : '',
                  selected ? 'am-table__row--selected' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{ gridTemplateColumns }}
              >
                {columns.map((column) => (
                  <span
                    key={column.key}
                    role="cell"
                    className={`am-table__cell am-table__cell--${column.align ?? 'left'}`}
                  >
                    {column.render(row)}
                  </span>
                ))}
              </div>
            );
          })
        )}
      </div>

      {footer && <div className="am-table__footer">{footer}</div>}
    </div>
  );
}

/** Placeholder for a cell with no value — an em dash in tertiary grey. */
export function EmptyCell() {
  return <span className="am-table__empty-value">—</span>;
}
