import { useMemo, type ReactNode } from 'react';
import {
  ClockIcon,
  InboundIcon,
  OutboundIcon,
  WhatsAppIcon,
} from '../../components/icons';
import { DataTable, EmptyCell, type DataTableColumn } from '../../components/ui';
import { formatDateTime, formatDuration } from '../../utils/format';
import { CallStatusPill } from './CallStatusPill';
import type { Call } from './types';
import './CallsTable.css';

export interface CallsTableProps {
  calls: readonly Call[];
  onSelectCall: (call: Call) => void;
  selectedCallId?: string | null;
  /** Pagination strip rendered under the last row. */
  footer?: ReactNode;
  emptyMessage?: string;
}

export function CallsTable({
  calls,
  onSelectCall,
  selectedCallId = null,
  footer,
  emptyMessage,
}: CallsTableProps) {
  const columns = useMemo<DataTableColumn<Call>[]>(
    () => [
      {
        key: 'startedAt',
        header: 'Date & Time',
        width: '190px',
        render: (call) => formatDateTime(call.startedAt),
      },
      {
        key: 'contact',
        header: 'Contact',
        width: '165px',
        render: (call) => call.contactName ?? <EmptyCell />,
      },
      {
        key: 'phone',
        header: 'Phone',
        width: '205px',
        render: (call) => (
          <span className="am-calls__phone">
            <span className="am-calls__direction" title={call.direction === 'outbound' ? 'Outbound' : 'Inbound'}>
              {call.direction === 'outbound' ? <OutboundIcon size={14} /> : <InboundIcon size={14} />}
            </span>
            {call.phoneNumber}
          </span>
        ),
      },
      {
        key: 'agent',
        header: 'Agent',
        width: 'minmax(180px, 1fr)',
        render: (call) => call.agentName,
      },
      {
        key: 'status',
        header: 'Status',
        width: '165px',
        render: (call) => <CallStatusPill status={call.status} />,
      },
      {
        key: 'duration',
        header: 'Duration',
        width: '120px',
        render: (call) =>
          call.durationSeconds === undefined ? (
            <EmptyCell />
          ) : (
            <span className="am-calls__duration">
              <ClockIcon size={13} />
              {formatDuration(call.durationSeconds)}
            </span>
          ),
      },
      {
        key: 'whatsapp',
        header: 'WhatsApp',
        width: '100px',
        render: (call) => {
          const sent = call.whatsApp.state === 'sent';
          const label = sent ? 'WhatsApp follow-up sent' : 'No follow-up';
          return (
            <span
              className={`am-calls__whatsapp${sent ? ' am-calls__whatsapp--sent' : ''}`}
              title={label}
            >
              <WhatsAppIcon size={17} filled={sent} />
              <span className="am-sr-only">{label}</span>
            </span>
          );
        },
      },
      {
        key: 'actions',
        header: 'Actions',
        width: '80px',
        align: 'right',
        render: () => <span className="am-calls__view">View</span>,
      },
    ],
    [],
  );

  return (
    <DataTable
      label="Call history"
      columns={columns}
      rows={calls}
      rowKey={(call) => call.id}
      selectedKey={selectedCallId}
      onRowClick={onSelectCall}
      footer={footer}
      emptyMessage={emptyMessage}
    />
  );
}
