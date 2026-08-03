import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Timeline.module.css';

export interface TimelineItem {
  id: string;
  text: ReactNode;
  time: ReactNode;
}

export interface TimelineProps {
  items: readonly TimelineItem[];
  title?: ReactNode;
  className?: string;
}

export function Timeline({ items, title, className }: TimelineProps) {
  return (
    <div className={className}>
      {title && <div className={styles.title}>{title}</div>}
      <ol className={styles.list} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.rail} aria-hidden="true">
              <div className={styles.dot} />
              <div className={styles.line} />
            </div>
            <div className={styles.content}>
              <div className={cx(styles.text, 'num')}>{item.text}</div>
              <div className={styles.time}>{item.time}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
