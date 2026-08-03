import type { ReactNode } from 'react';
import './DetailField.css';

export interface DetailFieldProps {
  label: string;
  /** Pass `undefined`/`null` to render the em-dash placeholder. */
  value?: ReactNode;
  /** Stretch across both columns of `DetailGrid`. */
  span?: boolean;
}

export function DetailField({ label, value, span = false }: DetailFieldProps) {
  const empty = value === undefined || value === null || value === '';

  return (
    <div className={`am-detail-field${span ? ' am-detail-field--span' : ''}`}>
      <span className="am-detail-field__label">{label}</span>
      <span className={`am-detail-field__value${empty ? ' am-detail-field__value--empty' : ''}`}>
        {empty ? '—' : value}
      </span>
    </div>
  );
}

/** Two-column read-only field grid used at the top of the call detail drawer. */
export function DetailGrid({ children }: { children: ReactNode }) {
  return <div className="am-detail-grid">{children}</div>;
}
