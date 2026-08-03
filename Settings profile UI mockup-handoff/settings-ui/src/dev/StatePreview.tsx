import { cx } from '@/lib/cx';
import type { ComplianceStatus } from '@/features/settings/numbers';
import styles from './StatePreview.module.css';

const OPTIONS: Array<{ value: ComplianceStatus; label: string }> = [
  { value: 'not_submitted', label: 'Not Submitted' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'approved', label: 'Approved' },
];

export interface StatePreviewProps {
  value: ComplianceStatus;
  onChange: (value: ComplianceStatus) => void;
}

/**
 * Development-only switcher for the three compliance states the handoff
 * specifies. Not part of the design — delete this folder once the real data
 * layer is wired up.
 */
export function StatePreview({ value, onChange }: StatePreviewProps) {
  if (!import.meta.env.DEV) return null;

  return (
    <div className={styles.preview}>
      <span className={styles.label}>State</span>
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={cx(styles.option, option.value === value && styles.active)}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
