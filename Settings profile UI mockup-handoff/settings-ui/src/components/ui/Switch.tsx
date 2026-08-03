import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Switch.module.css';

export interface SwitchProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Optional text rendered after the track. */
  label?: ReactNode;
  /** Used when there is no visible `label`, e.g. inside a settings row. */
  'aria-label'?: string;
  disabled?: boolean;
  className?: string;
}

/** 36x20 toggle from the design bundle; the track is a real checkbox. */
export function Switch({
  checked,
  onChange,
  label,
  'aria-label': ariaLabel,
  disabled = false,
  className,
}: SwitchProps) {
  return (
    <label className={cx(styles.switch, disabled && styles.disabled, className)}>
      <input
        className={styles.input}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      {label}
    </label>
  );
}
