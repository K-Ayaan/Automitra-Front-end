import type { HTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Inner padding in px. Design uses 18 (agent cards), 24 (main), 20 (rail). */
  padding?: number;
}

/** White surface, hairline border, 16px radius — the base container. */
export function Card({ padding, className, children, style, ...rest }: CardProps) {
  return (
    <div
      className={cx(styles.card, className)}
      style={padding === undefined ? style : { padding, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export type CardDividerProps = HTMLAttributes<HTMLDivElement>;

export function CardDivider({ className, ...rest }: CardDividerProps) {
  return <div className={cx(styles.divider, className)} role="separator" {...rest} />;
}
