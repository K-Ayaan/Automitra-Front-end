import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './TextField.module.css';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Leading adornment, typically an `<Icon />`. */
  icon?: ReactNode;
  /** md = 14px body text, sm = 13px. */
  size?: 'sm' | 'md';
  /** Applied to the bordered wrapper, not the `<input>`. */
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
}

export function TextField({
  icon,
  size = 'md',
  wrapperClassName,
  wrapperStyle,
  className,
  ...rest
}: TextFieldProps) {
  return (
    <div className={cx(styles.field, styles[size], wrapperClassName)} style={wrapperStyle}>
      {icon}
      <input className={cx(styles.input, className)} {...rest} />
    </div>
  );
}
