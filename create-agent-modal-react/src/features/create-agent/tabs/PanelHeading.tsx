import type { ReactNode } from 'react';
import styles from './panel.module.css';

export interface PanelHeadingProps {
  title: ReactNode;
  description?: ReactNode;
}

/** 19px panel title + muted sub-line — every config tab opens with this. */
export function PanelHeading({ title, description }: PanelHeadingProps) {
  return (
    <>
      <div className={styles.title}>{title}</div>
      {description ? <div className={styles.description}>{description}</div> : null}
    </>
  );
}
