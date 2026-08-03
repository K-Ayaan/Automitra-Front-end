import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './PageHeader.module.css';

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** Meta line under the title, e.g. "6 agents · 4 active". */
  subtitle?: ReactNode;
  /** Right-aligned controls, typically the primary CTA. */
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, actions, className, ...rest }: PageHeaderProps) {
  return (
    <div className={cx(styles.header, className)} {...rest}>
      <div>
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  );
}
