import type { CSSProperties } from 'react';
import { cx } from '@/utils/cx';
import styles from './ProgressBar.module.css';

export interface ProgressBarProps {
  /** 0–1. */
  value: number;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

export function ProgressBar({ value, className, style, ...aria }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), 1);
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
      className={cx(styles.track, className)}
      style={style}
      {...aria}
    >
      <div className={styles.fill} style={{ width: `${clamped * 100}%` }} />
    </div>
  );
}
