import type { ReactNode } from 'react';
import './StatCard.css';

export interface StatCardProps {
  label: string;
  /** Pre-formatted: the design shows counts and durations verbatim ("203", "0:41"). */
  value: ReactNode;
  icon?: ReactNode;
}

/** One tile in the KPI row. Values are rendered as given — format upstream. */
export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <div className="am-stat-card">
      <div className="am-stat-card__head">
        <span className="am-stat-card__label">{label}</span>
        {icon && <span className="am-stat-card__icon">{icon}</span>}
      </div>
      <span className="am-stat-card__value">{value}</span>
    </div>
  );
}

export interface StatCardGridProps {
  children: ReactNode;
}

/** Four-up grid; collapses to two columns on narrow viewports. */
export function StatCardGrid({ children }: StatCardGridProps) {
  return <div className="am-stat-card-grid">{children}</div>;
}
