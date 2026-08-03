import type { InputHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';
import { useFieldControlId } from './Field';
import styles from './TextInput.module.css';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Monospace + tracking, for identifiers such as PAN or GST numbers. */
  mono?: boolean;
}

export function TextInput({ mono = false, className, id, ...rest }: TextInputProps) {
  const controlId = useFieldControlId(id);

  return (
    <input
      id={controlId}
      className={cx(styles.input, mono && styles.mono, className)}
      {...rest}
    />
  );
}
