/** What the provider reports about a number we already own. */
export type NumberSyncStatus = 'synced' | 'syncing' | 'failed';

export type NumberCapability = 'voice' | 'voice-whatsapp';

export interface PhoneNumber {
  id: string;
  /** ISO country code shown as a prefix chip, e.g. "IN". */
  countryCode: string;
  /** Formatted for display; the API's E.164 value belongs elsewhere. */
  number: string;
  capability: NumberCapability;
  syncStatus: NumberSyncStatus;
  /** Omitted while the number sits in the pool unassigned. */
  assignedTo?: string;
}

export interface AvailableNumber {
  id: string;
  number: string;
  capability: NumberCapability;
  /** Formatted with its currency, e.g. "₹500/month". */
  price: string;
}

/** The approved-compliance strip above the numbers list. */
export interface ComplianceSummaryLine {
  documentCount: number;
  approvedOn: string;
}
