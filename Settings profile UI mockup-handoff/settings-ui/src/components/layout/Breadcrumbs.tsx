import { cx } from '@/lib/cx';
import { ChevronRightIcon } from '@/components/ui/Icon';
import styles from './Breadcrumbs.module.css';

export interface Crumb {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: Crumb[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav className={cx(styles.breadcrumbs, className)} aria-label="Breadcrumb">
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className={styles.crumb}>
              {item.href && !isLast ? (
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span
                  className={isLast ? styles.current : undefined}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? <ChevronRightIcon size={14} className={styles.separator} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
