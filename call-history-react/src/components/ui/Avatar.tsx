import './Avatar.css';

export interface AvatarProps {
  /** Full name; initials are derived from it when `initials` is not given. */
  name: string;
  initials?: string;
  /** Diameter in px. 30 in the sidebar, 34 in the topbar. */
  size?: number;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Initials-only avatar — the system uses no photography anywhere. */
export function Avatar({ name, initials, size = 30 }: AvatarProps) {
  return (
    <span
      className="am-avatar"
      title={name}
      aria-label={name}
      role="img"
      style={{ width: size, height: size, fontSize: size <= 30 ? 11.5 : 12 }}
    >
      {initials ?? getInitials(name)}
    </span>
  );
}
