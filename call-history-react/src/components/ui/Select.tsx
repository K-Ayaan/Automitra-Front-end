import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDownIcon } from '../icons';
import './controls.css';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SelectProps<T extends string = string>
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  value: T;
  onValueChange: (value: T) => void;
  options: readonly SelectOption<T>[];
  /** Screen-reader label; the design shows no visible label. */
  label: string;
  /** Fixed track width. The status filter in the mockup is 180px. */
  width?: number | string;
}

/**
 * Native `<select>` under a styled shell — keyboard and mobile behaviour come free,
 * and the chevron matches the rest of the system.
 */
export function Select<T extends string = string>({
  value,
  onValueChange,
  options,
  label,
  width = 180,
  className,
  ...rest
}: SelectProps<T>) {
  const id = useId();

  return (
    <div
      className={['am-field', 'am-field--select', className].filter(Boolean).join(' ')}
      style={{ width }}
    >
      <label className="am-sr-only" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="am-field__select"
        value={value}
        onChange={(event) => onValueChange(event.target.value as T)}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon size={15} className="am-field__chevron" />
    </div>
  );
}
