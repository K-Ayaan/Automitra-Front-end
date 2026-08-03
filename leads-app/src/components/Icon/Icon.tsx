import type { CSSProperties } from 'react';
import { strokeIconPaths, type StrokeIconName } from './paths';

export type { StrokeIconName };

export interface IconProps {
  name: StrokeIconName;
  /** Rendered box in px. Defaults to 16. */
  size?: number;
  /** Defaults to the design system's 1.5px line weight. */
  strokeWidth?: number;
  /** Any CSS color or token, e.g. `var(--text-secondary)`. Defaults to `currentColor`. */
  color?: string;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ name, size = 16, strokeWidth = 1.5, color, className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color ?? 'currentColor'}
      strokeWidth={strokeWidth}
      className={className}
      style={{ flexShrink: 0, ...style }}
      aria-hidden="true"
      focusable="false"
    >
      {strokeIconPaths[name]}
    </svg>
  );
}

/** The one solid glyph in the system: the trend arrow inside a stat delta badge. */
export function TrendUpIcon({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 4l8 10h-6v6h-4v-6H4z" />
    </svg>
  );
}
