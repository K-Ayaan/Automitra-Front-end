import type { ReactNode } from 'react';
import { ChevronLeftIcon } from '@/components/Icon';
import { cx } from '@/utils/cx';
import styles from './CreateAgentLayout.module.css';

export interface CreateAgentLayoutProps {
  /** Left rail. */
  rail: ReactNode;
  /** Main column. */
  children: ReactNode;
  /** 280px right column — the live preview. Omit to run full width. */
  aside?: ReactNode;
  title?: string;
  /** Inline meta after the title, e.g. "Editing: Sarah — sales assistant". */
  editing?: string;
  /** Caption stacked under the title, e.g. "Step 1 of 2 — Choose a template". */
  step?: string;
  /** Top-right controls. */
  actions?: ReactNode;
  onBack?: () => void;
  backLabel?: string;
}

/** Top bar + rail + content — shared by the template picker and config tabs. */
export function CreateAgentLayout({
  rail,
  children,
  aside,
  title = 'Create agent',
  editing,
  step,
  actions,
  onBack,
  backLabel = 'Go back',
}: CreateAgentLayoutProps) {
  return (
    <div className={styles.screen}>
      <div className={cx(styles.topBar, step && styles.topBarTall)}>
        <div className={styles.topBarStart}>
          <button type="button" className={styles.back} onClick={onBack} aria-label={backLabel}>
            <ChevronLeftIcon size={17} />
          </button>
          {step ? (
            <div>
              <div className={styles.title}>{title}</div>
              <div className={styles.stepCaption}>{step}</div>
            </div>
          ) : (
            <div className={styles.titleRow}>
              <span className={styles.title}>{title}</span>
              {editing ? <span className={styles.editing}>Editing: {editing}</span> : null}
            </div>
          )}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>

      <div className={styles.body}>
        {rail}
        <div className={styles.content}>
          <div className={styles.main}>{children}</div>
          {aside ? <div className={styles.aside}>{aside}</div> : null}
        </div>
      </div>
    </div>
  );
}
