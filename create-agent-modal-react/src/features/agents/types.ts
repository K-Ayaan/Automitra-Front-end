export type AgentStatus = 'ACTIVE' | 'PAUSED' | 'DRAFT';

export interface Agent {
  id: string;
  /** Display name, e.g. "Loan follow-up". */
  name: string;
  /** Direction · industry, e.g. "Outbound · Financial". */
  type: string;
  status: AgentStatus;
  /** Pre-formatted call count, e.g. "1,284". */
  calls: string;
  /** Pre-formatted connect rate, e.g. "62%" (em dash when not applicable). */
  rate: string;
}

/** The three ways to start an agent, as offered by the Create agent modal. */
export type CreateAgentMethod = 'manual' | 'template' | 'ai';
