import './TooltipChip.css';

export interface TooltipChipProps {
  /** Which edge the arrow sits on — i.e. the side the target is on. */
  arrow?: 'right' | 'left';
  children: string;
  className?: string;
}

/**
 * Small near-black label with a caret, shown next to the control it explains.
 * Rendered inline rather than in a portal: the design places it in flow,
 * pushing the adjacent control over.
 */
export function TooltipChip({ arrow = 'right', children, className }: TooltipChipProps) {
  return (
    <span role="tooltip" className={['am-tooltip-chip', `am-tooltip-chip--arrow-${arrow}`, className].filter(Boolean).join(' ')}>
      <span className="am-tooltip-chip__arrow" aria-hidden="true" />
      {children}
    </span>
  );
}
