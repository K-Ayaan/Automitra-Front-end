import type { Call, CallWhatsApp } from './types';

/**
 * Demo dataset. The first seven records are the exact rows drawn in the mockup;
 * the remainder are generated so the KPI row and pager have real data behind them
 * (282 calls, 203 completed, 6 active — the figures shown in the design).
 *
 * Timestamps are local ISO strings without an offset so the demo renders the same
 * clock times as the mockup in any timezone. Real API data should carry an offset.
 */

const whatsAppSent = (messages: number): CallWhatsApp => ({
  state: 'sent',
  title: 'Post-call WhatsApp follow-up sent',
  detail: `${messages} message${messages === 1 ? '' : 's'} delivered to this contact.`,
  chipLabel: 'Sent',
});

const whatsAppNotTriggered = (): CallWhatsApp => ({
  state: 'not-triggered',
  title: 'No post-call WhatsApp trigger yet',
  detail: 'No WhatsApp conversation linked to this call yet.',
  chipLabel: 'Not Triggered',
});

/** The seven rows rendered in Frame 1, in order. */
const MOCKUP_CALLS: Call[] = [
  {
    id: 'call-0001',
    startedAt: '2026-08-02T00:02:00',
    endedAt: '2026-08-02T00:03:00',
    phoneNumber: '+971 50 412 8830',
    agentName: 'Sarah - Fankari House',
    status: 'completed',
    direction: 'outbound',
    durationSeconds: 41,
    callType: 'Outbound API',
    cost: 0.06,
    whatsApp: whatsAppSent(1),
    transcript: [
      {
        speaker: 'assistant',
        text: 'Hi, this is Sarah from Fankari House. Is now a good time to talk about your villa enquiry?',
      },
      { speaker: 'user', text: 'Yes, go ahead.' },
      {
        speaker: 'assistant',
        text: 'I have you down for the four-bedroom unit in Al Barsha. Would you like to view it this week?',
      },
      { speaker: 'user', text: 'Send me the floor plan on WhatsApp first.' },
    ],
  },
  {
    id: 'call-0002',
    startedAt: '2026-08-01T23:47:00',
    endedAt: '2026-08-01T23:48:12',
    contactName: 'Rahul Menon',
    phoneNumber: '+971 55 208 1174',
    agentName: 'Sarah - Fankari House',
    status: 'completed',
    direction: 'inbound',
    durationSeconds: 72,
    callType: 'Inbound',
    cost: 0.11,
    whatsApp: whatsAppNotTriggered(),
    transcript: [
      { speaker: 'user', text: "I'm calling about the listing in Jumeirah." },
      { speaker: 'assistant', text: 'Happy to help. Which unit were you looking at?' },
    ],
  },
  {
    id: 'call-0003',
    startedAt: '2026-08-01T21:20:00',
    phoneNumber: '+91 98213 55040',
    agentName: 'Aarav - Vistara Homes',
    status: 'active',
    direction: 'outbound',
    durationSeconds: 18,
    callType: 'Outbound API',
    whatsApp: whatsAppNotTriggered(),
  },
  {
    id: 'call-0004',
    startedAt: '2026-08-01T20:58:00',
    endedAt: '2026-08-01T20:58:00',
    contactName: 'Leila Haddad',
    phoneNumber: '+971 52 663 9021',
    agentName: 'Sarah - Fankari House',
    status: 'cancelled',
    direction: 'outbound',
    callType: 'Outbound API',
    cost: 0,
    whatsApp: whatsAppNotTriggered(),
  },
  {
    id: 'call-0005',
    startedAt: '2026-08-01T18:34:00',
    endedAt: '2026-08-01T18:37:08',
    contactName: 'Noor Al Amri',
    phoneNumber: '+971 50 771 3388',
    agentName: 'Maya - Support Desk',
    status: 'completed',
    direction: 'inbound',
    durationSeconds: 188,
    callType: 'Inbound',
    cost: 0.28,
    whatsApp: whatsAppSent(2),
    transcript: [
      { speaker: 'user', text: 'My handover date moved. Can someone confirm the new slot?' },
      { speaker: 'assistant', text: 'I can see the reschedule request. Let me confirm it now.' },
    ],
  },
  {
    id: 'call-0006',
    startedAt: '2026-08-01T17:15:00',
    endedAt: '2026-08-01T17:15:27',
    phoneNumber: '+971 54 990 2217',
    agentName: 'Sarah - Fankari House',
    status: 'completed',
    direction: 'outbound',
    durationSeconds: 27,
    callType: 'Outbound API',
    cost: 0.04,
    whatsApp: whatsAppNotTriggered(),
  },
  {
    id: 'call-0007',
    startedAt: '2026-08-01T16:02:00',
    endedAt: '2026-08-01T16:02:00',
    contactName: 'Dev Sharma',
    phoneNumber: '+91 99873 41200',
    agentName: 'Aarav - Vistara Homes',
    status: 'cancelled',
    direction: 'outbound',
    callType: 'Outbound API',
    cost: 0,
    whatsApp: whatsAppNotTriggered(),
  },
];

const AGENTS = ['Sarah - Fankari House', 'Aarav - Vistara Homes', 'Maya - Support Desk'];

const CONTACTS = [
  'Priya Nair',
  'Omar Farouk',
  'Ananya Rao',
  'Yousef Karim',
  'Fatima Zahra',
  'Vikram Iyer',
  'Hana Suleiman',
  'Karthik Menon',
  'Mariam Rashid',
  'Sanjay Gupta',
];

const DIAL_PREFIXES = ['+971 50', '+971 55', '+971 52', '+971 54', '+91 98', '+91 99'];

/** Statuses for the generated tail, chosen so the totals match the design's KPIs. */
function generatedStatus(index: number): Call['status'] {
  if (index < 199) return 'completed';
  if (index < 204) return 'active';
  if (index < 245) return 'cancelled';
  if (index < 265) return 'no-answer';
  return 'failed';
}

function generateCalls(count: number): Call[] {
  const base = new Date('2026-08-01T15:00:00').getTime();

  return Array.from({ length: count }, (_, index) => {
    const status = generatedStatus(index);
    const startedAt = new Date(base - (index + 1) * 11 * 60 * 1000);
    const connected = status === 'completed' || status === 'active';
    const durationSeconds = connected ? 35 + (index % 13) : undefined;
    const hasContact = index % 3 !== 0;
    const outbound = index % 4 !== 1;

    return {
      id: `call-${(index + 8).toString().padStart(4, '0')}`,
      startedAt: toLocalIso(startedAt),
      endedAt:
        status === 'active' ? undefined : toLocalIso(new Date(startedAt.getTime() + (durationSeconds ?? 0) * 1000)),
      contactName: hasContact ? CONTACTS[index % CONTACTS.length] : undefined,
      phoneNumber: `${DIAL_PREFIXES[index % DIAL_PREFIXES.length]} ${(100 + (index % 900))
        .toString()
        .padStart(3, '0')} ${(1000 + ((index * 37) % 9000)).toString()}`,
      agentName: AGENTS[index % AGENTS.length],
      status,
      direction: outbound ? 'outbound' : 'inbound',
      durationSeconds,
      callType: outbound ? 'Outbound API' : 'Inbound',
      cost: connected ? Math.round((durationSeconds ?? 0) * 0.0015 * 100) / 100 : 0,
      whatsApp: index % 5 === 0 ? whatsAppSent(1) : whatsAppNotTriggered(),
    } satisfies Call;
  });
}

/** `YYYY-MM-DDTHH:mm:ss` in local time — matches the hand-written records above. */
function toLocalIso(date: Date): string {
  const pad = (value: number) => value.toString().padStart(2, '0');
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

export const MOCK_CALLS: Call[] = [...MOCKUP_CALLS, ...generateCalls(275)];
