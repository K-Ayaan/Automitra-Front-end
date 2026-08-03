import { useState } from 'react';
import { Avatar, initialsFrom } from '../primitives/Avatar';
import { ChevronDownIcon, Icon, type IconName } from '../icons';
import './Sidebar.css';

export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
}

export interface NavSection {
  id: string;
  /** Uppercase eyebrow above the group. */
  title: string;
  items: NavItem[];
  /** Collapsed groups keep the chevron but hide their items. */
  defaultCollapsed?: boolean;
}

export interface SidebarUser {
  name: string;
  role: string;
}

export interface SidebarProps {
  brand: string;
  sections: NavSection[];
  /** Id of the active nav item. */
  activeId: string;
  onNavigate?: (id: string) => void;
  user: SidebarUser;
}

export function Sidebar({ brand, sections, activeId, onNavigate, user }: SidebarProps) {
  const [collapsed, setCollapsed] = useState<Set<string>>(
    () => new Set(sections.filter((section) => section.defaultCollapsed).map((section) => section.id)),
  );

  const toggle = (id: string) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <aside className="am-sidebar">
      <div className="am-sidebar__brand">
        <Avatar size={26} tone="inverse" fontSize={13} fontWeight={800}>
          {brand.charAt(0).toUpperCase()}
        </Avatar>
        <span className="am-sidebar__brand-name">{brand}</span>
      </div>

      <nav className="am-sidebar__nav" aria-label="Main">
        {sections.map((section) => {
          const isCollapsed = collapsed.has(section.id);
          return (
            <div className="am-sidebar__section" key={section.id}>
              <button
                type="button"
                className="am-sidebar__section-header"
                aria-expanded={!isCollapsed}
                onClick={() => toggle(section.id)}
              >
                <span className="am-sidebar__section-title">{section.title}</span>
                <ChevronDownIcon className={`am-sidebar__chevron${isCollapsed ? ' is-collapsed' : ''}`} />
              </button>

              {!isCollapsed &&
                section.items.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`am-sidebar__item${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => onNavigate?.(item.id)}
                    >
                      <Icon name={item.icon} size={17} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
            </div>
          );
        })}
      </nav>

      <div className="am-sidebar__user">
        <Avatar size={28}>{initialsFrom(user.name)}</Avatar>
        <span className="am-sidebar__user-text">
          <span className="am-sidebar__user-name">{user.name}</span>
          <span className="am-sidebar__user-role">{user.role}</span>
        </span>
      </div>
    </aside>
  );
}
