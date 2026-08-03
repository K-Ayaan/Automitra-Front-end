import {
  AlertTriangleIcon,
  Badge,
  Button,
  Callout,
  CheckIcon,
  Divider,
  DocumentRow,
  InlineNote,
  SectionCard,
  SectionLabel,
  Stack,
  UploadButton,
} from '@/components/ui';
import { ComplianceStatusPill } from './ComplianceStatusPill';
import { ComplianceSummaryGrid } from './ComplianceSummaryGrid';
import type { ComplianceDocument, ComplianceSubmission } from './types';
import styles from './ComplianceRejected.module.css';

export interface ComplianceRejectedProps {
  submission: ComplianceSubmission;
  onUpload?: (documentId: string, file: File) => void;
  onResubmit?: () => void;
  /** Disables the CTA while a resubmission is in flight. */
  submitting?: boolean;
}

/**
 * Rejected submission: the record stays read-only, and only the documents the
 * reviewer flagged are actionable.
 */
export function ComplianceRejected({
  submission,
  onUpload,
  onResubmit,
  submitting = false,
}: ComplianceRejectedProps) {
  const blocking = submission.documents.filter(
    (document) => document.state === 'needs_replacement' || document.state === 'missing',
  );
  const settledCount = submission.documents.length - blocking.length;

  return (
    <SectionCard
      title="Compliance"
      description="Required for Indian phone numbers before you can purchase or activate them."
      action={<ComplianceStatusPill status="rejected" />}
    >
      {submission.rejection ? (
        <Callout
          className={styles.callout}
          icon={<AlertTriangleIcon size={18} />}
          title="Submission rejected"
          meta={`Rejected on ${submission.rejection.decidedOn} · Reviewed by ${submission.rejection.reviewedBy}`}
        >
          {submission.rejection.reason}
        </Callout>
      ) : null}

      <ComplianceSummaryGrid submission={submission} />

      <Divider spacing="section" />
      <SectionLabel>Documents</SectionLabel>

      <Stack className={styles.documents} gap={10}>
        {blocking.map((document) => (
          <BlockingDocumentRow
            key={document.id}
            document={document}
            onUpload={(file) => onUpload?.(document.id, file)}
          />
        ))}

        {settledCount > 0 ? (
          <InlineNote icon={<CheckIcon size={14} />}>
            {settledCount} other {settledCount === 1 ? 'document' : 'documents'} already verified —
            no changes needed.
          </InlineNote>
        ) : null}
      </Stack>

      <div className={styles.actions}>
        <Button onClick={onResubmit} disabled={submitting}>
          {submitting ? 'Submitting…' : 'Resubmit for Review'}
        </Button>
      </div>
    </SectionCard>
  );
}

function BlockingDocumentRow({
  document,
  onUpload,
}: {
  document: ComplianceDocument;
  onUpload: (file: File) => void;
}) {
  return (
    <DocumentRow
      emphasis
      title={document.name}
      badge={
        <Badge>{document.state === 'needs_replacement' ? 'Needs replacement' : 'Required'}</Badge>
      }
      description={document.requirement}
      action={
        <UploadButton tone="strong" accept="application/pdf,image/*" onSelect={onUpload} />
      }
    />
  );
}
