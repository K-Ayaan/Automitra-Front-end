import type { InputHTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Accessible name — the box renders no visible label. */
  label: string;
}

export function Checkbox({ label, className, ...rest }: CheckboxProps) {
  return (
    <span className={cx(styles.wrapper, className)}>
      <input type="checkbox" className={styles.input} aria-label={label} {...rest} />
      <span className={styles.box} aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
