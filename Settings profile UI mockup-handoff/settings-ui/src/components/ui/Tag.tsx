import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Tag.module.css';

export interface TagProps {
  children: ReactNode;
  icon?: ReactNode;
  /**
   * `default` is the grey chip used for roles and number types. `quiet` is the
   * lighter fill the prototypes give to absent states ("Voice Only"). `outline`
   * is the white-on-grey chip used inside the Buy Number list.
   */
  tone?: 'default' | 'quiet' | 'outline';
  className?: string;
}

/** Sentence-case grey chip — roles, number types, connection states. */
export function Tag({ children, icon, tone = 'default', className }: TagProps) {
  return (
    <span className={cx(styles.tag, styles[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

export interface CountryTagProps {
  /** ISO country code, e.g. "IN". */
  children: ReactNode;
  className?: string;
}

/** Uppercase country code that prefixes a phone number. */
export function CountryTag({ children, className }: CountryTagProps) {
  return <span className={cx(styles.country, className)}>{children}</span>;
}
