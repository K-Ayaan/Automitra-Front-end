import type { TranscriptTurn } from '../../components/ui';

/** Outcome of a call. `active` is a call in progress. */
export type CallStatus = 'completed' | 'active' | 'cancelled' | 'failed' | 'no-answer';

export type CallDirection = 'inbound' | 'outbound';

export type WhatsAppState = 'sent' | 'not-triggered';

export interface CallWhatsApp {
  state: WhatsAppState;
  /** Headline in the drawer's WhatsApp Activity card. */
  title: string;
  /** Supporting line under the headline. */
  detail: string;
  /** Right-aligned chip label, e.g. "Not Triggered". */
  chipLabel: string;
}

export interface Call {
  id: string;
  /** ISO 8601. */
  startedAt: string;
  /** ISO 8601; absent while a call is still running. */
  endedAt?: string;
  /** Absent when the number is not matched to a contact. */
  contactName?: string;
  phoneNumber: string;
  agentName: string;
  status: CallStatus;
  direction: CallDirection;
  /** Seconds. Absent for calls that never connected. */
  durationSeconds?: number;
  /** Free-text classification, e.g. "Outbound API". */
  callType: string;
  /** In the account currency. */
  cost?: number;
  whatsApp: CallWhatsApp;
  transcript?: TranscriptTurn[];
  recordingUrl?: string;
}

export interface CallStats {
  totalCalls: number;
  completed: number;
  active: number;
  /** Pre-formatted `m:ss`, since it is an average rather than a raw duration. */
  avgDuration: string;
}

/** `all` matches every status. */
export type CallStatusFilter = CallStatus | 'all';
