import type { ReactNode } from 'react';
import { ChevronDownIcon, ChevronUpDownIcon } from '../icons';
import { Avatar } from '../ui/Avatar';
import './Sidebar.css';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  /** Right-aligned count, e.g. the 282 next to Calls. */
  badge?: ReactNode;
  href?: string;
}

export interface SidebarNavGroup {
  id: string;
  /** Uppercase group heading: Platform, CRM, Tools. */
  label: string;
  items: SidebarNavItem[];
  /** Rendered collapsed; the chevron flips. Groups are expanded by default. */
  collapsed?: boolean;
}

export interface SidebarProps {
  brand: string;
  /** Single-letter mark shown in the dark square. Defaults to the brand initial. */
  brandMark?: string;
  groups: readonly SidebarNavGroup[];
  activeItemId: string;
  onNavigate?: (itemId: string) => void;
  onToggleGroup?: (groupId: string) => void;
  user: { name: string; org: string };
  onUserClick?: () => void;
}

export function Sidebar({
  brand,
  brandMark,
  groups,
  activeItemId,
  onNavigate,
  onToggleGroup,
  user,
  onUserClick,
}: SidebarProps) {
  return (
    <aside className="am-sidebar">
      <div className="am-sidebar__brand">
        <span className="am-sidebar__brand-mark">{brandMark ?? brand.charAt(0).toUpperCase()}</span>
        <span className="am-sidebar__brand-name">{brand}</span>
      </div>

      <nav className="am-sidebar__nav" aria-label="Main">
        {groups.map((group) => (
          <div key={group.id} className="am-sidebar__group">
            <button
              type="button"
              className="am-sidebar__group-header"
              onClick={() => onToggleGroup?.(group.id)}
              aria-expanded={!group.collapsed}
            >
              <span>{group.label}</span>
              <ChevronDownIcon
                size={13}
                className={`am-sidebar__group-chevron${
                  group.collapsed ? ' am-sidebar__group-chevron--collapsed' : ''
                }`}
              />
            </button>

            {!group.collapsed &&
              group.items.map((item) => {
                const active = item.id === activeItemId;
                return (
                  <a
                    key={item.id}
                    href={item.href ?? '#'}
                    aria-current={active ? 'page' : undefined}
                    onClick={(event) => {
                      if (!item.href) event.preventDefault();
                      onNavigate?.(item.id);
                    }}
                    className={`am-sidebar__item${active ? ' am-sidebar__item--active' : ''}`}
                  >
                    <span className="am-sidebar__item-icon">{item.icon}</span>
                    {item.label}
                    {item.badge !== undefined && (
                      <span className="am-sidebar__item-badge">{item.badge}</span>
                    )}
                  </a>
                );
              })}
          </div>
        ))}
      </nav>

      <button type="button" className="am-sidebar__user" onClick={onUserClick}>
        <Avatar name={user.name} size={30} />
        <span className="am-sidebar__user-text">
          <span className="am-sidebar__user-name">{user.name}</span>
          <span className="am-sidebar__user-org">{user.org}</span>
        </span>
        <ChevronUpDownIcon size={15} className="am-sidebar__user-chevron" />
      </button>
    </aside>
  );
}
