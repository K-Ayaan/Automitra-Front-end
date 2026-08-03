import type { SelectOption } from '@/components/ui';
import type { ComplianceDocument, ComplianceStatus, ComplianceSubmission } from './types';

/**
 * Sample data mirroring the prototype copy. Replace these with your API
 * response — the components read nothing else.
 */

export const businessTypeOptions: SelectOption[] = [
  { value: 'private-limited', label: 'Private Limited' },
  { value: 'public-limited', label: 'Public Limited' },
  { value: 'llp', label: 'Limited Liability Partnership' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'proprietorship', label: 'Sole Proprietorship' },
];

export const useCaseOptions: SelectOption[] = [
  { value: 'sales-outreach', label: 'Sales outreach' },
  { value: 'customer-support', label: 'Customer support' },
  { value: 'appointment-reminders', label: 'Appointment reminders' },
  { value: 'collections', label: 'Collections and renewals' },
];

const BLANK_DOCUMENTS: ComplianceDocument[] = [
  {
    id: 'incorporation-certificate',
    name: 'Certificate of Incorporation',
    requirement: 'PDF or image, max 10MB',
    state: 'uploaded',
    file: { name: 'incorporation-certificate.pdf', size: '1.2 MB' },
  },
  {
    id: 'proof-of-address',
    name: 'Proof of Address',
    requirement: 'PDF or image, max 10MB',
    state: 'missing',
  },
  {
    id: 'signatory-id',
    name: 'Signatory ID Proof (PAN/Aadhaar)',
    requirement: 'PDF or image, max 10MB',
    state: 'missing',
  },
  {
    id: 'letter-of-authorization',
    name: 'Letter of Authorization',
    requirement: 'Signed and stamped, PDF or image, max 10MB',
    state: 'missing',
  },
];

const SUBMITTED_DOCUMENTS: ComplianceDocument[] = BLANK_DOCUMENTS.map((document) => ({
  ...document,
  state: 'verified',
  file: document.file ?? { name: `${document.id}.pdf`, size: '1.0 MB' },
}));

const BASE_RECORD = {
  businessType: 'Private Limited',
  panNumber: 'AAJCA9012K',
  registeredAddress: '14th Floor, Prestige Tower, Bengaluru 560001',
  signatory: {
    name: 'Rhea Menon',
    designation: 'Director',
    email: 'rhea.menon@automitra.ai',
    phone: '+91 80 4718 2200',
  },
};

export const complianceFixtures: Record<ComplianceStatus, ComplianceSubmission> = {
  not_submitted: {
    ...BASE_RECORD,
    status: 'not_submitted',
    businessType: '',
    panNumber: '',
    registeredAddress: '',
    signatory: { name: '', designation: '', email: '', phone: '' },
    documents: BLANK_DOCUMENTS,
  },
  rejected: {
    ...BASE_RECORD,
    status: 'rejected',
    documents: SUBMITTED_DOCUMENTS.map((document) =>
      document.id === 'proof-of-address'
        ? {
            ...document,
            state: 'needs_replacement',
            requirement: 'Dated within the last 3 months · PDF or image, max 10MB',
            file: undefined,
          }
        : document,
    ),
    rejection: {
      reason:
        'The uploaded Proof of Address does not match the registered business address on file. Please re-upload a document dated within the last 3 months.',
      decidedOn: '22 Jul 2026',
      reviewedBy: 'Compliance Team',
    },
  },
  approved: {
    ...BASE_RECORD,
    status: 'approved',
    documents: SUBMITTED_DOCUMENTS,
    approvedOn: '14 Jul 2026',
  },
};
