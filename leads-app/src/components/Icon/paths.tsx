import type { ReactNode } from 'react';

/**
 * Outline icon geometry, all drawn on a 24x24 box so a single `stroke-width`
 * reads consistently at every size (design system rule: 1.5px line icons only).
 */
export const strokeIconPaths = {
  grid: (
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" strokeLinejoin="round" />
  ),
  phone: (
    <path
      d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.3c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  user: (
    <path
      d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-4 3.6-6 8-6s8 2 8 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  book: <path d="M5 4h11a2 2 0 012 2v14H7a2 2 0 01-2-2V4zM8 4v16" strokeLinecap="round" strokeLinejoin="round" />,
  funnel: <path d="M4 5h16l-6 8v6l-4 2v-8z" strokeLinecap="round" strokeLinejoin="round" />,
  plug: <path d="M9 3v6M15 3v6M6 9h12v3a6 6 0 01-12 0zM12 18v3" strokeLinecap="round" strokeLinejoin="round" />,
  refresh: (
    <path
      d="M4 12a8 8 0 0113.66-5.66M20 12a8 8 0 01-13.66 5.66M17 3v5h-5M7 21v-5h5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  chevronDown: <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />,
  chevronLeft: <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />,
  chevronRight: <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
    </>
  ),
  bell: (
    <path
      d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  plus: <path d="M12 5v14M5 12h14" strokeLinecap="round" />,
  pencil: <path d="M4 20l4-1 11-11-3-3L5 16z" strokeLinecap="round" strokeLinejoin="round" />,
  expand: (
    <path
      d="M9 3H5a2 2 0 00-2 2v4M15 3h4a2 2 0 012 2v4M9 21H5a2 2 0 01-2-2v-4M15 21h4a2 2 0 002-2v-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />,
  send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" strokeLinecap="round" strokeLinejoin="round" />,
  circleDashed: <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />,
} satisfies Record<string, ReactNode>;

export type StrokeIconName = keyof typeof strokeIconPaths;
