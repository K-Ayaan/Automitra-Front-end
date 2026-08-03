import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** CSS padding shorthand. Omit for edge-to-edge content such as a table. */
  padding?: CSSProperties['padding'];
  /** Clip content to the card radius (tables, lists with full-bleed rows). */
  flush?: boolean;
}

export function Card({ padding, flush = false, className, style, children, ...rest }: CardProps) {
  return (
    <div className={cx(styles.card, flush && styles.flush, className)} style={{ padding, ...style }} {...rest}>
      {children}
    </div>
  );
}
