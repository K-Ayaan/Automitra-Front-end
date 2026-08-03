import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '../icons';
import { IconButton } from './IconButton';
import './Drawer.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  /** Panel width; the design uses 440px. */
  width?: number | string;
}

/**
 * Right-hand overlay panel with a plain scrim (the system forbids blur).
 * Closes on Escape or scrim click, restores focus to the trigger on close, and
 * locks body scroll while open.
 */
export function Drawer({ open, onClose, title, description, children, width = 440 }: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  // Portalled to <body> so no scrolling or clipping ancestor can trap the panel.
  return createPortal(
    <div className="am-drawer">
      <div className="am-drawer__scrim" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        tabIndex={-1}
        className="am-drawer__panel"
        style={{ width }}
      >
        <header className="am-drawer__header">
          <div className="am-drawer__heading">
            <span className="am-drawer__title">{title}</span>
            {description && <span className="am-drawer__description">{description}</span>}
          </div>
          <IconButton size="sm" bordered={false} label="Close" onClick={onClose}>
            <CloseIcon size={16} />
          </IconButton>
        </header>

        <div className="am-drawer__body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** Full-bleed hairline between drawer sections, inset by the drawer padding. */
export function DrawerDivider() {
  return <div className="am-drawer__divider" />;
}

export interface DrawerSectionProps {
  title?: ReactNode;
  /** Lets the section absorb leftover height and scroll internally (transcript). */
  grow?: boolean;
  /** Removes the bottom padding step used by the last section. */
  last?: boolean;
  children: ReactNode;
}

export function DrawerSection({ title, grow = false, last = false, children }: DrawerSectionProps) {
  return (
    <section
      className={[
        'am-drawer__section',
        grow ? 'am-drawer__section--grow' : '',
        last ? 'am-drawer__section--last' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {title && <h3 className="am-drawer__section-title">{title}</h3>}
      {children}
    </section>
  );
}
