import type { ReactNode, SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Rendered box in px. Defaults to 17 — the sidebar/nav size. */
  size?: number;
  /** DS calls for 1.5px line icons everywhere; override only for a reason. */
  strokeWidth?: number;
}

/**
 * Shared outline-icon frame. Every icon inherits `currentColor`, so colour is
 * always set by the parent — never by the icon itself.
 */
function OutlineIcon({ size = 17, strokeWidth = 1.5, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Solid-fill frame — only the kebab dots use it. */
function SolidIcon({ size = 16, children, ...rest }: Omit<IconProps, 'strokeWidth'> & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const BotIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M12 8V4H8" />
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
  </OutlineIcon>
);

export const DashboardIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <rect x="3" y="3" width="7" height="9" rx="1.5" />
    <rect x="14" y="3" width="7" height="5" rx="1.5" />
    <rect x="14" y="12" width="7" height="9" rx="1.5" />
    <rect x="3" y="16" width="7" height="5" rx="1.5" />
  </OutlineIcon>
);

export const PhoneIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.94.36 1.87.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.94.34 1.87.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </OutlineIcon>
);

export const HashIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
  </OutlineIcon>
);

export const TrendingUpIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M3 3v18h18" />
    <path d="m7 15 4-5 3 3 5-7" />
  </OutlineIcon>
);

export const UsersIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  </OutlineIcon>
);

export const TargetIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </OutlineIcon>
);

export const PipelineIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <rect x="3" y="4" width="5" height="12" rx="1.5" />
    <rect x="10" y="4" width="5" height="8" rx="1.5" />
    <rect x="17" y="4" width="4" height="16" rx="1.5" />
  </OutlineIcon>
);

export const FileTextIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </OutlineIcon>
);

export const PlugIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z" />
    <path d="M12 18v4" />
  </OutlineIcon>
);

export const SettingsIcon = (props: IconProps) => (
  <OutlineIcon {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </OutlineIcon>
);

export const ChevronDownIcon = (props: IconProps) => (
  <OutlineIcon size={14} {...props}>
    <path d="m6 9 6 6 6-6" />
  </OutlineIcon>
);

export const SearchIcon = (props: IconProps) => (
  <OutlineIcon size={15} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </OutlineIcon>
);

export const BellIcon = (props: IconProps) => (
  <OutlineIcon size={18} {...props}>
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </OutlineIcon>
);

export const PlusIcon = (props: IconProps) => (
  <OutlineIcon size={16} {...props}>
    <path d="M12 5v14M5 12h14" />
  </OutlineIcon>
);

export const BookmarkIcon = (props: IconProps) => (
  <OutlineIcon size={16} {...props}>
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </OutlineIcon>
);

export const TrashIcon = (props: IconProps) => (
  <OutlineIcon size={16} {...props}>
    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  </OutlineIcon>
);

export const CloseIcon = (props: IconProps) => (
  <OutlineIcon size={17} {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </OutlineIcon>
);

export const MoreVerticalIcon = (props: Omit<IconProps, 'strokeWidth'>) => (
  <SolidIcon {...props}>
    <circle cx="12" cy="5" r="1.4" />
    <circle cx="12" cy="12" r="1.4" />
    <circle cx="12" cy="19" r="1.4" />
  </SolidIcon>
);

/** Name → component, so nav/menu data can stay serialisable. */
export const iconRegistry = {
  bot: BotIcon,
  dashboard: DashboardIcon,
  phone: PhoneIcon,
  hash: HashIcon,
  trendingUp: TrendingUpIcon,
  users: UsersIcon,
  target: TargetIcon,
  pipeline: PipelineIcon,
  fileText: FileTextIcon,
  plug: PlugIcon,
  settings: SettingsIcon,
  bookmark: BookmarkIcon,
  trash: TrashIcon,
} as const;

export type IconName = keyof typeof iconRegistry;

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = iconRegistry[name];
  return <Component {...props} />;
}
