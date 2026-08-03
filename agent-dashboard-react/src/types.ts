export type AgentStatus = 'active' | 'paused' | 'draft';

export type CallOutcome = 'completed' | 'no-answer' | 'failed';

export interface CallRecord {
  id: string;
  /** Pre-formatted for display — "Aug 1, 2026 · 4:12 PM". */
  timestamp: string;
  phone: string;
  outcome: CallOutcome;
  /** Pre-formatted — "3m 04s". */
  duration: string;
}

export interface AgentMetrics {
  totalCalls: string;
  avgDuration: string;
  completionRate: string;
  avgCostPerCall: string;
}

export interface AgentConfiguration {
  voice: string;
  language: string;
  model: string;
  provider: string;
  /** The agent's system prompt, shown in the analytics overlay. */
  prompt: string;
}

export interface CallVolumePoint {
  label: string;
  value: number;
}

export interface Agent {
  id: string;
  name: string;
  status: AgentStatus;
  configuration: AgentConfiguration;
  metrics: AgentMetrics;
  callVolume: CallVolumePoint[];
  recentCalls: CallRecord[];
}

export const agentStatusLabel: Record<AgentStatus, string> = {
  active: 'Active',
  paused: 'Paused',
  draft: 'Draft',
};

export const agentStatusTone = {
  active: 'success',
  paused: 'warning',
  draft: 'neutral',
} as const;

export const callOutcomeLabel: Record<CallOutcome, string> = {
  completed: 'Completed',
  'no-answer': 'No answer',
  failed: 'Failed',
};

export const callOutcomeTone = {
  completed: 'success',
  'no-answer': 'warning',
  failed: 'error',
} as const;
