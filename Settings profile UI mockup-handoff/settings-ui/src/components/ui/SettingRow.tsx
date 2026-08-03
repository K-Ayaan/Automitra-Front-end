import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './SettingRow.module.css';

export interface SettingRowProps {
  title: ReactNode;
  description?: ReactNode;
  /** Trailing control — a `<Switch>`, a `<Button>`, or a value. */
  control?: ReactNode;
  /**
   * `comfortable` is the Profile security rhythm, `default` the notification
   * lists, `compact` the connector drawer, `tight` the webhook event grid.
   */
  density?: 'comfortable' | 'default' | 'compact' | 'tight';
  /** Which side carries the hairline; the prototypes differ per surface. */
  divider?: 'none' | 'top' | 'bottom';
  /** Revealed under the row when the control is on, e.g. an SMS number field. */
  children?: ReactNode;
  className?: string;
}

/** One preference: label and rationale on the left, its control on the right. */
export function SettingRow({
  title,
  description,
  control,
  density = 'default',
  divider = 'none',
  children,
  className,
}: SettingRowProps) {
  return (
    <div className={cx(styles.wrapper, className)}>
      <div
        className={cx(
          styles.row,
          styles[density],
          divider === 'top' && styles.dividerTop,
          divider === 'bottom' && styles.dividerBottom,
        )}
      >
        <div className={styles.body}>
          <div className={styles.title}>{title}</div>
          {description != null ? <div className={styles.description}>{description}</div> : null}
        </div>
        {control != null ? <div className={styles.control}>{control}</div> : null}
      </div>
      {children != null ? <div className={styles.detail}>{children}</div> : null}
    </div>
  );
}
