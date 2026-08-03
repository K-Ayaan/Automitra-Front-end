import type { ReactNode } from 'react';
import './PageHeader.css';

export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Right-aligned action slot, usually a single primary Button. */
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="am-page-header">
      <div className="am-page-header__text">
        <h1 className="am-page-header__title">{title}</h1>
        {description && <p className="am-page-header__description">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
