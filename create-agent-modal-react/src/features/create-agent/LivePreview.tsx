import { Mic } from 'lucide-react';
import { Card } from '@/components/Card';
import { ProgressBar } from '@/components/ProgressBar';
import { cx } from '@/utils/cx';
import type { AgentDraft } from './draft';
import styles from './LivePreview.module.css';

export interface LivePreviewProps {
  draft: AgentDraft;
  /** Caption above the progress bar, e.g. "Step 2 of 2 · developer settings". */
  stepLabel?: string;
  /** 0–1. Omit to drop the progress block entirely. */
  progress?: number;
  /** Sentence under the bar — or on its own when there is no bar. */
  hint?: string;
  /** Which summary rows to show. */
  rows?: Array<'voice' | 'model' | 'maxCall'>;
  /** Renders the near-black "Create agent" button instead of the progress block. */
  onCreate?: () => void;
}

/** The 280px right-hand card — a running summary of the draft. */
export function LivePreview({
  draft,
  stepLabel,
  progress,
  hint,
  rows = ['voice'],
  onCreate,
}: LivePreviewProps) {
  const named = draft.name.trim().length > 0;

  return (
    <Card padding={20}>
      <div className={styles.eyebrow}>Live preview</div>

      <div className={styles.card}>
        <div className={styles.avatar}>
          <Mic size={17} strokeWidth={1.5} />
        </div>
        <div className={cx(styles.name, !named && styles.namePlaceholder)}>
          {named ? draft.name : 'Untitled agent'}
        </div>
        <div className={styles.status}>
          <span className={styles.dot} />
          <span className={styles.statusText}>Draft</span>
        </div>

        <div className={styles.rule} />

        <div className={styles.rows}>
          {rows.includes('voice') ? (
            <div className={styles.row}>
              <span className={styles.rowLabel}>Voice</span>
              <span className={cx(styles.rowValue, !draft.voice && styles.rowValueEmpty)}>
                {draft.voice || 'Not selected yet'}
              </span>
            </div>
          ) : null}
          {rows.includes('model') ? (
            <div className={styles.row}>
              <span className={styles.rowLabel}>Model</span>
              <span className={cx(styles.rowValue, styles.mono)}>{draft.llmModel}</span>
            </div>
          ) : null}
          {rows.includes('maxCall') ? (
            <div className={styles.row}>
              <span className={styles.rowLabel}>Max call</span>
              <span className={styles.rowValue}>{draft.maxCallDurationMin} min</span>
            </div>
          ) : null}
        </div>
      </div>

      {onCreate ? (
        <button type="button" className={styles.cta} onClick={onCreate}>
          Create agent
        </button>
      ) : progress === undefined ? (
        // Call & inbound drops the bar and keeps a single reassurance line.
        hint ? <div className={styles.standaloneHint}>{hint}</div> : null
      ) : (
        <div className={styles.progress}>
          <div className={styles.progressLabel}>{stepLabel}</div>
          <ProgressBar value={progress} className={styles.progressBar} aria-label={stepLabel} />
          <div className={styles.progressHint}>{hint}</div>
        </div>
      )}
    </Card>
  );
}
