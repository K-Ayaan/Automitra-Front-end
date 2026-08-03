import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** The one thing to do next. */
  action?: ReactNode;
  className?: string;
}

/** Centred nothing-here block: icon tile, title, one line of copy, one action. */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx(styles.empty, className)}>
      <span className={styles.icon}>{icon}</span>
      <p className={styles.title}>{title}</p>
      {description != null ? <p className={styles.description}>{description}</p> : null}
      {action}
    </div>
  );
}
