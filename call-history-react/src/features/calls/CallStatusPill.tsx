import { CheckIcon, XIcon } from '../../components/icons';
import { StatusPill, type StatusTone } from '../../components/ui';
import type { CallStatus } from './types';

interface StatusPresentation {
  label: string;
  tone: StatusTone;
  /** Live calls use a pulsing dot instead of a glyph. */
  dot?: boolean;
  pulse?: boolean;
  icon?: 'check' | 'x';
}

/** Single source of truth for how each call status is drawn. */
const STATUS_PRESENTATION: Record<CallStatus, StatusPresentation> = {
  completed: { label: 'completed', tone: 'solid', icon: 'check' },
  active: { label: 'active', tone: 'muted', dot: true, pulse: true },
  cancelled: { label: 'cancelled', tone: 'outline', icon: 'x' },
  failed: { label: 'failed', tone: 'outline', icon: 'x' },
  'no-answer': { label: 'no answer', tone: 'outline', icon: 'x' },
};

export function CallStatusPill({ status }: { status: CallStatus }) {
  const { label, tone, dot, pulse, icon } = STATUS_PRESENTATION[status];

  return (
    <StatusPill
      tone={tone}
      dot={dot}
      pulse={pulse}
      icon={icon === 'check' ? <CheckIcon size={12} /> : icon === 'x' ? <XIcon size={12} /> : undefined}
    >
      {label}
    </StatusPill>
  );
}
