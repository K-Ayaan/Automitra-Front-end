import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../lib/cx';
import { Icon } from '../Icon/Icon';
import styles from './Drawer.module.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Panel width in px. */
  width?: number;
  /** Sticky footer, e.g. a note composer. */
  footer?: ReactNode;
  children?: ReactNode;
}

/** Right-hand detail panel over a plain scrim (the brand forbids blur). */
export function Drawer({ open, onClose, title, subtitle, width = 420, footer, children }: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      <div className={styles.scrim} onClick={onClose} />
      <aside
        className={styles.panel}
        style={{ width }}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Details'}
      >
        <header className={styles.header}>
          <div>
            <div className={styles.title}>{title}</div>
            {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <Icon name="close" size={16} strokeWidth={1.7} />
          </button>
        </header>
        {children}
        {footer && <div className={styles.footer}>{footer}</div>}
      </aside>
    </>,
    document.body,
  );
}

export interface DrawerSectionProps {
  /** Gap between the section's children. */
  gap?: number;
  /** Hairline under the section. On by default. */
  divider?: boolean;
  /** Makes the section the scrolling region of the panel. */
  scroll?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function DrawerSection({
  gap,
  divider = true,
  scroll = false,
  className,
  style,
  children,
}: DrawerSectionProps) {
  return (
    <section
      className={cx(scroll ? styles.body : styles.section, divider && styles.divider, className)}
      style={{ gap, ...style }}
    >
      {children}
    </section>
  );
}

export interface DrawerRowProps {
  label: ReactNode;
  children: ReactNode;
  /** Render the value in the numeric face (phone numbers, emails, counts). */
  numeric?: boolean;
}

export function DrawerRow({ label, children, numeric = false }: DrawerRowProps) {
  return (
    <div className={styles.row}>
      <span className={styles.rowLabel}>{label}</span>
      <span className={cx(styles.rowValue, numeric && 'num')}>{children}</span>
    </div>
  );
}
