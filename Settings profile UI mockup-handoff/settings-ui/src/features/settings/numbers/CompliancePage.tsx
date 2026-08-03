import { SettingsPanel } from '@/components/layout';
import type { SelectOption } from '@/components/ui';
import { ComplianceApproved } from './ComplianceApproved';
import { ComplianceForm } from './ComplianceForm';
import { ComplianceRejected } from './ComplianceRejected';
import { useComplianceForm } from './useComplianceForm';
import type { ComplianceFormValues, ComplianceSubmission } from './types';

export interface CompliancePageProps {
  submission: ComplianceSubmission;
  businessTypeOptions: SelectOption[];
  useCaseOptions: SelectOption[];
  onUpload?: (documentId: string, file: File) => void;
  onSubmit?: (values: ComplianceFormValues) => void;
  onResubmit?: () => void;
  onViewDocuments?: () => void;
  onViewSubmission?: () => void;
  authorizationTemplateHref?: string;
  submitting?: boolean;
}

/**
 * Settings → Numbers → Compliance. One panel, three states driven by
 * `submission.status`.
 */
export function CompliancePage({
  submission,
  businessTypeOptions,
  useCaseOptions,
  onUpload,
  onSubmit,
  onResubmit,
  onViewDocuments,
  onViewSubmission,
  authorizationTemplateHref,
  submitting = false,
}: CompliancePageProps) {
  const form = useComplianceForm();

  return (
    <SettingsPanel
      title="Numbers"
      description="Manage compliance and the phone numbers connected to your account."
    >
      {submission.status === 'approved' ? (
        <ComplianceApproved
          submission={submission}
          onViewDocuments={onViewDocuments}
          onViewSubmission={onViewSubmission}
        />
      ) : submission.status === 'rejected' ? (
        <ComplianceRejected
          submission={submission}
          onUpload={onUpload}
          onResubmit={onResubmit}
          submitting={submitting}
        />
      ) : (
        <ComplianceForm
          values={form.values}
          onChange={form.change}
          documents={submission.documents}
          onUpload={onUpload}
          onSubmit={onSubmit}
          businessTypeOptions={businessTypeOptions}
          useCaseOptions={useCaseOptions}
          authorizationTemplateHref={authorizationTemplateHref}
          submitting={submitting}
        />
      )}
    </SettingsPanel>
  );
}
