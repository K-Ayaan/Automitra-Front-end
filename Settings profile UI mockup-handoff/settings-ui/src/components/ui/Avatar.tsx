import { cx } from '@/lib/cx';
import styles from './Avatar.module.css';

export interface AvatarProps {
  /** Initials shown when no image is available, e.g. "RM". */
  initials: string;
  src?: string;
  alt?: string;
  size?: number;
  fontSize?: number;
  /** `mark` renders the squared brand tile used for the product logo. */
  shape?: 'circle' | 'mark';
  className?: string;
}

export function Avatar({
  initials,
  src,
  alt,
  size = 28,
  fontSize,
  shape = 'circle',
  className,
}: AvatarProps) {
  return (
    <span
      className={cx(styles.avatar, shape === 'mark' && styles.mark, className)}
      style={{ width: size, height: size, fontSize: fontSize ?? Math.round(size * 0.4) }}
      aria-hidden={src ? undefined : true}
    >
      {src ? <img className={styles.image} src={src} alt={alt ?? initials} /> : initials}
    </span>
  );
}
