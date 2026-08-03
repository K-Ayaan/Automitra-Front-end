import type { ReactNode } from 'react';
import './StatusPill.css';

/**
 * The brief allows no colour on chrome, so a pill's meaning comes from its fill:
 * `solid`   — near-black, a settled positive outcome (completed)
 * `muted`   — light-gray, in progress (active, not triggered)
 * `outline` — hairline only, a non-outcome (cancelled, no answer)
 */
export type StatusTone = 'solid' | 'muted' | 'outline';

export interface StatusPillProps {
  tone?: StatusTone;
  /** Leading glyph. */
  icon?: ReactNode;
  /** Renders a 6px dot instead of an icon; `pulse` animates it for live calls. */
  dot?: boolean;
  pulse?: boolean;
  children: ReactNode;
}

export function StatusPill({ tone = 'muted', icon, dot = false, pulse = false, children }: StatusPillProps) {
  return (
    <span className={`am-status-pill am-status-pill--${tone}`}>
      {dot ? <span className={`am-status-pill__dot${pulse ? ' am-status-pill__dot--pulse' : ''}`} /> : icon}
      {children}
    </span>
  );
}
