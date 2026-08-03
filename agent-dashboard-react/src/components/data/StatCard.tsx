import type { CSSProperties, ReactNode } from 'react';
import './StatCard.css';

export interface StatCardProps {
  /** Pre-formatted display value — "1,284", "2m 41s", "78%", "$0.36". */
  value: string;
  label: string;
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="am-stat-card">
      <span className="am-stat-card__value">{value}</span>
      <span className="am-stat-card__label">{label}</span>
    </div>
  );
}

export interface StatGridProps {
  columns?: number;
  children: ReactNode;
}

export function StatGrid({ columns = 4, children }: StatGridProps) {
  return (
    <div className="am-stat-grid" style={{ '--am-stat-columns': columns } as CSSProperties}>
      {children}
    </div>
  );
}
