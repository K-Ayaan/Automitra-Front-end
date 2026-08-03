import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './SectionLabel.module.css';

export interface SectionLabelProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/** Small uppercase group heading, e.g. "Documents" / "Authorized Signatory". */
export function SectionLabel({ children, className, id }: SectionLabelProps) {
  return (
    <h3 id={id} className={cx(styles.label, className)}>
      {children}
    </h3>
  );
}
