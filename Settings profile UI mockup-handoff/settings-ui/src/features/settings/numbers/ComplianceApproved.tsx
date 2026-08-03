import { Button, SectionCard, TextLink } from '@/components/ui';
import { ComplianceStatusPill } from './ComplianceStatusPill';
import { ComplianceSummaryGrid } from './ComplianceSummaryGrid';
import type { ComplianceSubmission } from './types';
import styles from './ComplianceApproved.module.css';

export interface ComplianceApprovedProps {
  submission: ComplianceSubmission;
  onViewDocuments?: () => void;
  onViewSubmission?: () => void;
}

/** Approved submission: a locked summary plus read-only entry points. */
export function ComplianceApproved({
  submission,
  onViewDocuments,
  onViewSubmission,
}: ComplianceApprovedProps) {
  const documentCount = submission.documents.length;

  return (
    <SectionCard
      title="Compliance"
      description="Required for Indian phone numbers before you can purchase or activate them."
      action={
        <>
          <ComplianceStatusPill status="approved" />
          {submission.approvedOn ? (
            <span className={styles.approvedOn}>Approved on {submission.approvedOn}</span>
          ) : null}
        </>
      }
    >
      <ComplianceSummaryGrid submission={submission} marginTop={20} />

      <div className={styles.documentsSummary}>
        <span className={styles.documentsCount}>
          {documentCount} {documentCount === 1 ? 'document' : 'documents'} submitted
        </span>
        <TextLink strong onClick={onViewDocuments}>
          View All →
        </TextLink>
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" size="sm" onClick={onViewSubmission}>
          View Full Submission
        </Button>
      </div>
    </SectionCard>
  );
}
