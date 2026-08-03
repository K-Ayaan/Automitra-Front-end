import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './InlineNote.module.css';

export interface InlineNoteProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Bordered single-line note that sits in a list alongside richer rows. */
export function InlineNote({ icon, children, className }: InlineNoteProps) {
  return (
    <p className={cx(styles.note, className)}>
      {icon != null ? <span className={styles.icon}>{icon}</span> : null}
      {children}
    </p>
  );
}
