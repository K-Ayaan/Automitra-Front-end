import type { MouseEventHandler, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './TextLink.module.css';

export interface TextLinkProps {
  children: ReactNode;
  /** Renders an `<a>`. Omit it and you get a `<button>` instead. */
  href?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement & HTMLButtonElement>;
  tone?: 'default' | 'muted';
  strong?: boolean;
  className?: string;
  'aria-label'?: string;
}

/**
 * Underlined inline affordance. Navigation renders as an anchor; in-page
 * actions render as a button so they stay keyboard-reachable.
 */
export function TextLink({
  children,
  href,
  target,
  rel,
  onClick,
  tone = 'default',
  strong = false,
  className,
  'aria-label': ariaLabel,
}: TextLinkProps) {
  const classes = cx(
    styles.link,
    tone === 'muted' && styles.muted,
    strong && styles.strong,
    className,
  );

  if (href !== undefined) {
    return (
      <a
        className={classes}
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noreferrer' : undefined)}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
