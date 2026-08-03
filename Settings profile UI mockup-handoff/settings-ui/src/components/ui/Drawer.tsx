import { useEffect, useId, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { XIcon } from './Icon';
import styles from './Drawer.module.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Header content left of the close button — title, badge, sub-action. */
  header: ReactNode;
  /** Names the drawer for assistive tech when `header` is a rich node. */
  label: string;
  children: ReactNode;
  /** Panel width in px. */
  width?: number;
  className?: string;
}

/** Right-edge panel over a scrim — the connector management surface. */
export function Drawer({
  open,
  onClose,
  header,
  label,
  children,
  width = 420,
  className,
}: DrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.scrim} onClick={onClose}>
      <aside
        className={cx(styles.panel, className)}
        style={{ width }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <div id={titleId} aria-label={label} className={styles.headerBody}>
            {header}
          </div>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
            <XIcon size={16} />
          </button>
        </header>

        <div className={styles.body}>{children}</div>
      </aside>
    </div>
  );
}
