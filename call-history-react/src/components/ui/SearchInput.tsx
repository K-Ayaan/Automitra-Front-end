import { useId, type InputHTMLAttributes } from 'react';
import { SearchIcon } from '../icons';
import './controls.css';

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  value: string;
  onValueChange: (value: string) => void;
  /** Screen-reader label; the design shows no visible label. */
  label?: string;
}

export function SearchInput({
  value,
  onValueChange,
  label = 'Search',
  placeholder = 'Search by name or phone number...',
  className,
  ...rest
}: SearchInputProps) {
  const id = useId();

  return (
    <div className={['am-field', 'am-field--grow', className].filter(Boolean).join(' ')}>
      <SearchIcon size={16} className="am-field__icon" />
      <label className="am-sr-only" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="am-field__input"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onValueChange(event.target.value)}
        {...rest}
      />
    </div>
  );
}
