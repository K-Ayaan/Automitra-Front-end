import type { HTMLAttributes, Ref, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './AppShell.module.css';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Left rail — usually a `<Sidebar>`. */
  sidebar: ReactNode;
  /** Exposes the shell element, e.g. as a portal target for scoped overlays. */
  ref?: Ref<HTMLDivElement>;
}

/** Sidebar + canvas. `position: relative` so overlays can be scoped to the shell. */
export function AppShell({ sidebar, className, children, ref, ...rest }: AppShellProps) {
  return (
    <div ref={ref} className={cx(styles.shell, className)} {...rest}>
      {sidebar}
      <main className={styles.main}>{children}</main>
    </div>
  );
}
