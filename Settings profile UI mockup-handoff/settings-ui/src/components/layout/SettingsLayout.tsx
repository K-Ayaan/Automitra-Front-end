import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './SettingsLayout.module.css';

export interface SettingsLayoutProps {
  /** Section navigation, normally `<SettingsNav>`. */
  nav: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Settings canvas: nav card and panel card floating on the page background. */
export function SettingsLayout({ nav, children, className }: SettingsLayoutProps) {
  return (
    <div className={cx(styles.layout, className)}>
      {nav}
      {children}
    </div>
  );
}
