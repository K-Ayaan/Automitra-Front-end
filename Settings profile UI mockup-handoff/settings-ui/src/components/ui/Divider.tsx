import { cx } from '@/lib/cx';
import styles from './Divider.module.css';

export interface DividerProps {
  /** `section` applies the 26px/20px rhythm used inside settings cards. */
  spacing?: 'none' | 'section';
  className?: string;
}

export function Divider({ spacing = 'none', className }: DividerProps) {
  return <hr className={cx(styles.divider, spacing === 'section' && styles.section, className)} />;
}
