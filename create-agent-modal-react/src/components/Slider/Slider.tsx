import { useId } from 'react';
import type { ReactNode } from 'react';
import { cx } from '@/utils/cx';
import styles from './Slider.module.css';

export interface SliderProps {
  /** Setting name above the track. */
  title?: ReactNode;
  description?: ReactNode;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Formatted readout to the right. Defaults to the raw value. */
  format?: (value: number) => string;
  /** Readout column width in px — the design varies it by label length. */
  valueWidth?: number;
  /** Draw a center notch and no fill, for scales centered on zero. */
  bipolar?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Slider({
  title,
  description,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  format,
  valueWidth = 44,
  bipolar = false,
  disabled = false,
  className,
}: SliderProps) {
  const labelId = useId();
  const ratio = max === min ? 0 : (value - min) / (max - min);
  const percent = `${Math.min(Math.max(ratio, 0), 1) * 100}%`;

  return (
    <div className={cx(styles.setting, className)}>
      {title ? (
        <div id={labelId} className={styles.title}>
          {title}
        </div>
      ) : null}
      {description ? <div className={styles.description}>{description}</div> : null}
      <div className={styles.row}>
        <div className={styles.track}>
          <div className={styles.rail} />
          {bipolar ? <div className={styles.notch} /> : <div className={styles.fill} style={{ width: percent }} />}
          <input
            type="range"
            className={styles.input}
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            aria-labelledby={title ? labelId : undefined}
            onChange={(event) => onChange?.(Number(event.target.value))}
          />
          <div className={styles.thumb} style={{ left: percent }} />
        </div>
        <span className={styles.value} style={{ width: valueWidth }}>
          {format ? format(value) : value}
        </span>
      </div>
    </div>
  );
}
