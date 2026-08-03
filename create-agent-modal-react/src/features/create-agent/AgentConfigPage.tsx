import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { ConfigRail, TAB_ORDER, type ConfigTab } from './ConfigRail';
import { CreateAgentLayout } from './CreateAgentLayout';
import { LivePreview } from './LivePreview';
import type { DraftController } from './draft';
import { AgentTab } from './tabs/AgentTab';
import { AudioTab } from './tabs/AudioTab';
import { CallInboundTab } from './tabs/CallInboundTab';
import { EngineTab } from './tabs/EngineTab';
import { LlmTab } from './tabs/LlmTab';
import { CustomVariablesCard, PromptsTab } from './tabs/PromptsTab';
import { ToolsAnalyticsTab } from './tabs/ToolsAnalyticsTab';
import { VoiceTab } from './tabs/VoiceTab';

export interface AgentConfigPageProps {
  controller: DraftController;
  /** Tab to open on mount. */
  initialTab?: ConfigTab;
  onBack?: () => void;
  onSaveDraft?: () => void;
  onCreate?: () => void;
}

interface ProgressCopy {
  label?: string;
  /** Omitted on tabs whose design drops the bar. */
  value?: number;
  hint?: string;
}

/** Copy for the preview card's progress block, per tab. */
const DEVELOPER_PROGRESS: ProgressCopy = {
  label: 'Step 2 of 2 · developer settings',
  value: 1,
  hint: 'Your agent is ready to create. Developer settings are optional.',
};

const PROGRESS: Record<ConfigTab, ProgressCopy> = {
  agent: { label: 'Step 1 of 2', value: 0.5, hint: 'Add a voice to finish creating your agent.' },
  voice: { label: 'Step 2 of 2', value: 1, hint: 'Your agent is ready to create.' },
  prompts: DEVELOPER_PROGRESS,
  llm: DEVELOPER_PROGRESS,
  audio: DEVELOPER_PROGRESS,
  engine: DEVELOPER_PROGRESS,
  // Call & inbound shows no bar — just the reassurance line.
  call: { hint: 'Developer settings are optional — you can create your agent at any time.' },
  tools: DEVELOPER_PROGRESS,
};

/**
 * The create-agent workspace: rail + the active settings panel + live preview.
 * All panels read and write the same draft, so edits show up everywhere.
 */
export function AgentConfigPage({
  controller,
  initialTab = 'agent',
  onBack,
  onSaveDraft,
  onCreate,
}: AgentConfigPageProps) {
  const [tab, setTab] = useState<ConfigTab>(initialTab);
  const [developerOpen, setDeveloperOpen] = useState(
    initialTab !== 'agent' && initialTab !== 'voice',
  );
  const [visited, setVisited] = useState<ConfigTab[]>([initialTab]);

  const goTo = (next: ConfigTab) => {
    setTab(next);
    setVisited((current) => (current.includes(next) ? current : [...current, next]));
  };

  const { draft } = controller;
  const progress = PROGRESS[tab];

  // Rows the preview card shows — later tabs surface the model, then max call.
  const previewRows = useMemo<Array<'voice' | 'model' | 'maxCall'>>(() => {
    if (tab === 'call') return ['voice', 'model', 'maxCall'];
    if (TAB_ORDER.indexOf(tab) >= TAB_ORDER.indexOf('llm')) return ['voice', 'model'];
    return ['voice'];
  }, [tab]);

  const panels: Record<ConfigTab, React.ReactNode> = {
    agent: <AgentTab {...controller} />,
    voice: <VoiceTab {...controller} />,
    prompts: <PromptsTab {...controller} />,
    llm: <LlmTab {...controller} />,
    audio: <AudioTab {...controller} />,
    engine: <EngineTab {...controller} />,
    call: <CallInboundTab {...controller} />,
    tools: <ToolsAnalyticsTab {...controller} />,
  };

  const aside =
    tab === 'prompts' ? (
      <CustomVariablesCard {...controller} />
    ) : (
      <LivePreview
        draft={draft}
        stepLabel={progress.label}
        progress={progress.value}
        hint={progress.hint}
        rows={previewRows}
        onCreate={tab === 'tools' ? onCreate : undefined}
      />
    );

  return (
    <CreateAgentLayout
      onBack={onBack}
      editing={draft.name.trim() || 'New agent'}
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={onSaveDraft}>
            Save as draft
          </Button>
          <Button size="sm" onClick={onCreate}>
            Create agent
          </Button>
        </>
      }
      rail={
        <ConfigRail
          active={tab}
          onChange={goTo}
          completed={visited}
          developerOpen={developerOpen}
          onDeveloperOpenChange={setDeveloperOpen}
        />
      }
      aside={aside}
    >
      {panels[tab]}
    </CreateAgentLayout>
  );
}
