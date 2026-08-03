import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Dialog width in px. */
  width?: number;
  /** Labels the dialog for assistive tech; point at the title element's id. */
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Scrim + centred panel. Plain scrim, no blur — per the design system.
 * Closes on Escape and on scrim click, and locks body scroll while open.
 */
export function Modal({ open, onClose, width = 900, labelledBy, children, className }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="am-modal__scrim"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={['am-modal__panel', className].filter(Boolean).join(' ')}
        style={{ '--am-modal-width': `${width}px` } as CSSProperties}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
