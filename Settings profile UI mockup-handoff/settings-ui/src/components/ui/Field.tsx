import { createContext, useContext, useId, type ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Field.module.css';

const FieldContext = createContext<string | undefined>(undefined);

/**
 * Lets `TextInput` / `Select` pick up the id their `<Field>` label points at,
 * so call sites don't have to thread ids by hand.
 */
export function useFieldControlId(explicitId?: string): string | undefined {
  const contextId = useContext(FieldContext);
  return explicitId ?? contextId;
}

export interface FieldProps {
  label: ReactNode;
  children: ReactNode;
  /** Tag rendered beside the label, e.g. a "Verified" `<Badge>`. */
  badge?: ReactNode;
  /** Helper copy below the control. */
  hint?: ReactNode;
  className?: string;
}

/** Labelled form control: label row (with optional badge) over the control. */
export function Field({ label, children, badge, hint, className }: FieldProps) {
  const id = useId();

  return (
    <div className={cx(styles.field, className)}>
      <div className={styles.labelRow}>
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
        {badge}
      </div>
      <FieldContext.Provider value={id}>{children}</FieldContext.Provider>
      {hint != null ? <p className={styles.hint}>{hint}</p> : null}
    </div>
  );
}
