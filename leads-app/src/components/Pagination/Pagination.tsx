import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../Icon/Icon';
import styles from './Pagination.module.css';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Left-hand caption, e.g. "Showing 1 to 10 of 1,204 leads". */
  summary?: ReactNode;
  /** How many numbered buttons to show at once. */
  windowSize?: number;
  className?: string;
}

/** Numbered page buttons around the current page, clamped to `[1, pageCount]`. */
function pageWindow(page: number, pageCount: number, windowSize: number): number[] {
  const size = Math.min(windowSize, pageCount);
  let start = Math.max(1, page - Math.floor(size / 2));
  start = Math.min(start, Math.max(1, pageCount - size + 1));
  return Array.from({ length: size }, (_, index) => start + index);
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  summary,
  windowSize = 5,
  className,
}: PaginationProps) {
  const pages = pageWindow(page, pageCount, windowSize);

  return (
    <div className={cx(styles.pagination, className)}>
      <div className={cx(styles.summary, 'num')}>{summary}</div>
      <nav className={styles.pages} aria-label="Pagination">
        <button
          type="button"
          className={styles.page}
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <Icon name="chevronLeft" size={13} strokeWidth={1.6} />
        </button>
        {pages.map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            className={cx(styles.page, n === page && styles.current)}
            onClick={() => onPageChange(n)}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          className={styles.page}
          aria-label="Next page"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          <Icon name="chevronRight" size={13} strokeWidth={1.6} />
        </button>
      </nav>
    </div>
  );
}
