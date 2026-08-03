import type { NavSection, SidebarUser } from '../components/layout/Sidebar';

export const navSections: NavSection[] = [
  {
    id: 'platform',
    title: 'Platform',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'agents', label: 'AI Agents', icon: 'bot' },
      { id: 'call-history', label: 'Call history', icon: 'phone' },
      { id: 'phone-numbers', label: 'Phone numbers', icon: 'hash' },
      { id: 'performance', label: 'Performance', icon: 'trendingUp' },
    ],
  },
  {
    id: 'crm',
    title: 'CRM',
    items: [
      { id: 'contacts', label: 'Contacts', icon: 'users' },
      { id: 'leads', label: 'Leads', icon: 'target' },
      { id: 'pipelines', label: 'Pipelines', icon: 'pipeline' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { id: 'templates', label: 'Templates', icon: 'fileText' },
      { id: 'integrations', label: 'Integrations', icon: 'plug' },
      { id: 'settings', label: 'Settings', icon: 'settings' },
    ],
  },
];

export const currentUser: SidebarUser = {
  name: 'Riya Kapoor',
  role: 'Workspace admin',
};
