import './Divider.css';

export interface DividerProps {
  /** Vertical margin in px — the modal sections use 24. */
  spacing?: number;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

/** Hairline rule. Borders in this system are structural, never colourful. */
export function Divider({ spacing = 0, orientation = 'horizontal', className }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={['am-divider', `am-divider--${orientation}`, className].filter(Boolean).join(' ')}
      style={orientation === 'horizontal' ? { margin: `${spacing}px 0` } : undefined}
    />
  );
}
