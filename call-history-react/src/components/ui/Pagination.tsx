import { ChevronLeftIcon, PageNextIcon } from '../icons';
import './Pagination.css';

export interface PaginationProps {
  /** 1-based. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Left-hand summary, e.g. "Showing 1 to 7 of 282 calls". */
  summary?: string;
  /**
   * Page buttons shown either side of the current page. The default of 2 reproduces
   * the mockup's `1 2 3 … 29` while on page 1.
   */
  siblingCount?: number;
}

export type PageItem = number | 'gap';

/**
 * Page-button window: always the first and last page, `siblingCount` either side of
 * the current one, and an ellipsis wherever that skips a run.
 */
export function getPageItems(page: number, pageCount: number, siblingCount = 2): PageItem[] {
  if (pageCount <= 1) return pageCount === 1 ? [1] : [];

  const pages = new Set<number>([1, pageCount]);
  for (let i = page - siblingCount; i <= page + siblingCount; i += 1) {
    if (i >= 1 && i <= pageCount) pages.add(i);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageItem[] = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) items.push('gap');
    items.push(value);
  });
  return items;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  summary,
  siblingCount = 2,
}: PaginationProps) {
  const items = getPageItems(page, pageCount, siblingCount);

  return (
    <div className="am-pagination">
      {summary && <span className="am-pagination__summary">{summary}</span>}

      <nav className="am-pagination__pages" aria-label="Pagination">
        <button
          type="button"
          className="am-pagination__step"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeftIcon size={14} />
        </button>

        {items.map((item, index) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              className={[
                'am-pagination__page',
                item === page ? 'am-pagination__page--current' : '',
                item >= 10 ? 'am-pagination__page--wide' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onPageChange(item)}
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Page ${item}`}
            >
              {item}
            </button>
          ) : (
            <span key={`gap-${index}`} className="am-pagination__gap" aria-hidden="true">
              …
            </span>
          ),
        )}

        <button
          type="button"
          className="am-pagination__step"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next page"
        >
          <PageNextIcon size={14} />
        </button>
      </nav>
    </div>
  );
}
