import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './StatusPill.module.css';

export type StatusTone = 'neutral' | 'success' | 'error' | 'warning';

export interface StatusPillProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: StatusTone;
  className?: string;
}

export function StatusPill({ children, icon, tone = 'neutral', className }: StatusPillProps) {
  return (
    <span className={cx(styles.pill, styles[tone], className)}>
      {icon}
      {children}
    </span>
  );
}
