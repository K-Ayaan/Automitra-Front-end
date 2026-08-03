import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './DataTable.module.css';

export interface Column<T> {
  /** Stable identity for the column. */
  id: string;
  /** Header label. Omit for control columns such as the select checkbox. */
  header?: ReactNode;
  /** CSS grid track for this column, e.g. `36px` or `1.6fr`. */
  width: string;
  align?: 'left' | 'right';
  /** `stack` renders a primary line above a secondary one. */
  layout?: 'row' | 'stack';
  /** Escape hatch for per-column spacing (gaps between stacked lines, etc.). */
  cellStyle?: CSSProperties;
  /** Extra class on every body cell of this column. */
  cellClassName?: string;
  render: (row: T, rowIndex: number) => ReactNode;
}

export interface DataTableProps<T> {
  columns: readonly Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
  /** Accessible label per row, used when rows are activatable. */
  rowLabel?: (row: T) => string;
  /** Shown in place of rows when `rows` is empty. */
  emptyMessage?: ReactNode;
  className?: string;
}

/**
 * CSS-grid table: every row shares one `grid-template-columns` track list so
 * headers and cells stay aligned without a `<table>`'s layout constraints.
 * Drop it inside a `<Card flush>` to get the design's clipped rounded corners.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  rowLabel,
  emptyMessage = 'No results',
  className,
}: DataTableProps<T>) {
  const gridColumns = columns.map((column) => column.width).join(' ');
  const trackStyle = { '--dt-columns': gridColumns } as CSSProperties;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, row: T) => {
    if (!onRowClick) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick(row);
    }
  };

  return (
    <div className={cx(styles.table, className)} role="table">
      <div className={styles.header} style={trackStyle} role="row">
        {columns.map((column) => (
          <div
            key={column.id}
            role="columnheader"
            className={cx(styles.headerCell, column.align === 'right' && styles.right)}
          >
            {column.header}
          </div>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className={styles.empty}>{emptyMessage}</div>
      ) : (
        rows.map((row, rowIndex) => (
          <div
            key={rowKey(row)}
            role="row"
            className={cx(styles.row, onRowClick && styles.clickable)}
            style={trackStyle}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
            onKeyDown={onRowClick ? (event) => handleKeyDown(event, row) : undefined}
            tabIndex={onRowClick ? 0 : undefined}
            aria-label={rowLabel?.(row)}
          >
            {columns.map((column) => (
              <div
                key={column.id}
                role="cell"
                className={cx(
                  styles.cell,
                  column.layout === 'stack' && styles.stack,
                  column.align === 'right' && styles.right,
                  column.cellClassName,
                )}
                style={column.cellStyle}
              >
                {column.render(row, rowIndex)}
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
