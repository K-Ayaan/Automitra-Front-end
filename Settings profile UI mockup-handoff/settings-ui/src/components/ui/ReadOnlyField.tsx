import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './ReadOnlyField.module.css';

export interface ReadOnlyFieldProps {
  label: ReactNode;
  value: ReactNode;
  /** Monospace + tracking, for identifiers such as PAN numbers. */
  mono?: boolean;
  className?: string;
}

/** Submitted value rendered as a sunken chip — used once a form is locked. */
export function ReadOnlyField({ label, value, mono = false, className }: ReadOnlyFieldProps) {
  return (
    <div className={cx(styles.field, className)}>
      <span className={styles.label}>{label}</span>
      <div className={cx(styles.value, mono && styles.mono)}>{value}</div>
    </div>
  );
}
