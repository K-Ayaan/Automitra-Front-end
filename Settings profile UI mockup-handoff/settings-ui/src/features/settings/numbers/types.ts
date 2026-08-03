/** Where a compliance submission sits in the review lifecycle. */
export type ComplianceStatus = 'not_submitted' | 'rejected' | 'approved';

export type DocumentState = 'missing' | 'uploaded' | 'verified' | 'needs_replacement';

export interface ComplianceDocument {
  id: string;
  /** Human-readable requirement, e.g. "Proof of Address". */
  name: string;
  /** Requirement copy shown when no file is attached. */
  requirement: string;
  state: DocumentState;
  file?: {
    name: string;
    /** Pre-formatted size, e.g. "1.2 MB". */
    size: string;
  };
}

export interface ComplianceSignatory {
  name: string;
  designation: string;
  email: string;
  phone: string;
}

export interface ComplianceRejection {
  /** Reason copy from the reviewer. */
  reason: string;
  /** Pre-formatted date, e.g. "22 Jul 2026". */
  decidedOn: string;
  reviewedBy: string;
}

export interface ComplianceSubmission {
  status: ComplianceStatus;
  businessType: string;
  panNumber: string;
  registeredAddress: string;
  signatory: ComplianceSignatory;
  documents: ComplianceDocument[];
  useCase?: string;
  /** Present when `status` is `rejected`. */
  rejection?: ComplianceRejection;
  /** Present when `status` is `approved`. */
  approvedOn?: string;
}

/** Values captured by the first-time compliance form. */
export interface ComplianceFormValues {
  businessType: string;
  panNumber: string;
  registeredAddress: string;
  signatoryName: string;
  designation: string;
  signatoryEmail: string;
  signatoryPhone: string;
  useCase: string;
}
