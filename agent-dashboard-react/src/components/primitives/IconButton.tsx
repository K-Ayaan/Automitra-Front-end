import type { ButtonHTMLAttributes, CSSProperties, ReactNode, Ref } from 'react';
import './IconButton.css';

export type IconButtonVariant =
  /** Transparent until hover, then the light-gray active pill. */
  | 'subtle'
  /** Near-black fill — the card's primary call action. */
  | 'filled'
  /** No box at all: just a tappable icon (header bell). */
  | 'plain';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  /** Box edge in px. */
  size?: number;
  /** Corner radius in px — 8 for controls, 10 for the card call action. */
  radius?: number;
  /** Holds the hover treatment on (e.g. a kebab whose menu is open). */
  selected?: boolean;
  /** Accessible name — icon-only buttons have no text content. */
  label: string;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
}

export function IconButton({
  variant = 'subtle',
  size = 28,
  radius = 8,
  selected = false,
  label,
  ref,
  children,
  className,
  style,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={[
        'am-icon-button',
        `am-icon-button--${variant}`,
        selected ? 'is-selected' : null,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--am-icon-button-size': `${size}px`, '--am-icon-button-radius': `${radius}px`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </button>
  );
}
