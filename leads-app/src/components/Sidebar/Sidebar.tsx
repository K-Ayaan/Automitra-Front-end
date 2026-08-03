import { useState, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Icon, type StrokeIconName } from '../Icon/Icon';
import styles from './Sidebar.module.css';

export interface NavItem {
  key: string;
  label: string;
  icon: StrokeIconName;
}

export interface NavGroup {
  key: string;
  label: string;
  items: readonly NavItem[];
}

export interface SidebarProps {
  /** Wordmark. The brand has no logo asset — it always renders as type. */
  brand: ReactNode;
  groups: readonly NavGroup[];
  activeKey?: string;
  onNavigate?: (key: string) => void;
  /** Group keys collapsed on first render. All groups are open otherwise. */
  defaultCollapsed?: readonly string[];
  className?: string;
}

export function Sidebar({
  brand,
  groups,
  activeKey,
  onNavigate,
  defaultCollapsed = [],
  className,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set(defaultCollapsed));

  const toggle = (key: string) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <nav className={cx(styles.sidebar, className)} aria-label="Main">
      <div className={styles.brand}>{brand}</div>
      {groups.map((group) => {
        const open = !collapsed.has(group.key);
        return (
          <div key={group.key} className={styles.group}>
            <button
              type="button"
              className={styles.groupHeader}
              onClick={() => toggle(group.key)}
              aria-expanded={open}
            >
              <span className={styles.groupLabel}>{group.label}</span>
              <Icon
                name="chevronDown"
                size={12}
                className={styles.chevron}
                style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}
              />
            </button>
            {open && (
              <div className={styles.items}>
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={cx(styles.item, item.key === activeKey && styles.active)}
                    aria-current={item.key === activeKey ? 'page' : undefined}
                    onClick={() => onNavigate?.(item.key)}
                  >
                    <Icon name={item.icon} size={16} color="var(--text-primary)" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
