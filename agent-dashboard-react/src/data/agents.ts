import type { Agent, AgentMetrics, CallVolumePoint } from '../types';

/**
 * Fixture data standing in for the API. Only "Sarah — Fankari House" has the
 * full analytics payload in the design; the rest reuse it so every card can
 * open the overlay.
 */

const callVolume: CallVolumePoint[] = [
  { label: 'Jul 20', value: 50 },
  { label: 'Jul 21', value: 61 },
  { label: 'Jul 22', value: 44 },
  { label: 'Jul 23', value: 76 },
  { label: 'Jul 24', value: 69 },
  { label: 'Jul 25', value: 101 },
  { label: 'Jul 26', value: 93 },
  { label: 'Jul 27', value: 118 },
  { label: 'Jul 28', value: 105 },
  { label: 'Jul 29', value: 130 },
  { label: 'Jul 30', value: 112 },
  { label: 'Jul 31', value: 137 },
  { label: 'Aug 1', value: 126 },
  { label: 'Aug 2', value: 147 },
];

const metrics: AgentMetrics = {
  totalCalls: '1,284',
  avgDuration: '2m 41s',
  completionRate: '78%',
  avgCostPerCall: '$0.36',
};

const recentCalls: Agent['recentCalls'] = [
  { id: 'c1', timestamp: 'Aug 1, 2026 · 4:12 PM', phone: '+91 98204 41236', outcome: 'completed', duration: '3m 04s' },
  { id: 'c2', timestamp: 'Aug 1, 2026 · 3:47 PM', phone: '+91 99303 77812', outcome: 'no-answer', duration: '0m 22s' },
  { id: 'c3', timestamp: 'Aug 1, 2026 · 2:31 PM', phone: '+91 90045 12208', outcome: 'completed', duration: '2m 18s' },
  { id: 'c4', timestamp: 'Jul 31, 2026 · 6:05 PM', phone: '+91 98115 60934', outcome: 'failed', duration: '0m 06s' },
  { id: 'c5', timestamp: 'Jul 31, 2026 · 5:20 PM', phone: '+91 97027 84410', outcome: 'completed', duration: '4m 41s' },
];

export const agents: Agent[] = [
  {
    id: 'sneha-verma',
    name: 'Sneha Verma',
    status: 'active',
    configuration: {
      voice: 'Mahi — Trustworthy and Clear',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are Sneha, an inbound support agent. You verify the caller against their account, resolve billing questions, and escalate anything involving a refund over ₹5,000 to a human. Keep answers short and never speculate about delivery dates.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
  {
    id: 'sarah-fankari-house',
    name: 'Sarah — Fankari House',
    status: 'active',
    configuration: {
      voice: 'Aria — Warm and Composed',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are Sarah, a design outreach specialist for Fankari House. You call warm leads who requested a studio consultation, confirm their project scope and budget range, and book a 30-minute call with a senior designer. Keep answers short, never quote final pricing, and hand off to a human if the caller asks for contract terms.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
  {
    id: 'mira-am-auto',
    name: 'Mira — AM Auto Calls and msg',
    status: 'active',
    configuration: {
      voice: 'Kabir — Steady and Direct',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are Mira, an outbound follow-up agent. You confirm appointment slots, send the confirmation message, and log the outcome. Never reschedule more than once per call.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
  {
    id: 'naina-lake-haven',
    name: 'Naina — Lake Haven Retreat',
    status: 'active',
    configuration: {
      voice: 'Isla — Calm and Welcoming',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are Naina, a reservations agent for Lake Haven Retreat. You take booking enquiries, quote published rates only, and hand off group bookings over eight rooms to the sales desk.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
  {
    id: 'mash-front-desk',
    name: 'mash — Hospitality Front-Desk',
    status: 'active',
    configuration: {
      voice: 'Rohan — Bright and Polite',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are the front-desk agent. You answer questions about check-in times, amenities, and directions, and you transfer anything about an existing reservation to the reservations team.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
  {
    id: 'mia-salon',
    name: 'Mia — Salon',
    status: 'active',
    configuration: {
      voice: 'Leah — Friendly and Crisp',
      language: 'English (IN)',
      model: 'gpt-4o-realtime',
      provider: 'ElevenLabs',
      prompt:
        'You are Mia, a salon booking agent. You find the next available slot with the requested stylist, confirm the service and duration, and read back the appointment before ending the call.',
    },
    metrics,
    callVolume,
    recentCalls,
  },
];
