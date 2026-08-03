import type { SelectHTMLAttributes } from 'react';
import { cx } from '@/lib/cx';
import { useFieldControlId } from './Field';
import { ChevronDownIcon } from './Icon';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'value'> {
  options: SelectOption[];
  value?: string;
  /** Shown greyed while `value` is empty. */
  placeholder?: string;
}

export function Select({
  options,
  value = '',
  placeholder,
  className,
  id,
  ...rest
}: SelectProps) {
  const controlId = useFieldControlId(id);

  return (
    <span className={styles.wrapper}>
      <select
        id={controlId}
        className={cx(styles.select, value === '' && styles.placeholder, className)}
        value={value}
        {...rest}
      >
        {placeholder != null ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon size={16} className={styles.chevron} />
    </span>
  );
}
