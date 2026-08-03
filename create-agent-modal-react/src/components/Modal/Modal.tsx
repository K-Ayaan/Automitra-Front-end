import { useCallback, useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '@/components/Icon';
import { Button } from '@/components/Button';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { cx } from '@/utils/cx';
import styles from './Modal.module.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Heading text. Wired to `aria-labelledby`. */
  title: ReactNode;
  /** Sub-line under the heading. Wired to `aria-describedby`. */
  description?: ReactNode;
  /** Panel width in px. Design: 480. */
  width?: number;
  /** Show the top-right close button. */
  showCloseButton?: boolean;
  /** Close when the scrim is clicked. */
  closeOnScrimClick?: boolean;
  /** Close on Escape. */
  closeOnEscape?: boolean;
  /**
   * `absolute` fills the nearest positioned ancestor (matches the design's
   * fixed-size app shell); `fixed` covers the viewport (normal app usage).
   */
  position?: 'absolute' | 'fixed';
  /** Portal target. Defaults to `document.body`. */
  container?: Element | null;
  /** Accessible label for the close button. */
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Centered dialog over a plain scrim — no blur, per the brand brief.
 * Handles Escape, scrim click, focus trap, focus restore and body scroll lock.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  width = 480,
  showCloseButton = true,
  closeOnScrimClick = true,
  closeOnEscape = true,
  position = 'fixed',
  container,
  closeLabel = 'Close dialog',
  className,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeOnEscape, onClose]);

  const handleScrimClick = useCallback(() => {
    if (closeOnScrimClick) onClose();
  }, [closeOnScrimClick, onClose]);

  if (!open) return null;

  const overlay = (
    <div className={cx(styles.root, position === 'fixed' && styles.fixed)}>
      <div className={styles.scrim} onClick={handleScrimClick} />
      <div className={styles.positioner}>
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          tabIndex={-1}
          style={{ width }}
          className={cx(styles.panel, className)}
        >
          <div className={styles.header}>
            <div>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              {description ? (
                <p id={descriptionId} className={styles.description}>
                  {description}
                </p>
              ) : null}
            </div>
            {showCloseButton ? (
              <Button variant="icon" onClick={onClose} aria-label={closeLabel}>
                <CloseIcon size={16} />
              </Button>
            ) : null}
          </div>
          <div className={styles.body}>{children}</div>
        </div>
      </div>
    </div>
  );

  const target = container ?? (typeof document !== 'undefined' ? document.body : null);
  return target ? createPortal(overlay, target) : overlay;
}
