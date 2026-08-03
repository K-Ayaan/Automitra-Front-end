import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

/** `title` is the card's eyebrow heading here, not the HTML tooltip attribute. */
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Adds `--shadow-card`. The table card is elevated; stat and filter cards are flat. */
  elevated?: boolean;
  /** Small uppercase eyebrow rendered above the content ("Filter Calls"). */
  title?: ReactNode;
  children: ReactNode;
}

/** White surface, hairline border, 16px radius — the base container of the system. */
export function Card({ elevated = false, title, children, className, ...rest }: CardProps) {
  return (
    <div
      className={['am-card', elevated ? 'am-card--elevated' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {title !== undefined && <span className="am-card__title">{title}</span>}
      {children}
    </div>
  );
}
