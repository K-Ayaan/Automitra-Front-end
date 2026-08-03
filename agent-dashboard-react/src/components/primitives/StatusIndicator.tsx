import './StatusIndicator.css';

export type StatusTone = 'success' | 'warning' | 'error' | 'neutral';

export interface StatusDotProps {
  tone?: StatusTone;
  /** Text beside the dot. Omit for a bare dot. */
  label?: string;
  className?: string;
}

/**
 * Dot + label used for an agent's live state ("• Active").
 * Status colour is functional only — never decorative.
 */
export function StatusDot({ tone = 'success', label, className }: StatusDotProps) {
  return (
    <span className={['am-status-dot', className].filter(Boolean).join(' ')}>
      <span className={`am-status-dot__mark am-status-dot__mark--${tone}`} />
      {label}
    </span>
  );
}

export interface StatusPillProps {
  tone: StatusTone;
  children: string;
  className?: string;
}

/** Filled chip for call outcomes / sync states. */
export function StatusPill({ tone, children, className }: StatusPillProps) {
  return (
    <span className={['am-status-pill', `am-status-pill--${tone}`, className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
