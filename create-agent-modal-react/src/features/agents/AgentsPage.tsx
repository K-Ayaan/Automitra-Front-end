import { useMemo, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/Button';
import { PageHeader } from '@/components/PageHeader';
import { Sidebar, SidebarBrand, SidebarItem } from '@/components/Sidebar';
import {
  AnalyticsIcon,
  CallLogIcon,
  ContactsIcon,
  GridIcon,
  MicIcon,
  PlusIcon,
  SettingsIcon,
} from '@/components/Icon';
import { AgentGrid } from './AgentCard';
import { CreateAgentModal } from './CreateAgentModal';
import { SAMPLE_AGENTS } from './agents.data';
import type { Agent, CreateAgentMethod } from './types';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <GridIcon size={17} /> },
  { id: 'agents', label: 'AI voice agents', icon: <MicIcon size={17} /> },
  { id: 'call-logs', label: 'Call logs', icon: <CallLogIcon size={17} /> },
  { id: 'contacts', label: 'Contacts', icon: <ContactsIcon size={17} /> },
  { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon size={17} /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon size={17} /> },
];

export interface AgentsPageProps {
  agents?: Agent[];
  /** Called with the start method chosen in the Create agent modal. */
  onCreateAgent?: (method: CreateAgentMethod) => void;
  onSelectAgent?: (agent: Agent) => void;
  /**
   * Scope the modal overlay to this page instead of the viewport. Use with the
   * design's fixed-size shell; leave off in a normal full-page app.
   */
  scopedOverlay?: boolean;
}

/** "AI voice agents" — sidebar, agent grid, and the Create agent modal. */
export function AgentsPage({
  agents = SAMPLE_AGENTS,
  onCreateAgent,
  onSelectAgent,
  scopedOverlay = false,
}: AgentsPageProps) {
  const [activeNav, setActiveNav] = useState('agents');
  const [createOpen, setCreateOpen] = useState(false);
  const [shellEl, setShellEl] = useState<HTMLDivElement | null>(null);

  const subtitle = useMemo(() => {
    const active = agents.filter((agent) => agent.status === 'ACTIVE').length;
    return `${agents.length} agents · ${active} active`;
  }, [agents]);

  const handleSelect = (method: CreateAgentMethod) => {
    setCreateOpen(false);
    onCreateAgent?.(method);
  };

  return (
    <AppShell
      ref={setShellEl}
      sidebar={
        <Sidebar aria-label="Main">
          <SidebarBrand name="Automitra" />
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={item.id === activeNav}
              onClick={() => setActiveNav(item.id)}
            />
          ))}
        </Sidebar>
      }
    >
      <PageHeader
        title="AI voice agents"
        subtitle={subtitle}
        actions={
          <Button startIcon={<PlusIcon size={15} />} onClick={() => setCreateOpen(true)}>
            Create agent
          </Button>
        }
      />

      <AgentGrid agents={agents} onSelectAgent={onSelectAgent} />

      <CreateAgentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSelect={handleSelect}
        position={scopedOverlay ? 'absolute' : 'fixed'}
        container={scopedOverlay ? shellEl : undefined}
      />
    </AppShell>
  );
}
