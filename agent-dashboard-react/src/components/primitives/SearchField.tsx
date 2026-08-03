import type { InputHTMLAttributes } from 'react';
import { SearchIcon } from '../icons';
import './SearchField.css';

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Field width in px. */
  width?: number;
}

export function SearchField({ width = 320, placeholder = 'Search', className, ...rest }: SearchFieldProps) {
  return (
    <div className={['am-search', className].filter(Boolean).join(' ')} style={{ width }}>
      <SearchIcon className="am-search__icon" />
      <input type="search" className="am-search__input" placeholder={placeholder} {...rest} />
    </div>
  );
}
