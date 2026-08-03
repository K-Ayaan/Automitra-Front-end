import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './SettingsNav.module.css';

export interface SettingsNavChild {
  id: string;
  label: string;
}

export interface SettingsNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
  children?: SettingsNavChild[];
}

export interface SettingsNavProps {
  items: SettingsNavItem[];
  activeId: string;
  /** Selected sub-item within the active section. */
  activeChildId?: string;
  onSelect?: (id: string, childId?: string) => void;
  heading?: string;
  className?: string;
}

/**
 * Second-level navigation card. Sub-items are only rendered for the active
 * section, matching the prototypes.
 */
export function SettingsNav({
  items,
  activeId,
  activeChildId,
  onSelect,
  heading = 'Settings',
  className,
}: SettingsNavProps) {
  return (
    <nav className={cx(styles.nav, className)} aria-label="Settings">
      <div className={styles.heading}>{heading}</div>

      {items.map((item) => {
        const isActive = item.id === activeId;

        return (
          <div key={item.id}>
            <button
              type="button"
              className={cx(styles.item, isActive && styles.itemActive)}
              aria-current={isActive && !activeChildId ? 'page' : undefined}
              onClick={() => onSelect?.(item.id, item.children?.[0]?.id)}
            >
              {item.icon}
              {item.label}
            </button>

            {isActive && item.children?.length ? (
              <div className={styles.children}>
                {item.children.map((child) => {
                  const isChildActive = child.id === activeChildId;

                  return (
                    <button
                      key={child.id}
                      type="button"
                      className={cx(styles.child, isChildActive && styles.childActive)}
                      aria-current={isChildActive ? 'page' : undefined}
                      onClick={() => onSelect?.(item.id, child.id)}
                    >
                      {child.label}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
