import type { CSSProperties, ReactNode, Ref } from 'react';
import './Menu.css';

export interface MenuItemDef {
  type?: 'item';
  id: string;
  label: string;
  icon?: ReactNode;
  /** `strong` renders the heavier weight the design uses for destructive items. */
  emphasis?: 'default' | 'strong';
  onSelect?: () => void;
}

export interface MenuDividerDef {
  type: 'divider';
  id: string;
}

export type MenuEntry = MenuItemDef | MenuDividerDef;

export interface MenuProps {
  items: MenuEntry[];
  /** Menu width in px. */
  width?: number;
  /** Accessible name, usually the row the menu belongs to. */
  label?: string;
  ref?: Ref<HTMLDivElement>;
  className?: string;
  style?: CSSProperties;
}

export function Menu({ items, width = 196, label, ref, className, style }: MenuProps) {
  return (
    <div
      ref={ref}
      role="menu"
      aria-label={label}
      className={['am-menu', className].filter(Boolean).join(' ')}
      style={{ '--am-menu-width': `${width}px`, ...style } as CSSProperties}
    >
      {items.map((entry) =>
        entry.type === 'divider' ? (
          <div key={entry.id} className="am-menu__divider" role="separator" />
        ) : (
          <button
            key={entry.id}
            type="button"
            role="menuitem"
            className={`am-menu__item am-menu__item--${entry.emphasis ?? 'default'}`}
            onClick={entry.onSelect}
          >
            {entry.icon}
            {entry.label}
          </button>
        ),
      )}
    </div>
  );
}
