import { useEffect, useId, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { XIcon } from './Icon';
import styles from './Modal.module.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Rendered left of the title, e.g. a connector's logo tile. */
  icon?: ReactNode;
  children: ReactNode;
  /** Right-aligned action row, normally Cancel + a primary `<Button>`. */
  footer?: ReactNode;
  /** Dialog width in px. The prototypes use 360–500 depending on the form. */
  width?: number;
  className?: string;
}

/** Centred dialog over a scrim. Escape and scrim clicks both dismiss. */
export function Modal({
  open,
  onClose,
  title,
  icon,
  children,
  footer,
  width = 480,
  className,
}: ModalProps) {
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
      <div
        className={cx(styles.dialog, className)}
        style={{ width }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div className={styles.heading}>
            {icon}
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
          </div>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
            <XIcon size={16} />
          </button>
        </div>

        <div className={styles.body}>{children}</div>

        {footer != null ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>
  );
}
