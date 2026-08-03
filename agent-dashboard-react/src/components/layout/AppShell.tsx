import type { ReactNode } from 'react';
import './AppShell.css';

export interface AppShellProps {
  /** The left rail — normally <Sidebar />. */
  sidebar: ReactNode;
  /** The fixed top bar — normally <Topbar />. */
  topbar: ReactNode;
  children: ReactNode;
}

/** Base product shell: white sidebar + scrolling content canvas. */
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
