import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Badge.module.css';

export type BadgeVariant = 'neutral' | 'solid' | 'muted' | 'success' | 'error' | 'warning';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

/**
 * Status pill. `neutral`/`solid`/`muted` carry no colour — per the brand rules,
 * only genuinely functional states (success/error/warning) may.
 */
export function Badge({ variant = 'neutral', size = 'md', className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[variant], styles[size], className)} {...rest}>
      {children}
    </span>
  );
}
