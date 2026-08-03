import { useState, type FormEvent } from 'react';
import {
  ChannelIcon,
  Drawer,
  DrawerRow,
  DrawerSection,
  Icon,
  IconButton,
  SegmentedControl,
  TextField,
  Timeline,
} from '../../components';
import { activityFor, SOURCE_LABEL } from './data';
import { LEAD_STAGES, type Lead, type LeadStage } from './types';

const STAGE_OPTIONS = LEAD_STAGES.map((stage) => ({ value: stage, label: stage }));

export interface LeadDrawerProps {
  lead: Lead | null;
  onClose: () => void;
  onStageChange: (id: number, stage: LeadStage) => void;
  onAddNote?: (id: number, note: string) => void;
}

export function LeadDrawer({ lead, onClose, onStageChange, onAddNote }: LeadDrawerProps) {
  const [note, setNote] = useState('');

  if (!lead) return null;

  const submitNote = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    onAddNote?.(lead.id, trimmed);
    setNote('');
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={lead.name}
      subtitle={lead.company}
      footer={
        <form onSubmit={submitNote} style={{ display: 'flex', gap: 8, flex: 1 }}>
          <TextField
            size="sm"
            placeholder="Add a note..."
            value={note}
            onChange={(event) => setNote(event.target.value)}
            wrapperStyle={{ flex: 1 }}
            aria-label="Add a note"
          />
          <IconButton label="Send note" variant="cta" size={36} type="submit">
            <Icon name="send" size={14} strokeWidth={1.8} color="var(--fill-cta-text)" />
          </IconButton>
        </form>
      }
    >
      <DrawerSection>
        <SegmentedControl
          variant="block"
          label="Stage"
          options={STAGE_OPTIONS}
          value={lead.stage}
          onChange={(stage) => onStageChange(lead.id, stage)}
        />
      </DrawerSection>

      <DrawerSection gap={14}>
        <DrawerRow label="Phone">
          <span className="num">{lead.phone}</span>
          <IconButton label={`Call ${lead.name}`}>
            <Icon name="phone" size={12} />
          </IconButton>
          <IconButton label={`Message ${lead.name} on WhatsApp`}>
            <ChannelIcon channel="whatsapp" size={12} plain />
          </IconButton>
        </DrawerRow>
        <DrawerRow label="Email" numeric>
          {lead.email}
        </DrawerRow>
        <DrawerRow label="Source">{SOURCE_LABEL[lead.source]}</DrawerRow>
        <DrawerRow label="Assigned to">{lead.assigned ?? 'Unassigned'}</DrawerRow>
      </DrawerSection>

      <DrawerSection scroll divider={false}>
        <Timeline title="Activity Timeline" items={activityFor(lead)} />
      </DrawerSection>
    </Drawer>
  );
}
