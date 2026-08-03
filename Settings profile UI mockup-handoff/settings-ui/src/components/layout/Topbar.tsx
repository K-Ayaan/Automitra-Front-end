import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Avatar } from '@/components/ui/Avatar';
import { BellIcon, SearchIcon } from '@/components/ui/Icon';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import styles from './Topbar.module.css';

export interface TopbarProps {
  breadcrumbs: Crumb[];
  user?: { name: string; initials: string; avatarUrl?: string };
  onSearch?: () => void;
  onNotifications?: () => void;
  /** Extra controls rendered before the avatar. */
  actions?: ReactNode;
  className?: string;
}

export function Topbar({
  breadcrumbs,
  user,
  onSearch,
  onNotifications,
  actions,
  className,
}: TopbarProps) {
  return (
    <header className={cx(styles.topbar, className)}>
      <Breadcrumbs items={breadcrumbs} />
      <div className={styles.actions}>
        {actions}
        {onSearch ? (
          <button type="button" className={styles.iconButton} onClick={onSearch} aria-label="Search">
            <SearchIcon size={17} />
          </button>
        ) : null}
        {onNotifications ? (
          <button
            type="button"
            className={styles.iconButton}
            onClick={onNotifications}
            aria-label="Notifications"
          >
            <BellIcon size={17} />
          </button>
        ) : null}
        {user ? (
          <Avatar initials={user.initials} src={user.avatarUrl} size={28} fontSize={11} />
        ) : null}
      </div>
    </header>
  );
}
