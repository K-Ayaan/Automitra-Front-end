import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Rendered before the label. */
  startIcon?: ReactNode;
  /** Rendered after the label. */
  endIcon?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  startIcon,
  endIcon,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const isIconOnly = variant === 'icon';
  return (
    <button
      type={type}
      className={cx(styles.base, styles[variant], !isIconOnly && styles[size], className)}
      {...rest}
    >
      {startIcon}
      {children}
      {endIcon}
    </button>
  );
}
