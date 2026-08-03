import type { ReactNode, Ref, UIEventHandler } from 'react';
import { cx } from '@/lib/cx';
import styles from './SettingsPanel.module.css';

export interface SettingsPanelProps {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  /** Right-aligned header slot, e.g. the Organization page's Invite button. */
  action?: ReactNode;
  /** Sticky action bar, e.g. Discard / Save changes. */
  footer?: ReactNode;
  /** Set when the body holds several `<SectionCard>`s that need 24px between them. */
  stacked?: boolean;
  /**
   * The body is the page's scroll container. Take a handle on it when the page
   * needs to drive something from scroll position — Profile's sub-nav does.
   */
  bodyRef?: Ref<HTMLDivElement>;
  onBodyScroll?: UIEventHandler<HTMLDivElement>;
  /**
   * `bare` drops the default padding and scrolling so `bodyClassName` owns
   * them outright. Overriding them by class alone would be a coin toss —
   * both rules are single class selectors, so whichever the bundler emits
   * last wins.
   */
  bodyVariant?: 'default' | 'bare';
  className?: string;
  bodyClassName?: string;
}

/** Scrollable settings surface: fixed header, scrolling body, optional footer. */
export function SettingsPanel({
  title,
  description,
  children,
  action,
  footer,
  stacked = false,
  bodyRef,
  onBodyScroll,
  bodyVariant = 'default',
  className,
  bodyClassName,
}: SettingsPanelProps) {
  return (
    <section className={cx(styles.panel, className)}>
      <header className={cx(styles.header, action != null && styles.headerWithAction)}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          {description != null ? <p className={styles.description}>{description}</p> : null}
        </div>
        {action != null ? <div className={styles.action}>{action}</div> : null}
      </header>

      <div
        ref={bodyRef}
        onScroll={onBodyScroll}
        className={cx(
          styles.bodyBase,
          bodyVariant === 'default' && styles.body,
          stacked && styles.bodyStacked,
          bodyClassName,
        )}
      >
        {children}
      </div>

      {footer != null ? <div className={styles.footer}>{footer}</div> : null}
    </section>
  );
}
