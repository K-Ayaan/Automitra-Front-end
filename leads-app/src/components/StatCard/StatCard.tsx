import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Card } from '../Card/Card';
import { Badge } from '../Badge/Badge';
import { TrendUpIcon } from '../Icon/Icon';
import styles from './StatCard.module.css';

export interface StatDelta {
  /** e.g. `2.1%` — rendered without a sign, the arrow carries direction. */
  value: string;
  direction?: 'up' | 'down';
}

export interface StatCardProps {
  label: string;
  value: ReactNode;
  delta?: StatDelta;
  className?: string;
}

export function StatCard({ label, value, delta, className }: StatCardProps) {
  return (
    <Card padding="14px 18px" className={className}>
      <div className={styles.label}>{label}</div>
      <div className={styles.valueRow}>
        <div className={cx(styles.value, 'num')}>{value}</div>
        {delta && (
          <Badge variant={delta.direction === 'down' ? 'error' : 'success'} size="sm">
            <span style={{ display: 'flex', transform: delta.direction === 'down' ? 'rotate(180deg)' : undefined }}>
              <TrendUpIcon />
            </span>
            <span className="num">{delta.value}</span>
          </Badge>
        )}
      </div>
    </Card>
  );
}

export interface StatGridProps {
  columns?: number;
  children: ReactNode;
  className?: string;
}

export function StatGrid({ columns = 4, children, className }: StatGridProps) {
  return (
    <div className={cx(styles.grid, className)} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {children}
    </div>
  );
}
