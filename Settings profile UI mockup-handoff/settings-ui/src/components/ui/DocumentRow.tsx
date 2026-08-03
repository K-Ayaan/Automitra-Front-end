import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { FileIcon } from './Icon';
import styles from './DocumentRow.module.css';

export interface DocumentRowProps {
  title: ReactNode;
  /** Requirements line, or the uploaded file name and size. */
  description?: ReactNode;
  /** Status tag beside the title, e.g. a "Needs replacement" `<Badge>`. */
  badge?: ReactNode;
  /** Trailing control — an `<UploadButton>` or a "Replace" `<TextLink>`. */
  action?: ReactNode;
  icon?: ReactNode;
  /** Outlines the row in near-black to mark it as the blocking item. */
  emphasis?: boolean;
  className?: string;
}

/** One requirement in a document checklist. */
export function DocumentRow({
  title,
  description,
  badge,
  action,
  icon,
  emphasis = false,
  className,
}: DocumentRowProps) {
  return (
    <div
      className={cx(
        styles.row,
        emphasis && styles.emphasis,
        badge != null && styles.withBadge,
        className,
      )}
    >
      <span className={styles.icon}>{icon ?? <FileIcon size={16} />}</span>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{title}</span>
          {badge}
        </div>
        {description != null ? <div className={styles.description}>{description}</div> : null}
      </div>
      {action != null ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
