import { useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@/components/Icon';
import { cx } from '@/utils/cx';
import styles from './Section.module.css';

export interface SectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Renders the collapse chevron and hides the body when collapsed. */
  collapsible?: boolean;
  defaultOpen?: boolean;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Title and description share a baseline instead of stacking. */
  inlineHeader?: boolean;
  /** 14px/16px padding instead of 18px. */
  compact?: boolean;
  /** Spacing between header and body. Design uses 12–20px. */
  bodyGap?: number;
}

/** A bordered group inside a Card — the config tabs are built out of these. */
export function Section({
  title,
  description,
  collapsible = true,
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange,
  inlineHeader = false,
  compact = false,
  bodyGap,
  className,
  children,
  ...rest
}: SectionProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? uncontrolledOpen;

  const toggle = () => {
    const next = !isOpen;
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div className={cx(styles.section, compact && styles.compact, className)} {...rest}>
      <div className={cx(styles.header, inlineHeader && styles.headerInline)}>
        <div className={styles.heading}>
          <div className={styles.title}>{title}</div>
          {description ? <div className={styles.description}>{description}</div> : null}
        </div>
        {collapsible ? (
          <button
            type="button"
            className={styles.toggleButton}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Collapse section' : 'Expand section'}
            onClick={toggle}
          >
            {isOpen ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
          </button>
        ) : null}
      </div>
      {isOpen ? (
        <div className={styles.body} style={bodyGap === undefined ? undefined : { marginTop: bodyGap }}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export interface SectionTeaserProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Count chip, e.g. "3 settings". */
  count?: ReactNode;
  /** Single-line layout (Call & inbound) instead of stacked. */
  inline?: boolean;
}

/**
 * A collapsed section presented as a tappable summary row — the design's way of
 * hiding rarely-touched settings behind one line.
 */
export function SectionTeaser({
  icon,
  title,
  description,
  count,
  inline = false,
  className,
  ...rest
}: SectionTeaserProps) {
  return (
    <button
      type="button"
      className={cx(styles.teaser, inline && styles.teaserInline, className)}
      {...rest}
    >
      {icon ? <span className={styles.teaserIcon}>{icon}</span> : null}
      {inline ? (
        <>
          <span className={styles.teaserTitle}>{title}</span>
          {count ? <span className={styles.count}>{count}</span> : null}
          <span className={cx(styles.teaserMain, styles.teaserDescription)}>{description}</span>
        </>
      ) : (
        <span className={styles.teaserMain}>
          <span className={styles.teaserTitleRow}>
            <span className={styles.teaserTitle}>{title}</span>
            {count ? <span className={styles.count}>{count}</span> : null}
          </span>
          {description ? <span className={styles.teaserDescription}>{description}</span> : null}
        </span>
      )}
      <span className={styles.teaserChevron}>
        <ChevronDownIcon size={15} />
      </span>
    </button>
  );
}

/** Uppercase micro-heading used inside sections ("FAQS", "GUARDRAILS"). */
export function Eyebrow({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx(styles.eyebrow, className)} {...rest}>
      {children}
    </div>
  );
}

/** Hairline rule. */
export function Rule({ className, style, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(styles.rule, className)} style={style} {...rest} />;
}
