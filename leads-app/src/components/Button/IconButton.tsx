import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

export type IconButtonVariant = 'outline' | 'ghost' | 'cta';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name — icon-only controls have no text. */
  label: string;
  variant?: IconButtonVariant;
  /** Square edge length in px. The design uses 26 (row/detail actions), 28 (pagination), 36 (send). */
  size?: number;
  children: ReactNode;
}

const variantClass: Record<IconButtonVariant, string> = {
  outline: styles.iconOutline,
  ghost: styles.iconGhost,
  cta: styles.iconCta,
};

export function IconButton({
  label,
  variant = 'outline',
  size = 26,
  children,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(styles.iconButton, variantClass[variant], className)}
      style={{ width: size, height: size }}
      {...rest}
    >
      {children}
    </button>
  );
}
