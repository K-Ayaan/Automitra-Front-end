import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` is the only strong fill in the system — use it once per view. */
  variant?: ButtonVariant;
  /** `md` = 40px (page actions), `sm` = 32px (in-panel actions). */
  size?: ButtonSize;
  /** Leading icon, already sized by the caller. */
  icon?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={['am-button', `am-button--${variant}`, `am-button--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
