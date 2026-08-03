import type { ReactNode } from 'react';
import { LockIcon } from '../icons';
import './BrowserChrome.css';

export interface BrowserChromeProps {
  url: string;
  children: ReactNode;
  /** Fixed frame size. Omit both to let the frame fill its container. */
  width?: number | string;
  height?: number | string;
}

/**
 * The mockup's browser window: title bar, three dots, and a locked address bar.
 * Presentation scaffolding for design reviews and screenshots — a deployed app
 * renders `AppShell` on its own, without this wrapper.
 */
export function BrowserChrome({ url, children, width = '100%', height = '100%' }: BrowserChromeProps) {
  return (
    <div className="am-browser" style={{ width, height }}>
      <div className="am-browser__bar">
        <div className="am-browser__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="am-browser__url">
          <LockIcon size={11} />
          {url}
        </div>
      </div>
      <div className="am-browser__viewport">{children}</div>
    </div>
  );
}
