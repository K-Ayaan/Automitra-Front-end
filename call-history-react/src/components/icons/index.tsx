import { Icon, type IconProps } from './Icon';

export { Icon };
export type { IconProps };

/* ------------------------------------------------------------------ nav --- */

export const DashboardIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3" width="7" height="9" rx="1.5" />
    <rect x="14" y="3" width="7" height="5" rx="1.5" />
    <rect x="14" y="12" width="7" height="9" rx="1.5" />
    <rect x="3" y="16" width="7" height="5" rx="1.5" />
  </Icon>
);

export const PhoneIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </Icon>
);

export const AgentIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21c0-3.6 3.1-6 7-6s7 2.4 7 6" />
  </Icon>
);

export const PhoneNumberIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="6" y="2" width="12" height="20" rx="2.5" />
    <path d="M11 18h2" />
  </Icon>
);

export const CampaignIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z" />
    <path d="M18 8a5 5 0 0 1 0 8" />
  </Icon>
);

export const LeadsIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 20v-2a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v2" />
    <circle cx="9.5" cy="7" r="3.5" />
    <path d="M17 11h4M19 9v4" />
  </Icon>
);

export const ContactsIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M8 9h8M8 13h5" />
  </Icon>
);

export const PipelinesIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 5h16M6 12h12M9 19h6" />
  </Icon>
);

export const IntegrationsIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 4H6a2 2 0 0 0-2 2v4M14 4h4a2 2 0 0 1 2 2v4M10 20H6a2 2 0 0 1-2-2v-4M14 20h4a2 2 0 0 0 2-2v-4" />
    <circle cx="12" cy="12" r="2.5" />
  </Icon>
);

export const SettingsIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1v.3a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-2.8-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 14H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.1-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 20.5 10h.3a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.2 1Z" />
  </Icon>
);

/**
 * WhatsApp bubble. `filled` marks a call that had a follow-up sent — the mockup
 * fills the same outline rather than swapping in a different glyph.
 */
export const WhatsAppIcon = ({ filled = false, ...p }: IconProps & { filled?: boolean }) => (
  <Icon fill={filled ? 'currentColor' : 'none'} strokeLinecap="butt" {...p}>
    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.7A8.4 8.4 0 1 1 21 11.5Z" />
  </Icon>
);

/* -------------------------------------------------------------- chrome --- */

export const ChevronDownIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 9l6 6 6-6" />
  </Icon>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 6l6 6-6 6" />
  </Icon>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 6l-6 6 6 6" />
  </Icon>
);

export const PageNextIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M10 6l6 6-6 6" />
  </Icon>
);

export const ChevronUpDownIcon = (p: IconProps) => (
  <Icon strokeLinejoin="miter" {...p}>
    <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
  </Icon>
);

export const CloseIcon = (p: IconProps) => (
  <Icon strokeLinejoin="miter" {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
);

export const PlusIcon = (p: IconProps) => (
  <Icon strokeWidth={1.8} strokeLinejoin="miter" {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const SearchIcon = (p: IconProps) => (
  <Icon strokeLinejoin="miter" {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </Icon>
);

export const DownloadIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3v11" />
    <path d="M8 10.5l4 4 4-4" />
    <path d="M4 18.5v1.5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5" />
  </Icon>
);

export const RefreshIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1" />
    <path d="M20.5 4v5h-5" />
  </Icon>
);

export const HelpIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9.5 9.5a2.6 2.6 0 1 1 3.4 2.5c-.6.2-.9.7-.9 1.3v.4" />
    <path d="M12 17.2h.01" />
  </Icon>
);

export const BellIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 8a6 6 0 0 0-12 0c0 6-2 7-2 7h16s-2-1-2-7Z" />
    <path d="M10.5 20a1.8 1.8 0 0 0 3 0" />
  </Icon>
);

export const LockIcon = (p: IconProps) => (
  <Icon strokeWidth={1.8} strokeLinecap="butt" strokeLinejoin="miter" {...p}>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Icon>
);

/* --------------------------------------------------------------- calls --- */

export const ClockIcon = (p: IconProps) => (
  <Icon strokeLinejoin="miter" {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 1.8" />
  </Icon>
);

export const CheckCircleIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.2l2.4 2.4 4.6-4.9" />
  </Icon>
);

export const ActivityIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />
  </Icon>
);

export const CheckIcon = (p: IconProps) => (
  <Icon strokeWidth={2.2} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </Icon>
);

export const XIcon = (p: IconProps) => (
  <Icon strokeWidth={2} strokeLinejoin="miter" {...p}>
    <path d="M7 7l10 10M17 7L7 17" />
  </Icon>
);

/** Arrow leaving the corner — an outbound call. */
export const OutboundIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 17L17 7" />
    <path d="M9 7h8v8" />
  </Icon>
);

/** Arrow into the corner — an inbound call. */
export const InboundIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M17 7L7 17" />
    <path d="M15 17H7V9" />
  </Icon>
);

/* --------------------------------------------------------------- media --- */

export const PlayIcon = ({ size = 13, ...rest }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M8 5.5l11 6.5-11 6.5z" />
  </svg>
);

export const PauseIcon = ({ size = 13, ...rest }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M8 5.5h3.2v13H8zM12.8 5.5H16v13h-3.2z" />
  </svg>
);

export const VolumeIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 10v4h3l4 3.5v-11L7 10H4Z" />
    <path d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />
  </Icon>
);

export const MoreVerticalIcon = (p: IconProps) => (
  <Icon strokeWidth={1.6} strokeLinejoin="miter" {...p}>
    <path d="M12 6h.01M12 12h.01M12 18h.01" />
  </Icon>
);
