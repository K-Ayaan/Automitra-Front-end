export interface ConnectorLogo {
  /** Wordmark letters drawn in the tile, e.g. "f" or "Hs". */
  initials?: string;
  /** Brand fill behind the initials. Omitted connectors render grey. */
  background?: string;
  color?: string;
  /** Font size in px; the prototypes tune it per wordmark. */
  fontSize?: number;
}

export interface Connector {
  id: string;
  name: string;
  connected: boolean;
  logo: ConnectorLogo;
  /** Sentence describing the access being granted, shown in the connect dialog. */
  scopeDescription: string;
  /** Populated once connected. */
  account?: string;
  assignedAgent?: { name: string; initials: string };
  leadForms?: LeadForm[];
  activity?: SyncActivity[];
}

export interface LeadForm {
  id: string;
  name: string;
  submissions: number;
  enabled: boolean;
}

/** `latest` is the freshest entry, `stale` the tail of the timeline. */
export type ActivityTone = 'latest' | 'recent' | 'stale';

export interface SyncActivity {
  id: string;
  description: string;
  /** Relative or absolute, as the source reports it. */
  timestamp: string;
  tone: ActivityTone;
}
