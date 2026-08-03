import type { ChangeEvent, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { ArrowUpIcon } from './Icon';
import styles from './UploadButton.module.css';

export interface UploadButtonProps {
  /** Receives the picked file. The input resets itself so re-picking works. */
  onSelect?: (file: File) => void;
  /** `accept` attribute, e.g. `application/pdf,image/*`. */
  accept?: string;
  /**
   * `strong` draws the near-black dashed border used for required re-uploads;
   * `plain` drops the dashes for pickers that replace an existing asset.
   */
  tone?: 'default' | 'strong' | 'plain';
  children?: ReactNode;
  className?: string;
}

/** Dashed file picker styled as a button; the native input stays accessible. */
export function UploadButton({
  onSelect,
  accept,
  tone = 'default',
  children = 'Upload',
  className,
}: UploadButtonProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onSelect?.(file);
    event.target.value = '';
  };

  return (
    <label
      className={cx(
        styles.upload,
        tone === 'strong' && styles.strong,
        tone === 'plain' && styles.plain,
        className,
      )}
    >
      {tone === 'plain' ? null : <ArrowUpIcon size={14} />}
      {children}
      <input className={styles.input} type="file" accept={accept} onChange={handleChange} />
    </label>
  );
}
