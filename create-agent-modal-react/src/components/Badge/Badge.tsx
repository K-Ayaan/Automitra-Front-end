import type { HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import styles from './Badge.module.css';

export type BadgeVariant = 'outline' | 'soft';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** `outline` = hairline status chip, `soft` = filled light-gray marker. */
  variant?: BadgeVariant;
}

/**
 * Small system tag. Per the brand brief this is the one place uppercase +
 * letter-spacing is allowed, and it never carries a decorative color.
 */
export function Badge({ variant = 'outline', className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx(styles.base, styles[variant], className)} {...rest}>
      {children}
    </span>
  );
}
