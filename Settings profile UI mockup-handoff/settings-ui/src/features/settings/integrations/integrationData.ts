import type { IntegrationSettings } from './types';

/** Copy from `Settings Integrations.dc.html`. Replace with your API response. */
export const integrationFixture: IntegrationSettings = {
  agentProvider: {
    name: 'Retell AI',
    status: 'Active',
    maskedApiKey: '•••• •••• 4f2a',
    connectedSince: '12 Mar 2026',
  },
  numbers: [
    {
      id: 'in-80-4718-2200',
      number: '+91 80 4718 2200',
      status: 'synced',
      lastSynced: '12 minutes ago',
    },
    { id: 'in-98-4500-1182', number: '+91 98 4500 1182', status: 'syncing', lastSynced: 'Just now' },
    {
      id: 'in-22-6109-7744',
      number: '+91 22 6109 7744',
      status: 'failed',
      lastSynced: '3 hours ago',
    },
  ],
  webhookUrl: '',
  events: [
    { id: 'call-completed', label: 'Call Completed', enabled: true },
    { id: 'new-lead', label: 'New Lead Captured', enabled: true },
    { id: 'whatsapp-received', label: 'WhatsApp Message Received', enabled: false },
    { id: 'agent-status', label: 'Agent Status Changed', enabled: false },
  ],
  recentDeliveryCount: 12,
};
