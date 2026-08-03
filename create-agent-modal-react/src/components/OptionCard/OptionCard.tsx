import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Badge } from '@/components/Badge';
import { ChevronRightIcon } from '@/components/Icon';
import { cx } from '@/utils/cx';
import styles from './OptionCard.module.css';

export interface OptionCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  /** Icon rendered inside the 40px disc. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Optional uppercase marker chip under the description. */
  badge?: ReactNode;
  /** Trailing affordance. Defaults to a right chevron; pass `null` to drop it. */
  trailing?: ReactNode;
}

/**
 * A selectable row: icon disc + title/description (+ optional chip) + chevron.
 * Renders as a `<button>` so keyboard and screen-reader users get it for free.
 */
export function OptionCard({
  icon,
  title,
  description,
  badge,
  trailing,
  className,
  type = 'button',
  ...rest
}: OptionCardProps) {
  return (
    <button type={type} className={cx(styles.option, className)} {...rest}>
      {icon ? <span className={styles.media}>{icon}</span> : null}
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        {description ? <span className={styles.description}>{description}</span> : null}
        {badge ? (
          <Badge variant="soft" className={styles.badge}>
            {badge}
          </Badge>
        ) : null}
      </span>
      {trailing === undefined ? (
        <ChevronRightIcon size={17} className={styles.chevron} />
      ) : (
        trailing
      )}
    </button>
  );
}

export type OptionCardListProps = HTMLAttributes<HTMLDivElement>;

/** Vertical stack of `OptionCard`s with the design's 10px gutter. */
export function OptionCardList({ className, children, ...rest }: OptionCardListProps) {
  return (
    <div className={cx(styles.list, className)} {...rest}>
      {children}
    </div>
  );
}
