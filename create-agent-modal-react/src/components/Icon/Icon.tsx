import type { ReactNode, SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Rendered width and height in px. Design uses 15–18px. */
  size?: number;
  /** Stroke color. Defaults to `currentColor` so icons inherit text color. */
  color?: string;
}

/**
 * Every icon in the Automitra design is a 24x24 outline glyph with a 1.5px
 * stroke and no fill (`--icon-stroke`). `createIcon` bakes that in so each
 * icon is just its path data.
 */
function createIcon(displayName: string, paths: ReactNode) {
  function IconComponent({ size = 17, color = 'currentColor', ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={rest['aria-label'] ? undefined : true}
        focusable="false"
        {...rest}
      >
        {paths}
      </svg>
    );
  }
  IconComponent.displayName = displayName;
  return IconComponent;
}

/** Four rounded squares — sidebar "Dashboard" and the "Manual setup" option. */
export const GridIcon = createIcon(
  'GridIcon',
  <>
    <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
  </>,
);

/** Microphone — sidebar "AI voice agents". */
export const MicIcon = createIcon(
  'MicIcon',
  <>
    <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
    <path d="M12 17.5V21" />
  </>,
);

/** Table/list — sidebar "Call logs". */
export const CallLogIcon = createIcon(
  'CallLogIcon',
  <>
    <path d="M4 5h16v14H4z" />
    <path d="M4 9h16M9 9v10" />
  </>,
);

/** Two people — sidebar "Contacts". */
export const ContactsIcon = createIcon(
  'ContactsIcon',
  <>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3A4.5 4.5 0 0 1 15 18.5V20" />
    <path d="M16 7.5a3 3 0 0 1 0 6" />
  </>,
);

/** Bar chart — sidebar "Analytics". */
export const AnalyticsIcon = createIcon(
  'AnalyticsIcon',
  <path d="M4 19V9M10 19V4M16 19v-7M22 19H2" />,
);

/** Gear — sidebar "Settings". */
export const SettingsIcon = createIcon(
  'SettingsIcon',
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7" />
  </>,
);

/** Plus — "Create agent" CTA. */
export const PlusIcon = createIcon('PlusIcon', <path d="M12 5v14M5 12h14" />);

/** X — modal close. */
export const CloseIcon = createIcon('CloseIcon', <path d="m6 6 12 12M18 6 6 18" />);

/** Right chevron — option-card affordance. */
export const ChevronRightIcon = createIcon('ChevronRightIcon', <path d="m9 18 6-6-6-6" />);

/** Chevrons and check used across the create-agent shell. */
export const ChevronLeftIcon = createIcon('ChevronLeftIcon', <path d="m15 18-6-6 6-6" />);
export const ChevronDownIcon = createIcon('ChevronDownIcon', <path d="m6 9 6 6 6-6" />);
export const ChevronUpIcon = createIcon('ChevronUpIcon', <path d="m18 15-6-6-6 6" />);
export const CheckIcon = createIcon('CheckIcon', <path d="M20 6 9 17l-5-5" />);

/** Stacked frames — the "Use a template" option. */
export const TemplateIcon = createIcon(
  'TemplateIcon',
  <>
    <rect x="7" y="3" width="14" height="14" rx="2" />
    <path d="M17 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2" />
  </>,
);

/** Sparkles — the "AI-assisted" option. */
export const SparklesIcon = createIcon(
  'SparklesIcon',
  <>
    <path d="m12 4 1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4Z" />
    <path d="M18.5 15.5 19.2 17.3 21 18l-1.8.7-.7 1.8-.7-1.8L16 18l1.8-.7.7-1.8Z" />
  </>,
);
