import { FieldGrid, ReadOnlyField } from '@/components/ui';
import type { ComplianceSubmission } from './types';

export interface ComplianceSummaryGridProps {
  submission: ComplianceSubmission;
  /** Top margin in px — spacing differs between the rejected and approved cards. */
  marginTop?: number;
}

/** Locked view of a submitted compliance record. */
export function ComplianceSummaryGrid({ submission, marginTop = 24 }: ComplianceSummaryGridProps) {
  const { signatory } = submission;

  return (
    <FieldGrid density="readonly" style={{ marginTop }}>
      <ReadOnlyField label="Business Type" value={submission.businessType} />
      <ReadOnlyField label="PAN Number" value={submission.panNumber} mono />
      <ReadOnlyField label="Registered Address" value={submission.registeredAddress} />
      <ReadOnlyField
        label="Signatory Name"
        value={`${signatory.name} · ${signatory.designation}`}
      />
    </FieldGrid>
  );
}
