import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './IconButton.css';

export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `sm` 30px (drawer close, pager), `md` 34px (topbar), `lg` 38px (page actions). */
  size?: IconButtonSize;
  /** Draw the hairline border. Off for borderless buttons like the drawer close. */
  bordered?: boolean;
  /** Required — the button has no text, so it needs an accessible name. */
  label: string;
  /** Shows the unread dot in the top-right corner (notifications bell). */
  showIndicator?: boolean;
  children: ReactNode;
}

export function IconButton({
  size = 'md',
  bordered = true,
  label,
  showIndicator = false,
  children,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={[
        'am-icon-button',
        `am-icon-button--${size}`,
        bordered ? 'am-icon-button--bordered' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
      {showIndicator && <span className="am-icon-button__indicator" />}
    </button>
  );
}
