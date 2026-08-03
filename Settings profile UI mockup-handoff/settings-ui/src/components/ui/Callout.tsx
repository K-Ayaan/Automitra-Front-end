import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Callout.module.css';

export interface CalloutProps {
  icon?: ReactNode;
  /** Bold lead-in rendered inline before the message. */
  title?: ReactNode;
  children: ReactNode;
  /** Attribution line under the message, e.g. "Rejected on 22 Jul 2026 · …". */
  meta?: ReactNode;
  /** `emphasis` draws the 1.5px near-black border used for blocking notices. */
  tone?: 'emphasis' | 'subtle';
  className?: string;
}

/**
 * Inline notice. The brief keeps status colour out of chrome, so urgency is
 * expressed with border weight rather than a red fill.
 */
export function Callout({
  icon,
  title,
  children,
  meta,
  tone = 'emphasis',
  className,
}: CalloutProps) {
  return (
    <div
      className={cx(styles.callout, tone === 'subtle' && styles.subtle, className)}
      role="status"
    >
      {icon != null ? <span className={styles.icon}>{icon}</span> : null}
      <div className={styles.body}>
        <p className={styles.message}>
          {title != null ? <span className={styles.title}>{title}</span> : null}
          {title != null ? ' — ' : null}
          {children}
        </p>
        {meta != null ? <p className={styles.meta}>{meta}</p> : null}
      </div>
    </div>
  );
}
