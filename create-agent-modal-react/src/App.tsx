import { useState } from 'react';
import { AgentsPage, SAMPLE_AGENTS, type Agent, type CreateAgentMethod } from '@/features/agents';
import {
  AgentConfigPage,
  TemplatePickerPage,
  useAgentDraft,
  type AgentTemplate,
  type ConfigTab,
} from '@/features/create-agent';

/**
 * Where the flow currently is. A real app would map these onto the routes the
 * design shows (`/agents`, `/agents/new/templates`, `/agents/new/<tab>`); this
 * keeps the bundle router-free.
 */
type Route =
  | { name: 'agents' }
  | { name: 'templates' }
  | { name: 'config'; tab: ConfigTab };

export function App() {
  const [route, setRoute] = useState<Route>({ name: 'agents' });
  const [agents, setAgents] = useState<Agent[]>(SAMPLE_AGENTS);
  const controller = useAgentDraft();

  const startFlow = (method: CreateAgentMethod) => {
    if (method === 'template') {
      setRoute({ name: 'templates' });
      return;
    }
    controller.reset();
    // AI-assisted has no dedicated screen in the handoff bundle. It lands on the
    // Agent tab, whose Context field is the "describe what you need" prompt.
    setRoute({ name: 'config', tab: 'agent' });
  };

  const applyTemplate = (template: AgentTemplate) => {
    controller.reset({ ...template.preset, templateId: template.id });
    setRoute({ name: 'config', tab: 'agent' });
  };

  const createAgent = () => {
    const { draft } = controller;
    setAgents((current) => [
      {
        id: `agent-${Date.now()}`,
        name: draft.name.trim() || 'Untitled agent',
        type: `Outbound · ${draft.templateId ? 'From template' : 'Custom'}`,
        status: 'DRAFT',
        calls: '0',
        rate: '—',
      },
      ...current,
    ]);
    setRoute({ name: 'agents' });
  };

  if (route.name === 'templates') {
    return (
      <TemplatePickerPage
        onBack={() => setRoute({ name: 'agents' })}
        onSelect={applyTemplate}
        onBlank={() => {
          controller.reset();
          setRoute({ name: 'config', tab: 'agent' });
        }}
      />
    );
  }

  if (route.name === 'config') {
    return (
      <AgentConfigPage
        controller={controller}
        initialTab={route.tab}
        onBack={() => setRoute({ name: 'agents' })}
        onSaveDraft={createAgent}
        onCreate={createAgent}
      />
    );
  }

  return <AgentsPage agents={agents} onCreateAgent={startFlow} />;
}
