import type { CSSProperties, ReactNode } from 'react';
import './DataTable.css';

export interface DataTableColumn<T> {
  id: string;
  header: string;
  /** Any grid track value — "1.4fr", "120px", "min-content". */
  width: string;
  /** Renders the cell body. */
  cell: (row: T) => ReactNode;
  /** Secondary text colour for de-emphasised columns. */
  muted?: boolean;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  /** Accessible name for the table. */
  label?: string;
}

/**
 * Hairline-bordered grid table. CSS Grid rather than <table> so every row
 * shares one track definition and cells align across a rounded, clipped card.
 */
export function DataTable<T>({ columns, rows, rowKey, onRowClick, label }: DataTableProps<T>) {
  const template = columns.map((column) => column.width).join(' ');
  const style = { '--am-table-columns': template } as CSSProperties;

  return (
    <div className="am-table" role="table" aria-label={label} style={style}>
      <div className="am-table__head" role="row">
        {columns.map((column) => (
          <span key={column.id} role="columnheader">
            {column.header}
          </span>
        ))}
      </div>

      {rows.map((row) => (
        <div
          key={rowKey(row)}
          role="row"
          className={`am-table__row${onRowClick ? ' is-interactive' : ''}`}
          onClick={onRowClick ? () => onRowClick(row) : undefined}
        >
          {columns.map((column) => (
            <span key={column.id} role="cell" className={column.muted ? 'am-table__cell--muted' : undefined}>
              {column.cell(row)}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
