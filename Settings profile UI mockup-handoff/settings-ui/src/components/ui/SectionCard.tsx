import type { ReactNode, Ref } from 'react';
import { cx } from '@/lib/cx';
import styles from './SectionCard.module.css';

export interface SectionCardProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Right-aligned header slot — a status pill, a button, or both. */
  action?: ReactNode;
  children?: ReactNode;
  /**
   * Inner padding. `default` (28px) is the settings norm, `roomy` (34px) the
   * Profile identity card, `compact` and `list` the tighter Integrations and
   * Notifications cards.
   */
  padding?: 'default' | 'roomy' | 'compact' | 'list';
  /** Lets the card fill a fixed-height panel body and scroll its own content. */
  fill?: boolean;
  id?: string;
  ref?: Ref<HTMLElement>;
  className?: string;
}

/** Hairline-bordered block inside a settings panel. */
export function SectionCard({
  title,
  description,
  action,
  children,
  padding = 'default',
  fill = false,
  id,
  ref,
  className,
}: SectionCardProps) {
  const hasHeader = title != null || description != null || action != null;

  return (
    <section
      id={id}
      ref={ref}
      className={cx(styles.card, styles[padding], fill && styles.fill, className)}
    >
      {hasHeader ? (
        <header className={styles.header}>
          <div>
            {title != null ? <h2 className={styles.title}>{title}</h2> : null}
            {description != null ? <p className={styles.description}>{description}</p> : null}
          </div>
          {action != null ? <div className={styles.action}>{action}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}
