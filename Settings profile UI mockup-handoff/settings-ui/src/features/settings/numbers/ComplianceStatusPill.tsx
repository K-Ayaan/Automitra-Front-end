import { CheckIcon, CircleIcon, StatusPill, XCircleIcon } from '@/components/ui';
import type { ComplianceStatus } from './types';

const STATUS_LABELS: Record<ComplianceStatus, string> = {
  not_submitted: 'Not Submitted',
  rejected: 'Rejected',
  approved: 'Approved',
};

function StatusIcon({ status }: { status: ComplianceStatus }) {
  switch (status) {
    case 'approved':
      return <CheckIcon size={14} />;
    case 'rejected':
      return <XCircleIcon size={14} />;
    case 'not_submitted':
      return <CircleIcon size={14} />;
  }
}

export interface ComplianceStatusPillProps {
  status: ComplianceStatus;
}

/**
 * Compliance state chip. Deliberately neutral in every state — the design keeps
 * status colour out of page chrome.
 */
export function ComplianceStatusPill({ status }: ComplianceStatusPillProps) {
  return <StatusPill icon={<StatusIcon status={status} />}>{STATUS_LABELS[status]}</StatusPill>;
}
