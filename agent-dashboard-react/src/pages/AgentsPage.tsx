import { useState } from 'react';
import { AppShell } from '../components/layout/AppShell';
import { PageHeader } from '../components/layout/PageHeader';
import { Sidebar } from '../components/layout/Sidebar';
import { Topbar } from '../components/layout/Topbar';
import { Button } from '../components/primitives/Button';
import { AgentCard } from '../components/agents/AgentCard';
import { AgentGrid } from '../components/agents/AgentGrid';
import { AgentAnalyticsModal } from '../components/agents/AgentAnalyticsModal';
import { PlusIcon } from '../components/icons';
import { agents } from '../data/agents';
import { currentUser, navSections } from '../data/navigation';
import type { Agent } from '../types';

export function AgentsPage() {
  const [activeNavId, setActiveNavId] = useState('agents');
  const [search, setSearch] = useState('');
  const [openMenuAgentId, setOpenMenuAgentId] = useState<string | null>(null);
  const [analyticsAgent, setAnalyticsAgent] = useState<Agent | null>(null);

  const query = search.trim().toLowerCase();
  const visibleAgents = query
    ? agents.filter(
        (agent) =>
          agent.name.toLowerCase().includes(query) || agent.configuration.voice.toLowerCase().includes(query),
      )
    : agents;

  return (
    <>
      <AppShell
        sidebar={
          <Sidebar
            brand="Automitra"
            sections={navSections}
            activeId={activeNavId}
            onNavigate={setActiveNavId}
            user={currentUser}
          />
        }
        topbar={<Topbar searchValue={search} onSearchChange={setSearch} userName={currentUser.name} />}
      >
        <PageHeader
          title="AI Voice Agents"
          description="Manage your AI voice agents."
          actions={
            <Button icon={<PlusIcon />} onClick={() => undefined}>
              Create agent
            </Button>
          }
        />

        <AgentGrid>
          {visibleAgents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              menuOpen={openMenuAgentId === agent.id}
              onMenuOpenChange={(open) => setOpenMenuAgentId(open ? agent.id : null)}
              onOpen={setAnalyticsAgent}
            />
          ))}
        </AgentGrid>
      </AppShell>

      <AgentAnalyticsModal agent={analyticsAgent} onClose={() => setAnalyticsAgent(null)} />
    </>
  );
}
