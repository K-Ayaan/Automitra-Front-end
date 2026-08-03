import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './Toggle.module.css';

export interface ToggleProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** `sm` = 36x20 (feature grid), `md` = 38x22 (standalone rows). */
  size?: 'sm' | 'md';
  disabled?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
}

/** Near-black when on, light gray when off — no accent color, per the brief. */
export function Toggle({
  checked,
  onChange,
  size = 'md',
  disabled = false,
  className,
  ...aria
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      data-checked={checked}
      className={cx(styles.toggle, styles[size], className)}
      onClick={() => onChange?.(!checked)}
      {...aria}
    >
      <span className={styles.knob} />
    </button>
  );
}

export interface ToggleFieldProps extends Omit<ToggleProps, 'aria-label' | 'aria-labelledby'> {
  title: ReactNode;
  description?: ReactNode;
  /**
   * `cell` — bordered grid cell (telephony features)
   * `row` — full-width row with a larger label
   * `pill` — filled bordered pill, title only
   */
  layout?: 'cell' | 'row' | 'pill';
}

/** A labelled toggle in one of the three layouts the design uses. */
export function ToggleField({
  title,
  description,
  layout = 'row',
  size,
  className,
  ...toggleProps
}: ToggleFieldProps) {
  const labelId = useId();

  if (layout === 'pill') {
    return (
      <div className={cx(styles.pill, className)}>
        <span id={labelId} className={styles.pillTitle}>
          {title}
        </span>
        <Toggle size={size ?? 'md'} aria-labelledby={labelId} {...toggleProps} />
      </div>
    );
  }

  const isCell = layout === 'cell';
  return (
    <div className={cx(isCell ? styles.cell : styles.row, className)}>
      <div className={styles.grow}>
        <div id={labelId} className={isCell ? styles.cellTitle : styles.rowTitle}>
          {title}
        </div>
        {description ? (
          <div className={isCell ? styles.cellDescription : styles.rowDescription}>
            {description}
          </div>
        ) : null}
      </div>
      <Toggle size={size ?? (isCell ? 'sm' : 'md')} aria-labelledby={labelId} {...toggleProps} />
    </div>
  );
}
