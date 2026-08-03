import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './StatusDot.module.css';

/**
 * `on` = live, `pending` = in flight, `off` = inert, `failed` = needs
 * attention. Colour stays out of it: weight and fill carry the meaning.
 */
export type StatusDotTone = 'on' | 'pending' | 'off' | 'failed';

export interface StatusDotProps {
  children: ReactNode;
  tone?: StatusDotTone;
  /** Trailing affordance, e.g. a "Retry" `<TextLink>`. */
  action?: ReactNode;
  className?: string;
}

/** 7px dot plus label — sync and membership states in the settings tables. */
export function StatusDot({ children, tone = 'on', action, className }: StatusDotProps) {
  return (
    <span className={cx(styles.status, styles[tone], className)}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
      {action}
    </span>
  );
}
