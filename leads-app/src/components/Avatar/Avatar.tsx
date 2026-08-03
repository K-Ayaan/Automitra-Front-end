import { cx } from '../../lib/cx';
import styles from './Avatar.module.css';

export interface AvatarProps {
  /** Full name — initials are derived from it when `initials` is not given. */
  name?: string;
  initials?: string;
  /** Diameter in px. The design uses 32 (top bar) and 22 (table rows). */
  size?: number;
  /** Defaults to roughly 40% of the diameter, matching the design's 12px @ 32 / 10px @ 22. */
  fontSize?: number;
  className?: string;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function Avatar({ name, initials, size = 32, fontSize, className }: AvatarProps) {
  const text = initials ?? (name ? getInitials(name) : '');
  return (
    <div
      className={cx(styles.avatar, className)}
      style={{ width: size, height: size, fontSize: fontSize ?? (size >= 32 ? 12 : 10) }}
      aria-hidden={name ? undefined : true}
      title={name}
    >
      {text}
    </div>
  );
}
