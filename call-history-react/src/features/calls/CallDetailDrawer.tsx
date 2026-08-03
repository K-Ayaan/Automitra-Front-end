import {
  ClockIcon,
  DownloadIcon,
  InboundIcon,
  OutboundIcon,
  WhatsAppIcon,
} from '../../components/icons';
import {
  AudioPlayer,
  Button,
  DetailField,
  DetailGrid,
  Drawer,
  DrawerDivider,
  DrawerSection,
  Transcript,
} from '../../components/ui';
import { formatCost, formatDateTime, formatDuration } from '../../utils/format';
import { CallStatusPill } from './CallStatusPill';
import type { Call } from './types';
import './CallDetailDrawer.css';

export interface CallDetailDrawerProps {
  /** The drawer renders nothing when this is null. */
  call: Call | null;
  onClose: () => void;
  onDownloadRecording?: (call: Call) => void;
}

export function CallDetailDrawer({ call, onClose, onDownloadRecording }: CallDetailDrawerProps) {
  if (!call) return null;

  const whatsAppSent = call.whatsApp.state === 'sent';

  return (
    <Drawer
      open
      onClose={onClose}
      title="Call Details"
      description="View detailed information about this call."
      width={440}
    >
      <DetailGrid>
        <DetailField label="Contact Name" value={call.contactName} />
        <DetailField label="Phone Number" value={call.phoneNumber} />
        <DetailField label="Status" value={<CallStatusPill status={call.status} />} />
        <DetailField
          label="Duration"
          value={
            call.durationSeconds === undefined ? undefined : (
              <>
                <ClockIcon size={13} className="am-call-detail__muted-icon" />
                {formatDuration(call.durationSeconds)}
              </>
            )
          }
        />
        <DetailField
          label="Direction"
          value={
            <>
              {call.direction === 'outbound' ? (
                <OutboundIcon size={14} className="am-call-detail__muted-icon" />
              ) : (
                <InboundIcon size={14} className="am-call-detail__muted-icon" />
              )}
              {call.direction === 'outbound' ? 'Outbound' : 'Inbound'}
            </>
          }
        />
        <DetailField label="Call Type" value={call.callType} />
        <DetailField label="Cost" value={call.cost === undefined ? undefined : formatCost(call.cost)} />
        <DetailField label="Started At" value={formatDateTime(call.startedAt)} />
        <DetailField
          label="Ended At"
          span
          value={call.endedAt ? formatDateTime(call.endedAt) : undefined}
        />
      </DetailGrid>

      <DrawerDivider />

      <DrawerSection title="WhatsApp Activity">
        <div className="am-call-detail__panel">
          <div className="am-call-detail__panel-head">
            <span
              className={`am-call-detail__whatsapp-icon${
                whatsAppSent ? ' am-call-detail__whatsapp-icon--sent' : ''
              }`}
            >
              <WhatsAppIcon size={16} filled={whatsAppSent} />
            </span>
            <span className="am-call-detail__panel-title">{call.whatsApp.title}</span>
            <span className="am-call-detail__chip">{call.whatsApp.chipLabel}</span>
          </div>
          <span className="am-call-detail__panel-detail">{call.whatsApp.detail}</span>
        </div>
      </DrawerSection>

      <DrawerDivider />

      <DrawerSection title="Transcript" grow>
        <Transcript turns={call.transcript ?? []} />
      </DrawerSection>

      <DrawerDivider />

      <DrawerSection title="Call Recording" last>
        <AudioPlayer src={call.recordingUrl} duration={call.durationSeconds ?? 0} />
        <Button
          variant="secondary"
          size="sm"
          className="am-call-detail__download"
          icon={<DownloadIcon size={15} />}
          disabled={!call.recordingUrl}
          onClick={() => onDownloadRecording?.(call)}
        >
          Download Recording
        </Button>
      </DrawerSection>
    </Drawer>
  );
}
