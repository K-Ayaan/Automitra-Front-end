import { useState } from 'react';
import {
  AgentIcon,
  CampaignIcon,
  ContactsIcon,
  DashboardIcon,
  IntegrationsIcon,
  LeadsIcon,
  PhoneIcon,
  PhoneNumberIcon,
  PipelinesIcon,
  SettingsIcon,
  WhatsAppIcon,
} from './components/icons';
import { AppShell, Sidebar, Topbar, type SidebarNavGroup } from './components/layout';
import { CallHistoryPage, MOCK_CALLS, useCallHistory } from './features/calls';

const CURRENT_USER = { name: 'Riya Kapoor', org: 'Fankari House' };

export default function App() {
  const calls = useCallHistory({ calls: MOCK_CALLS, pageSize: 10 });
  const [activeItemId, setActiveItemId] = useState('calls');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const navGroups: SidebarNavGroup[] = [
    {
      id: 'platform',
      label: 'Platform',
      collapsed: collapsedGroups.platform,
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon size={17} /> },
        {
          id: 'calls',
          label: 'Calls',
          icon: <PhoneIcon size={17} strokeWidth={1.6} />,
          badge: calls.stats.totalCalls,
        },
        { id: 'agents', label: 'Agents', icon: <AgentIcon size={17} /> },
        { id: 'phone-numbers', label: 'Phone numbers', icon: <PhoneNumberIcon size={17} /> },
        { id: 'campaigns', label: 'Campaigns', icon: <CampaignIcon size={17} /> },
      ],
    },
    {
      id: 'crm',
      label: 'CRM',
      collapsed: collapsedGroups.crm,
      items: [
        { id: 'leads', label: 'Leads', icon: <LeadsIcon size={17} /> },
        { id: 'contacts', label: 'Contacts', icon: <ContactsIcon size={17} /> },
        { id: 'pipelines', label: 'Pipelines', icon: <PipelinesIcon size={17} /> },
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      collapsed: collapsedGroups.tools,
      items: [
        { id: 'whatsapp', label: 'WhatsApp', icon: <WhatsAppIcon size={17} /> },
        { id: 'integrations', label: 'Integrations', icon: <IntegrationsIcon size={17} /> },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon size={17} /> },
      ],
    },
  ];

  return (
    <AppShell
      sidebar={
        <Sidebar
          brand="Automitra"
          groups={navGroups}
          activeItemId={activeItemId}
          onNavigate={setActiveItemId}
          onToggleGroup={(groupId) =>
            setCollapsedGroups((previous) => ({ ...previous, [groupId]: !previous[groupId] }))
          }
          user={CURRENT_USER}
        />
      }
      topbar={
        <Topbar
          breadcrumbs={[{ label: 'Platform' }, { label: 'Calls' }]}
          user={CURRENT_USER}
          hasNotifications
        />
      }
    >
      <CallHistoryPage
        calls={calls.calls}
        stats={calls.stats}
        search={calls.search}
        onSearchChange={calls.setSearch}
        status={calls.status}
        onStatusChange={calls.setStatus}
        page={calls.page}
        pageSize={calls.pageSize}
        pageCount={calls.pageCount}
        totalCount={calls.totalCount}
        onPageChange={calls.setPage}
        selectedCall={calls.selectedCall}
        onSelectCall={calls.selectCall}
        onCloseDetail={calls.clearSelection}
      />
    </AppShell>
  );
}
