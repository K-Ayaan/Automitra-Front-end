import type { NavGroup } from '../../components';
import type { Lead, LeadActivity, LeadSource } from './types';

export const SOURCE_LABEL: Record<LeadSource, string> = {
  call: 'Phone call',
  whatsapp: 'WhatsApp',
  facebook: 'Facebook Ads',
  hubspot: 'HubSpot',
};

export const NAV_GROUPS: readonly NavGroup[] = [
  {
    key: 'platform',
    label: 'Platform',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: 'grid' },
      { key: 'calls', label: 'Calls', icon: 'phone' },
    ],
  },
  {
    key: 'crm',
    label: 'CRM',
    items: [
      { key: 'leads', label: 'Leads', icon: 'user' },
      { key: 'contacts', label: 'Contacts', icon: 'book' },
      { key: 'pipeline', label: 'Pipeline', icon: 'funnel' },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    items: [
      { key: 'connectors', label: 'Connectors', icon: 'plug' },
      { key: 'sync', label: 'Sync Settings', icon: 'refresh' },
    ],
  },
];

/** Sample rows standing in for the API until one is wired up. */
export const SAMPLE_LEADS: readonly Lead[] = [
  { id: 1, name: 'Ananya Rao', company: 'Northwind Retail', phone: '+1 (415) 555-0132', email: 'ananya.rao@northwindretail.com', source: 'call', stage: 'New', assigned: null, lastActivity: '2 hours ago' },
  { id: 2, name: 'Marcus Webb', company: 'Bright Path Logistics', phone: '+1 (312) 555-0187', email: 'marcus.webb@brightpathlog.com', source: 'whatsapp', stage: 'Contacted', assigned: 'Priya S.', lastActivity: 'Yesterday' },
  { id: 3, name: 'Elena Vasquez', company: 'Solstice Health', phone: '+1 (650) 555-0114', email: 'elena.vasquez@solsticehealth.com', source: 'facebook', stage: 'Qualified', assigned: 'Dev K.', lastActivity: '3 hours ago' },
  { id: 4, name: 'Tom Kirchner', company: 'Vantage Build Co.', phone: '+1 (206) 555-0169', email: 'tom.kirchner@vantagebuild.com', source: 'hubspot', stage: 'Contacted', assigned: 'Priya S.', lastActivity: '5 hours ago' },
  { id: 5, name: 'Sara Lindqvist', company: 'Northshore Dental', phone: '+1 (212) 555-0148', email: 'sara.l@northshoredental.com', source: 'call', stage: 'New', assigned: null, lastActivity: '1 day ago' },
  { id: 6, name: 'Devon Okafor', company: 'Ridge & Co.', phone: '+1 (503) 555-0121', email: 'devon.okafor@ridgeco.com', source: 'whatsapp', stage: 'Qualified', assigned: 'Dev K.', lastActivity: '2 days ago' },
  { id: 7, name: 'Priya Chandran', company: 'Loop Robotics', phone: '+1 (669) 555-0198', email: 'priya.chandran@looprobotics.com', source: 'call', stage: 'Lost', assigned: 'Priya S.', lastActivity: '4 days ago' },
  { id: 8, name: 'Jamal Whitfield', company: 'Cobalt Freight', phone: '+1 (773) 555-0156', email: 'jamal.w@cobaltfreight.com', source: 'facebook', stage: 'New', assigned: null, lastActivity: '6 hours ago' },
  { id: 9, name: 'Ines Moreau', company: 'Verde Farms', phone: '+1 (415) 555-0177', email: 'ines.moreau@verdefarms.com', source: 'hubspot', stage: 'Contacted', assigned: 'Dev K.', lastActivity: 'Yesterday' },
  { id: 10, name: 'Ken Osei', company: 'Harbor Analytics', phone: '+1 (617) 555-0143', email: 'ken.osei@harboranalytics.com', source: 'call', stage: 'Qualified', assigned: 'Priya S.', lastActivity: '3 days ago' },
];

export const LEAD_STATS = [
  { label: 'Total Leads', value: '1,204' },
  { label: 'New This Week', value: '86' },
  { label: 'Qualified', value: '312' },
  { label: 'Conversion Rate', value: '18.4%', delta: { value: '2.1%', direction: 'up' as const } },
];

export const LEAD_FILTERS = [
  { key: 'status', label: 'Status', value: 'All' },
  { key: 'source', label: 'Source', value: 'All' },
  { key: 'assigned', label: 'Assigned', value: 'All' },
];

/** Placeholder activity feed — replace with the lead's real events. */
export function activityFor(lead: Lead): LeadActivity[] {
  return [
    { id: `${lead.id}-call`, text: 'Inbound call answered · 4m 12s', time: lead.lastActivity },
    { id: `${lead.id}-note`, text: 'Note added: Interested in the enterprise plan', time: 'Yesterday' },
    { id: `${lead.id}-wa`, text: 'WhatsApp message sent: Follow-up on demo', time: '2 days ago' },
  ];
}
