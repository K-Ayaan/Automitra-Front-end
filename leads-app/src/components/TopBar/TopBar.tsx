import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Avatar } from '../Avatar/Avatar';
import { Icon } from '../Icon/Icon';
import styles from './TopBar.module.css';

export interface TopBarProps {
  /** Placeholder copy in the command/search entry point. */
  searchLabel?: string;
  onSearchClick?: () => void;
  onNotificationsClick?: () => void;
  /** Signed-in user; renders as an initials avatar. */
  user?: { name: string; initials?: string };
  /** Replaces the default notification + avatar cluster. */
  actions?: ReactNode;
  className?: string;
}

export function TopBar({
  searchLabel = 'Ask Automitra',
  onSearchClick,
  onNotificationsClick,
  user,
  actions,
  className,
}: TopBarProps) {
  return (
    <header className={cx(styles.topBar, className)}>
      <button type="button" className={styles.search} onClick={onSearchClick}>
        <Icon name="search" size={15} color="var(--text-secondary)" />
        <span>{searchLabel}</span>
      </button>
      <div className={styles.actions}>
        {actions ?? (
          <>
            <button
              type="button"
              className={styles.iconAction}
              onClick={onNotificationsClick}
              aria-label="Notifications"
            >
              <Icon name="bell" size={18} />
            </button>
            {user && <Avatar name={user.name} initials={user.initials} size={32} />}
          </>
        )}
      </div>
    </header>
  );
}
