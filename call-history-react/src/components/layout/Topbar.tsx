import { Fragment } from 'react';
import { BellIcon, ChevronRightIcon, HelpIcon } from '../icons';
import { Avatar } from '../ui/Avatar';
import { IconButton } from '../ui/IconButton';
import './Topbar.css';

export interface Breadcrumb {
  label: string;
  href?: string;
}

export interface TopbarProps {
  /** Last entry renders as the current page (bold, not a link). */
  breadcrumbs: readonly Breadcrumb[];
  user: { name: string };
  hasNotifications?: boolean;
  onHelpClick?: () => void;
  onNotificationsClick?: () => void;
  onUserClick?: () => void;
}

export function Topbar({
  breadcrumbs,
  user,
  hasNotifications = false,
  onHelpClick,
  onNotificationsClick,
  onUserClick,
}: TopbarProps) {
  return (
    <header className="am-topbar">
      <nav className="am-topbar__breadcrumbs" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <Fragment key={crumb.label}>
              {index > 0 && <ChevronRightIcon size={14} className="am-topbar__separator" />}
              {isLast ? (
                <span className="am-topbar__crumb am-topbar__crumb--current" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <a className="am-topbar__crumb" href={crumb.href ?? '#'}>
                  {crumb.label}
                </a>
              )}
            </Fragment>
          );
        })}
      </nav>

      <div className="am-topbar__actions">
        <IconButton size="md" label="Help" onClick={onHelpClick}>
          <HelpIcon size={16} />
        </IconButton>
        <IconButton
          size="md"
          label="Notifications"
          showIndicator={hasNotifications}
          onClick={onNotificationsClick}
        >
          <BellIcon size={16} />
        </IconButton>
        <button type="button" className="am-topbar__user" onClick={onUserClick} aria-label="Account">
          <Avatar name={user.name} size={34} />
        </button>
      </div>
    </header>
  );
}
