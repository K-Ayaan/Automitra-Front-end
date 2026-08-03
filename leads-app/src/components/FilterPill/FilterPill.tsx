import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../Icon/Icon';
import styles from './FilterPill.module.css';

export interface FilterPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Field name, e.g. "Status". */
  label: string;
  /** Current selection, e.g. "All". Rendered as `label: value`. */
  value?: string;
}

/** Dropdown trigger for a table filter. Opening the menu is left to the caller. */
export function FilterPill({ label, value, className, type = 'button', ...rest }: FilterPillProps) {
  return (
    <button type={type} className={cx(styles.pill, className)} {...rest}>
      {value ? `${label}: ${value}` : label}
      <Icon name="chevronDown" size={11} color="var(--text-secondary)" />
    </button>
  );
}
