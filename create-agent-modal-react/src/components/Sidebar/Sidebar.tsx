import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from 'react';
import { cx } from '@/utils/cx';
import styles from './Sidebar.module.css';

export type SidebarProps = HTMLAttributes<HTMLElement>;

/** White rail with a hairline right border — the base product shell's left column. */
export function Sidebar({ className, children, ...rest }: SidebarProps) {
  return (
    <nav className={cx(styles.sidebar, className)} {...rest}>
      {children}
    </nav>
  );
}

export interface SidebarBrandProps extends HTMLAttributes<HTMLDivElement> {
  name: ReactNode;
  /** Optional logo URL. Falls back to the near-black rounded-square mark. */
  logoSrc?: string;
}

export function SidebarBrand({ name, logoSrc, className, ...rest }: SidebarBrandProps) {
  return (
    <div className={cx(styles.brand, className)} {...rest}>
      {logoSrc ? (
        <img className={styles.mark} src={logoSrc} alt="" width={24} height={24} />
      ) : (
        <div className={styles.mark} />
      )}
      <span className={styles.brandName}>{name}</span>
    </div>
  );
}

export interface SidebarItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  label: ReactNode;
  active?: boolean;
  /** Renders an `<a href>` when set, a `<button>` otherwise. */
  href?: string;
}

export function SidebarItem({
  icon,
  label,
  active = false,
  href,
  className,
  type = 'button',
  ...rest
}: SidebarItemProps) {
  const classes = cx(styles.item, active && styles.itemActive, className);
  const shared = { className: classes, 'aria-current': active ? ('page' as const) : undefined };
  const content = (
    <>
      <span className={styles.itemIcon}>{icon}</span>
      {label}
    </>
  );

  if (href) {
    return (
      <a href={href} {...shared} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} {...shared} {...rest}>
      {content}
    </button>
  );
}
