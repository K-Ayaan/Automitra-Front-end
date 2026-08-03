import type { ReactNode } from 'react';
import './PageHeader.css';

export interface PageHeaderProps {
  title: ReactNode;
  /** Right-aligned action cluster: icon buttons then the primary CTA. */
  actions?: ReactNode;
}

/** Page title row. 26px/800 heading with actions pushed to the right. */
export function PageHeader({ title, actions }: PageHeaderProps) {
  return (
    <div className="am-page-header">
      <h1 className="am-page-header__title">{title}</h1>
      {actions && <div className="am-page-header__actions">{actions}</div>}
    </div>
  );
}
