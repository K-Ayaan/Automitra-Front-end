import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './AppShell.module.css';

export interface AppShellProps {
  /** Product-level navigation, normally `<AppSidebar>`. */
  sidebar: ReactNode;
  /** Breadcrumb bar, normally `<Topbar>`. */
  topbar?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Product frame: white sidebar + hairline, page canvas to its right. */
export function AppShell({ sidebar, topbar, children, className }: AppShellProps) {
  return (
    <div className={cx(styles.shell, className)}>
      {sidebar}
      <div className={styles.main}>
        {topbar}
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
