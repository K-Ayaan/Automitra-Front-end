import { createContext, useContext, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Table.module.css';

const ColumnsContext = createContext<string | undefined>(undefined);

export interface TableProps {
  /**
   * `grid-template-columns` for every row, e.g. `'2.4fr 1fr 1fr 1fr 56px'`.
   * Rows read it from context so the template lives in one place.
   */
  columns: string;
  children: ReactNode;
  className?: string;
}

/**
 * Hairline-separated grid list. The prototypes lay these out with CSS grid
 * rather than `<table>`, but the semantics are a table, so that is what we
 * render — the ARIA roles keep it navigable.
 */
export function Table({ columns, children, className }: TableProps) {
  return (
    <ColumnsContext.Provider value={columns}>
      <div className={cx(styles.table, className)} role="table">
        {children}
      </div>
    </ColumnsContext.Provider>
  );
}

export interface TableHeaderProps {
  /** One entry per column. Pass `null` for a column with no heading. */
  columns: ReactNode[];
  className?: string;
}

export function TableHeader({ columns, className }: TableHeaderProps) {
  const template = useContext(ColumnsContext);

  return (
    <div
      className={cx(styles.head, className)}
      style={{ gridTemplateColumns: template }}
      role="row"
    >
      {columns.map((label, index) => (
        <div
          key={index}
          className={cx(index === columns.length - 1 && styles.headEnd)}
          role="columnheader"
        >
          {label}
        </div>
      ))}
    </div>
  );
}

export interface TableRowProps {
  children: ReactNode;
  /** Drops the bottom hairline — set it on the last row. */
  last?: boolean;
  className?: string;
}

export function TableRow({ children, last = false, className }: TableRowProps) {
  const template = useContext(ColumnsContext);

  return (
    <div
      className={cx(styles.row, last && styles.rowLast, className)}
      style={{ gridTemplateColumns: template }}
      role="row"
    >
      {children}
    </div>
  );
}

export interface TableCellProps {
  children?: ReactNode;
  /** Pushes content to the right — the actions column. */
  align?: 'start' | 'end';
  className?: string;
}

export function TableCell({ children, align = 'start', className }: TableCellProps) {
  return (
    <div className={cx(styles.cell, align === 'end' && styles.cellEnd, className)} role="cell">
      {children}
    </div>
  );
}

export interface TableCaptionProps {
  children: ReactNode;
  className?: string;
}

/** Row count under the list, e.g. "6 members". */
export function TableCaption({ children, className }: TableCaptionProps) {
  return <p className={cx(styles.caption, className)}>{children}</p>;
}
