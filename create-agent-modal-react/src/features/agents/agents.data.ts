import type { Agent } from './types';

/** Sample rows carried over from the design file's `renderVals()`. */
export const SAMPLE_AGENTS: Agent[] = [
  {
    id: 'loan-follow-up',
    name: 'Loan follow-up',
    type: 'Outbound · Financial',
    status: 'ACTIVE',
    calls: '1,284',
    rate: '62%',
  },
  {
    id: 'appointment-reminders',
    name: 'Appointment reminders',
    type: 'Outbound · Healthcare',
    status: 'ACTIVE',
    calls: '942',
    rate: '71%',
  },
  {
    id: 'front-desk-reception',
    name: 'Front desk reception',
    type: 'Inbound · Healthcare',
    status: 'ACTIVE',
    calls: '618',
    rate: '88%',
  },
  {
    id: 'delivery-status-line',
    name: 'Delivery status line',
    type: 'Inbound · Logistics',
    status: 'PAUSED',
    calls: '430',
    rate: '54%',
  },
  {
    id: 'lead-qualification',
    name: 'Lead qualification',
    type: 'Outbound · SaaS',
    status: 'ACTIVE',
    calls: '2,106',
    rate: '48%',
  },
  {
    id: 'order-support',
    name: 'Order support',
    type: 'Inbound · eCommerce',
    status: 'DRAFT',
    calls: '0',
    rate: '—',
  },
];
