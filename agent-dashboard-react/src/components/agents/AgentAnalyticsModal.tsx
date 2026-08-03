import type { ReactNode } from 'react';
import { Avatar } from '../primitives/Avatar';
import { Button } from '../primitives/Button';
import { Divider } from '../primitives/Divider';
import { IconButton } from '../primitives/IconButton';
import { Modal } from '../primitives/Modal';
import { StatusDot, StatusPill } from '../primitives/StatusIndicator';
import { DataTable, type DataTableColumn } from '../data/DataTable';
import { LineChart } from '../data/LineChart';
import { StatCard, StatGrid } from '../data/StatCard';
import { BotIcon, CloseIcon } from '../icons';
import { AgentConfigPanel } from './AgentConfigPanel';
import {
  agentStatusLabel,
  agentStatusTone,
  callOutcomeLabel,
  callOutcomeTone,
  type Agent,
  type CallRecord,
} from '../../types';
import './AgentAnalyticsModal.css';

export interface AgentAnalyticsModalProps {
  /** `null` closes the overlay. */
  agent: Agent | null;
  onClose: () => void;
  onEditConfiguration?: (agent: Agent) => void;
  onViewAllCalls?: (agent: Agent) => void;
  /** Range label shown beside the chart. */
  callVolumeRange?: string;
}

const TITLE_ID = 'am-agent-analytics-title';

export function AgentAnalyticsModal({
  agent,
  onClose,
  onEditConfiguration,
  onViewAllCalls,
  callVolumeRange = 'Last 14 days',
}: AgentAnalyticsModalProps) {
  if (!agent) return null;

  const columns: DataTableColumn<CallRecord>[] = [
    { id: 'timestamp', header: 'Date & time', width: '1.4fr', cell: (call) => call.timestamp },
    { id: 'phone', header: 'Phone', width: '1.2fr', muted: true, cell: (call) => call.phone },
    {
      id: 'outcome',
      header: 'Status',
      width: '1fr',
      cell: (call) => <StatusPill tone={callOutcomeTone[call.outcome]}>{callOutcomeLabel[call.outcome]}</StatusPill>,
    },
    { id: 'duration', header: 'Duration', width: '0.8fr', cell: (call) => call.duration },
  ];

  return (
    <Modal open onClose={onClose} labelledBy={TITLE_ID}>
      <header className="am-analytics__header">
        <Avatar size={44} shape="circle">
          <BotIcon size={21} />
        </Avatar>
        <div className="am-analytics__identity">
          <h2 id={TITLE_ID} className="am-analytics__title">
            {agent.name}
          </h2>
          <StatusDot tone={agentStatusTone[agent.status]} label={agentStatusLabel[agent.status]} />
        </div>
        <IconButton size={30} label="Close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </header>

      <AgentConfigPanel
        configuration={agent.configuration}
        action={
          <Button variant="secondary" size="sm" onClick={() => onEditConfiguration?.(agent)}>
            Edit configuration
          </Button>
        }
      />

      <Divider spacing={24} />

      <Section title="Performance">
        <StatGrid>
          <StatCard value={agent.metrics.totalCalls} label="Total calls" />
          <StatCard value={agent.metrics.avgDuration} label="Avg duration" />
          <StatCard value={agent.metrics.completionRate} label="Completion rate" />
          <StatCard value={agent.metrics.avgCostPerCall} label="Avg cost per call" />
        </StatGrid>
      </Section>

      <Divider spacing={24} />

      <Section title="Calls over time" meta={callVolumeRange}>
        <LineChart data={agent.callVolume} ariaLabel={`Daily call volume for ${agent.name}, ${callVolumeRange}`} />
      </Section>

      <Divider spacing={24} />

      <Section title="Recent calls" gap={12}>
        <DataTable
          columns={columns}
          rows={agent.recentCalls}
          rowKey={(call) => call.id}
          label={`Recent calls for ${agent.name}`}
        />
        <div className="am-analytics__table-footer">
          <button type="button" className="am-analytics__link" onClick={() => onViewAllCalls?.(agent)}>
            View all in call history →
          </button>
        </div>
      </Section>
    </Modal>
  );
}

interface SectionProps {
  title: string;
  /** Right-aligned caption on the heading row. */
  meta?: string;
  /** Gap between the heading and the body in px. */
  gap?: number;
  children: ReactNode;
}

function Section({ title, meta, gap = 14, children }: SectionProps) {
  return (
    <section className="am-analytics__section" style={{ gap }}>
      <div className="am-analytics__section-head">
        <h3 className="am-analytics__section-title">{title}</h3>
        {meta && <span className="am-analytics__section-meta">{meta}</span>}
      </div>
      {children}
    </section>
  );
}
