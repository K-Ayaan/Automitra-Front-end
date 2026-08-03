import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { CheckIcon } from './Icon';
import styles from './Chip.module.css';

export interface ChipProps {
  children: ReactNode;
  selected: boolean;
  onToggle?: (selected: boolean) => void;
  className?: string;
}

/**
 * Capsule toggle. Selection fills near-black — the one place outside the page
 * CTA where the strong fill is allowed, because the capsule *is* the control.
 */
export function Chip({ children, selected, onToggle, className }: ChipProps) {
  return (
    <button
      type="button"
      className={cx(styles.chip, selected && styles.selected, className)}
      aria-pressed={selected}
      onClick={() => onToggle?.(!selected)}
    >
      {selected ? <CheckIcon size={13} strokeWidth={2} /> : null}
      {children}
    </button>
  );
}
