import type { CSSProperties, ReactNode } from 'react';
import './Avatar.css';

export interface AvatarProps {
  /** Box edge in px. */
  size?: number;
  /** `rounded` = 8px control radius (people/brand), `circle` = pill (agents). */
  shape?: 'rounded' | 'circle';
  /** `muted` = light-gray chip, `inverse` = near-black fill. */
  tone?: 'muted' | 'inverse';
  /** Initials, or an icon element. */
  children: ReactNode;
  fontSize?: number;
  fontWeight?: number;
  className?: string;
}

export function Avatar({
  size = 28,
  shape = 'rounded',
  tone = 'muted',
  children,
  fontSize = 11,
  fontWeight = 700,
  className,
}: AvatarProps) {
  return (
    <span
      className={['am-avatar', `am-avatar--${shape}`, `am-avatar--${tone}`, className].filter(Boolean).join(' ')}
      style={
        {
          '--am-avatar-size': `${size}px`,
          '--am-avatar-font-size': `${fontSize}px`,
          '--am-avatar-font-weight': fontWeight,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

/** "Riya Kapoor" → "RK". Falls back to the first two characters. */
export function initialsFrom(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
