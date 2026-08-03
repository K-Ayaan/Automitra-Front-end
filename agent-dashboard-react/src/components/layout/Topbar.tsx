import { Avatar, initialsFrom } from '../primitives/Avatar';
import { Divider } from '../primitives/Divider';
import { IconButton } from '../primitives/IconButton';
import { SearchField } from '../primitives/SearchField';
import { BellIcon } from '../icons';
import './Topbar.css';

export interface TopbarProps {
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onNotifications?: () => void;
  userName: string;
}

export function Topbar({
  searchPlaceholder = 'Search agents, calls, contacts',
  searchValue,
  onSearchChange,
  onNotifications,
  userName,
}: TopbarProps) {
  return (
    <header className="am-topbar">
      <SearchField
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={(event) => onSearchChange?.(event.target.value)}
      />

      <div className="am-topbar__actions">
        <IconButton variant="plain" label="Notifications" onClick={onNotifications}>
          <BellIcon />
        </IconButton>
        <Divider orientation="vertical" />
        <Avatar size={28}>{initialsFrom(userName)}</Avatar>
      </div>
    </header>
  );
}
