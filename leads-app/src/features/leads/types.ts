import type { Channel } from '../../components';

/** Where a lead came from. Mirrors the channel icon set. */
export type LeadSource = Channel;

export const LEAD_STAGES = ['New', 'Contacted', 'Qualified', 'Lost'] as const;
export type LeadStage = (typeof LEAD_STAGES)[number];

export interface Lead {
  id: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  source: LeadSource;
  stage: LeadStage;
  /** `null` when nobody owns the lead yet. */
  assigned: string | null;
  lastActivity: string;
}

export interface LeadActivity {
  id: string;
  text: string;
  time: string;
}

export type LeadsView = 'table' | 'drawer' | 'empty';
