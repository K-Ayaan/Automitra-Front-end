import type { Connector } from './types';

/** Copy from `Settings Connectors.dc.html`. Replace with your API response. */
export const connectorFixtures: Connector[] = [
  {
    id: 'facebook-lead-ads',
    name: 'Facebook Lead Ads',
    connected: true,
    logo: { initials: 'f', background: '#1877F2', color: '#FFFFFF', fontSize: 30 },
    scopeDescription:
      'Automitra will be able to read new leads and form submissions from your Facebook ad account.',
    account: 'Automitra India — 4471 2298',
    assignedAgent: { name: 'Arjun Shetty', initials: 'AS' },
    leadForms: [
      { id: 'demo-request', name: 'Demo Request — Bengaluru', submissions: 342, enabled: true },
      { id: 'pricing-enquiry', name: 'Pricing Enquiry', submissions: 128, enabled: true },
      { id: 'webinar-signup', name: 'Webinar Signup — July', submissions: 57, enabled: false },
    ],
    activity: [
      { id: 'a1', description: '12 new leads captured', timestamp: '12 minutes ago', tone: 'latest' },
      { id: 'a2', description: 'Synced with Facebook', timestamp: '12 minutes ago', tone: 'recent' },
      {
        id: 'a3',
        description: 'Lead form "Webinar Signup — July" enabled',
        timestamp: 'Yesterday, 4:20 pm',
        tone: 'stale',
      },
    ],
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    connected: false,
    logo: { initials: 'Hs', fontSize: 24 },
    scopeDescription:
      'Automitra will be able to read new leads and contact form submissions from your HubSpot account.',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    connected: false,
    logo: { initials: 'Ad', fontSize: 26 },
    scopeDescription:
      'Automitra will be able to read lead form submissions from your Google Ads campaigns.',
  },
  {
    id: 'linkedin-ads',
    name: 'LinkedIn Ads',
    connected: false,
    logo: { initials: 'in', fontSize: 26 },
    scopeDescription:
      'Automitra will be able to read lead gen form submissions from your LinkedIn ad account.',
  },
  {
    id: 'custom-webhook',
    name: 'Custom Webhook',
    connected: true,
    logo: {},
    scopeDescription: 'Automitra will accept lead payloads posted to your webhook endpoint.',
  },
];

/** Footer line under the connector grid. */
export const connectorSyncSummary = 'last sync 12 minutes ago';
