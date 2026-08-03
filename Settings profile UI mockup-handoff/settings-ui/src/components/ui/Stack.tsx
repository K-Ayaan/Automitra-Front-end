import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Stack.module.css';

export interface StackProps {
  children: ReactNode;
  /** Gap in px. */
  gap?: number;
  direction?: 'column' | 'row';
  /** Top margin in px — the prototypes space blocks rather than using a wrapper gap. */
  marginTop?: number;
  className?: string;
  style?: CSSProperties;
}

/** Thin flex helper so list spacing stays in one place. */
export function Stack({
  children,
  gap = 10,
  direction = 'column',
  marginTop,
  className,
  style,
}: StackProps) {
  return (
    <div
      className={cx(styles.stack, direction === 'row' && styles.row, className)}
      style={{ gap, marginTop, ...style }}
    >
      {children}
    </div>
  );
}
