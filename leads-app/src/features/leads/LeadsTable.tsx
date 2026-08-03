import { useMemo, type MouseEvent } from 'react';
import {
  Avatar,
  Badge,
  Card,
  ChannelIcon,
  Checkbox,
  DataTable,
  Icon,
  IconButton,
  type BadgeVariant,
  type Column,
} from '../../components';
import { cx } from '../../lib/cx';
import { SOURCE_LABEL } from './data';
import type { Lead, LeadStage } from './types';
import styles from './LeadsTable.module.css';

const STAGE_VARIANT: Record<LeadStage, BadgeVariant> = {
  New: 'neutral',
  Contacted: 'neutral',
  Qualified: 'solid',
  Lost: 'muted',
};

export function StageBadge({ stage }: { stage: LeadStage }) {
  return <Badge variant={STAGE_VARIANT[stage]}>{stage}</Badge>;
}

export interface LeadsTableProps {
  leads: readonly Lead[];
  onOpenLead: (lead: Lead) => void;
  onEditLead?: (lead: Lead) => void;
  selectedIds: ReadonlySet<number>;
  onToggleSelected: (id: number) => void;
}

export function LeadsTable({
  leads,
  onOpenLead,
  onEditLead,
  selectedIds,
  onToggleSelected,
}: LeadsTableProps) {
  const columns = useMemo<Column<Lead>[]>(() => {
    /** Row-level controls must not also trigger the row's open action. */
    const swallow = (event: MouseEvent) => event.stopPropagation();

    return [
      {
        id: 'select',
        width: '36px',
        render: (lead) => (
          <span onClick={swallow}>
            <Checkbox
              label={`Select ${lead.name}`}
              checked={selectedIds.has(lead.id)}
              onChange={() => onToggleSelected(lead.id)}
            />
          </span>
        ),
      },
      {
        id: 'name',
        header: 'Name',
        width: '1.6fr',
        layout: 'stack',
        cellStyle: { gap: 2 },
        render: (lead) => (
          <>
            <div className={cx(styles.name, styles.truncate)}>{lead.name}</div>
            <div className={cx(styles.company, styles.truncate)}>{lead.company}</div>
          </>
        ),
      },
      {
        id: 'contact',
        header: 'Contact',
        width: '1.7fr',
        layout: 'stack',
        cellStyle: { gap: 3 },
        render: (lead) => (
          <>
            <div className={styles.contactLine}>
              <Icon name="phone" size={11} />
              <span className={cx('num', styles.truncate)}>{lead.phone}</span>
            </div>
            <div className={styles.contactLine}>
              <Icon name="mail" size={11} />
              <span className={cx('num', styles.truncate)}>{lead.email}</span>
            </div>
          </>
        ),
      },
      {
        id: 'source',
        header: 'Source',
        width: '1.2fr',
        cellClassName: styles.sourceCell,
        render: (lead) => (
          <>
            <ChannelIcon channel={lead.source} size={14} />
            <span className={styles.truncate}>{SOURCE_LABEL[lead.source]}</span>
          </>
        ),
      },
      {
        id: 'stage',
        header: 'Stage',
        width: '1fr',
        render: (lead) => <StageBadge stage={lead.stage} />,
      },
      {
        id: 'assigned',
        header: 'Assigned To',
        width: '1.5fr',
        cellClassName: styles.assignedCell,
        render: (lead) =>
          lead.assigned ? (
            <>
              <Avatar name={lead.assigned} size={22} />
              <span className={cx(styles.assignedName, styles.truncate)}>{lead.assigned}</span>
            </>
          ) : (
            <>
              <Icon name="circleDashed" size={20} strokeWidth={1.4} color="var(--text-secondary)" />
              <span className={cx(styles.unassigned, styles.truncate)}>Unassigned</span>
            </>
          ),
      },
      {
        id: 'lastActivity',
        header: 'Last Activity',
        width: '0.9fr',
        cellClassName: styles.activityCell,
        render: (lead) => lead.lastActivity,
      },
      {
        id: 'actions',
        header: 'Actions',
        width: '0.8fr',
        align: 'right',
        cellClassName: styles.actionsCell,
        render: (lead) => (
          <>
            <IconButton
              label={`Edit ${lead.name}`}
              onClick={(event) => {
                event.stopPropagation();
                onEditLead?.(lead);
              }}
            >
              <Icon name="pencil" size={12} />
            </IconButton>
            <IconButton
              label={`Open ${lead.name}`}
              onClick={(event) => {
                event.stopPropagation();
                onOpenLead(lead);
              }}
            >
              <Icon name="expand" size={12} />
            </IconButton>
          </>
        ),
      },
    ];
  }, [onEditLead, onOpenLead, onToggleSelected, selectedIds]);

  return (
    <Card flush>
      <DataTable
        columns={columns}
        rows={leads}
        rowKey={(lead) => lead.id}
        onRowClick={onOpenLead}
        rowLabel={(lead) => `${lead.name}, ${lead.company}`}
        emptyMessage="No leads match your search"
      />
    </Card>
  );
}
