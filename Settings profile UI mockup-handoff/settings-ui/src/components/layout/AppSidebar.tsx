import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Avatar } from '@/components/ui/Avatar';
import styles from './AppSidebar.module.css';

export interface AppNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
}

export interface AppSidebarUser {
  name: string;
  initials: string;
  avatarUrl?: string;
}

export interface AppSidebarProps {
  items: AppNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  brand?: { name: string; initial: string };
  user?: AppSidebarUser;
  className?: string;
}

/** Product-level navigation rail. */
export function AppSidebar({
  items,
  activeId,
  onSelect,
  brand = { name: 'Automitra', initial: 'A' },
  user,
  className,
}: AppSidebarProps) {
  return (
    <nav className={cx(styles.sidebar, className)} aria-label="Main">
      <div className={styles.brand}>
        <Avatar shape="mark" initials={brand.initial} size={22} fontSize={12} />
        <span className={styles.brandName}>{brand.name}</span>
      </div>

      {items.map((item) => {
        const isActive = item.id === activeId;
        const content = (
          <>
            {item.icon}
            {item.label}
          </>
        );

        return item.href ? (
          <a
            key={item.id}
            href={item.href}
            className={cx(styles.item, isActive && styles.active)}
            aria-current={isActive ? 'page' : undefined}
          >
            {content}
          </a>
        ) : (
          <button
            key={item.id}
            type="button"
            className={cx(styles.item, isActive && styles.active)}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect?.(item.id)}
          >
            {content}
          </button>
        );
      })}

      <div className={styles.spacer} />

      {user ? (
        <div className={styles.user}>
          <Avatar initials={user.initials} src={user.avatarUrl} size={26} fontSize={11} />
          <span className={styles.userName}>{user.name}</span>
        </div>
      ) : null}
    </nav>
  );
}
