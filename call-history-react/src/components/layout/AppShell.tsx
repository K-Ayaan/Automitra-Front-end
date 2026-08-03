import type { ReactNode } from 'react';
import './AppShell.css';

export interface AppShellProps {
  sidebar: ReactNode;
  topbar: ReactNode;
  children: ReactNode;
}

/**
 * The product shell: white sidebar with a hairline right border, and a #F4F4F3
 * content canvas that cards float on.
 */
export function AppShell({ sidebar, topbar, children }: AppShellProps) {
  return (
    <div className="am-shell">
      {sidebar}
      <div className="am-shell__main">
        {topbar}
        <main className="am-shell__content">{children}</main>
      </div>
    </div>
  );
}
