import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '@/lib/cx';
import { MoreVerticalIcon } from './Icon';
import styles from './RowMenu.module.css';

export interface RowMenuItem {
  id: string;
  label: string;
  /** Bolds the item — the prototypes mark the destructive choice this way. */
  strong?: boolean;
  onSelect?: () => void;
}

export interface RowMenuProps {
  items: RowMenuItem[];
  /** `up` flips the panel above the trigger, for rows near the bottom. */
  placement?: 'down' | 'up';
  /** Describes the row the menu acts on, e.g. "Actions for Rhea Menon". */
  label: string;
  className?: string;
}

/** Overflow menu on a table row. Closes on outside click, Escape, or select. */
export function RowMenu({ items, placement = 'down', label, className }: RowMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div className={cx(styles.container, className)} ref={containerRef}>
      <button
        type="button"
        className={cx(styles.trigger, open && styles.triggerOpen)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        <MoreVerticalIcon size={16} />
      </button>

      {open ? (
        <div
          id={menuId}
          className={cx(styles.menu, placement === 'up' && styles.menuUp)}
          role="menu"
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className={cx(styles.item, item.strong && styles.itemStrong)}
              onClick={() => {
                setOpen(false);
                item.onSelect?.();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
