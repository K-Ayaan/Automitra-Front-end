export interface AgentProvider {
  name: string;
  status: string;
  /** Already masked by the API — the raw key never reaches the client. */
  maskedApiKey: string;
  connectedSince: string;
}

export type ProviderSyncStatus = 'synced' | 'syncing' | 'failed';

export interface ProviderNumber {
  id: string;
  number: string;
  status: ProviderSyncStatus;
  lastSynced: string;
}

export interface WebhookEvent {
  id: string;
  label: string;
  enabled: boolean;
}

export interface IntegrationSettings {
  agentProvider: AgentProvider;
  numbers: ProviderNumber[];
  webhookUrl: string;
  events: WebhookEvent[];
  recentDeliveryCount: number;
}
