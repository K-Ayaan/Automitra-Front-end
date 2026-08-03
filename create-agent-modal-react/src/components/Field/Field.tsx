import { useId } from 'react';
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react';
import { ChevronDownIcon } from '@/components/Icon';
import { cx } from '@/utils/cx';
import styles from './Field.module.css';

export interface FieldProps {
  label?: ReactNode;
  /** Muted 12.5px label, as used in the denser Call & inbound grid. */
  labelVariant?: 'default' | 'muted';
  /** Help text under the control. */
  help?: ReactNode;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

/** Label + control + help text, stacked with the design's 6px gutter. */
export function Field({
  label,
  labelVariant = 'default',
  help,
  htmlFor,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cx(styles.field, className)}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className={cx(styles.label, labelVariant === 'muted' && styles.labelMuted)}
        >
          {label}
        </label>
      ) : null}
      {children}
      {help ? <div className={styles.help}>{help}</div> : null}
    </div>
  );
}

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  labelVariant?: FieldProps['labelVariant'];
  help?: ReactNode;
  /** Icon rendered before the value. */
  startAdornment?: ReactNode;
  /** Static text after the value, e.g. "min" / "sec". */
  suffix?: ReactNode;
  size?: 'md' | 'sm';
  mono?: boolean;
}

export function TextInput({
  label,
  labelVariant,
  help,
  startAdornment,
  suffix,
  size = 'md',
  mono = false,
  className,
  id,
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  const input = (
    <input
      id={fieldId}
      className={cx(
        styles.control,
        size === 'sm' && styles.controlSm,
        mono && styles.mono,
        className,
      )}
      {...rest}
    />
  );

  // An adornment or suffix needs a wrapper row; a bare input carries the chrome.
  const control =
    startAdornment || suffix ? (
      <div className={cx(styles.control, size === 'sm' && styles.controlSm)}>
        {startAdornment ? <span className={styles.adornment}>{startAdornment}</span> : null}
        <input
          id={fieldId}
          className={cx(styles.selectValue, mono && styles.mono)}
          style={{ border: 0, outline: 'none', background: 'transparent', font: 'inherit' }}
          {...rest}
        />
        {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
      </div>
    ) : (
      input
    );

  return (
    <Field label={label} labelVariant={labelVariant} help={help} htmlFor={fieldId}>
      {control}
    </Field>
  );
}

export interface SelectFieldProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  label?: ReactNode;
  help?: ReactNode;
  /** Current value shown in the control. */
  value: ReactNode;
  /** Icon before the value. */
  icon?: ReactNode;
  mono?: boolean;
  size?: 'md' | 'sm';
}

/**
 * The design's select: a bordered row with an optional leading icon and a
 * trailing chevron. Rendered as a button — wire it to your own menu/popover.
 */
export function SelectField({
  label,
  help,
  value,
  icon,
  mono = false,
  size = 'md',
  className,
  id,
  ...rest
}: SelectFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <Field label={label} help={help} htmlFor={fieldId}>
      <button
        id={fieldId}
        type="button"
        className={cx(styles.control, styles.select, size === 'sm' && styles.controlSm, className)}
        {...rest}
      >
        {icon ? <span className={styles.adornment}>{icon}</span> : null}
        <span className={cx(styles.selectValue, mono && styles.mono)}>{value}</span>
        <span className={styles.adornment}>
          <ChevronDownIcon size={16} />
        </span>
      </button>
    </Field>
  );
}

export interface LockedValueProps {
  label?: ReactNode;
  value: ReactNode;
  icon?: ReactNode;
  /** Trailing link, e.g. "Change in Voice tab →". */
  action?: ReactNode;
}

/** Read-only value on a filled row — a setting owned by another tab. */
export function LockedValue({ label, value, icon, action }: LockedValueProps) {
  return (
    <Field label={label}>
      <div className={cx(styles.control, styles.controlLocked)}>
        {icon ? <span className={styles.adornment}>{icon}</span> : null}
        <span style={{ fontSize: '13.5px', color: 'var(--text-primary)' }}>{value}</span>
        {action ? <span className={styles.linkOut}>{action}</span> : null}
      </div>
    </Field>
  );
}

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  help?: ReactNode;
  /** Character budget — renders the "0/600" counter. */
  maxCount?: number;
  height?: number;
}

export function TextArea({
  label,
  help,
  maxCount,
  height = 140,
  className,
  id,
  value,
  style,
  ...rest
}: TextAreaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const length = typeof value === 'string' ? value.length : 0;

  return (
    <Field label={label} help={help} htmlFor={fieldId}>
      <div className={styles.textareaWrap}>
        <textarea
          id={fieldId}
          className={cx(styles.textarea, className)}
          style={{ height, ...style }}
          value={value}
          maxLength={maxCount}
          {...rest}
        />
        {maxCount ? (
          <div className={styles.counter}>
            {length}/{maxCount}
          </div>
        ) : null}
      </div>
    </Field>
  );
}
