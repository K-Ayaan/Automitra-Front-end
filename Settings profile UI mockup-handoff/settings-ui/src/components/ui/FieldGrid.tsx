import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './FieldGrid.module.css';

export interface FieldGridProps {
  children: ReactNode;
  /** `form` = editable inputs (20/24 gap), `readonly` = value chips (18/24 gap). */
  density?: 'form' | 'readonly';
  className?: string;
  style?: CSSProperties;
}

/** Two-column field layout that collapses to one column on narrow viewports. */
export function FieldGrid({ children, density = 'form', className, style }: FieldGridProps) {
  return (
    <div className={cx(styles.grid, styles[density], className)} style={style}>
      {children}
    </div>
  );
}

export interface FieldGridSpanProps {
  children: ReactNode;
  className?: string;
}

/** Makes a single field span the full grid width. */
export function FieldGridSpan({ children, className }: FieldGridSpanProps) {
  return <div className={cx(styles.full, className)}>{children}</div>;
}
