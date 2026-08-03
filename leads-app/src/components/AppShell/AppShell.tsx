import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './AppShell.module.css';

export interface AppShellProps {
  sidebar: ReactNode;
  topBar?: ReactNode;
  /** Content column max width in px. */
  maxWidth?: number;
  className?: string;
  children: ReactNode;
}

/** Product shell: fixed white sidebar, top bar, and a padded canvas column. */
export function AppShell({ sidebar, topBar, maxWidth = 1400, className, children }: AppShellProps) {
  return (
    <div className={cx(styles.shell, className)}>
      {sidebar}
      <div className={styles.main}>
        {topBar}
        <main className={styles.content} style={{ maxWidth }}>
          {children}
        </main>
      </div>
    </div>
  );
}
