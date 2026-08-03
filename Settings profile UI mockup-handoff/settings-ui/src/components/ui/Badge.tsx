import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Badge.module.css';

export interface BadgeProps {
  children: ReactNode;
  /** `muted` matches the grey "Verified" tags used on the Profile screens. */
  tone?: 'default' | 'muted';
  className?: string;
}

/** Small uppercase system tag — the one place the brief allows all-caps. */
export function Badge({ children, tone = 'default', className }: BadgeProps) {
  return (
    <span className={cx(styles.badge, tone === 'muted' && styles.muted, className)}>
      {children}
    </span>
  );
}
