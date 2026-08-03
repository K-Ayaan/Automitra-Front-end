import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Card } from '../Card/Card';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  /** Usually a 40px `<Icon />` in `--text-secondary`. */
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <Card className={cx(styles.wrapper, className)}>
      <div className={styles.inner}>
        {icon}
        <div className={styles.title}>{title}</div>
        {description && <div className={styles.description}>{description}</div>}
        {action && <div className={styles.action}>{action}</div>}
      </div>
    </Card>
  );
}
