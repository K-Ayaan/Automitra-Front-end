import { useCallback, useState } from 'react';

/** Every panel of the create-agent flow writes into this one draft object. */
export interface AgentDraft {
  // Agent tab
  name: string;
  context: string;
  phoneNumber: string;
  knowledgeBase: string | null;
  // Voice tab
  language: string;
  voice: string;
  // Prompts & messages
  firstMessage: string;
  systemPrompt: string;
  variables: string[];
  // LLM
  llmProvider: string;
  llmModel: string;
  maxTokens: number;
  temperature: number;
  topP: number;
  presencePenalty: number;
  frequencyPenalty: number;
  faqs: Array<{ id: string; question: string; answer: string }>;
  guardrails: Array<{ id: string; text: string }>;
  // Audio
  voiceProvider: string;
  speedRate: number;
  stability: number;
  similarityBoost: number;
  styleExaggeration: number;
  // Engine
  transcriberProvider: string;
  transcriberModel: string;
  endpointingMs: number;
  wordsBeforeInterrupting: number;
  linearDelayMs: number;
  // Call & inbound
  noiseCancellation: boolean;
  voicemailDetection: boolean;
  keypadInput: boolean;
  autoReschedule: boolean;
  ambientNoise: boolean;
  finalCallMessage: string;
  maxCallDurationMin: number;
  hangupAfterSilenceSec: number;
  hangupAfterLlmCall: boolean;
  enableVoicemail: boolean;
  cancellationPrompt: string;
  // Call & inbound › Inbound settings
  acceptInboundCalls: boolean;
  blockUnknownNumbers: boolean;
  enableCallForwarding: boolean;
  forwardToNumber: string;
  sendWhatsappSummary: boolean;
  // Tools & analytics
  toolsEnabled: boolean;
  analyticsEnabled: boolean;
  webhookUrl: string;
  /** Template this draft started from, when the user picked one. */
  templateId: string | null;
}

/** Defaults exactly as the design's populated screens show them. */
export const EMPTY_DRAFT: AgentDraft = {
  name: '',
  context: '',
  phoneNumber: '',
  knowledgeBase: null,
  language: 'English (US)',
  voice: '',
  firstMessage: 'Hi {{callee_name}}, this is Sarah from Automitra. How can I help you today?',
  systemPrompt:
    'You are {{agent_name}}, a friendly assistant for a hair salon. You help callers book ' +
    'appointments and answer questions about services, pricing, and availability. Speak in ' +
    'short, natural sentences. Confirm the caller’s name and preferred time before booking. ' +
    'If a request falls outside salon services, offer to take a message for the owner.',
  variables: ['callee_name', 'mobile_number', 'agent_name', 'chosen_language'],
  llmProvider: 'OpenAI',
  llmModel: 'gpt-4o-mini',
  maxTokens: 250,
  temperature: 0.7,
  topP: 1,
  presencePenalty: 0,
  frequencyPenalty: 0,
  faqs: [
    {
      id: 'hours',
      question: 'What are your opening hours?',
      answer: 'Tuesday to Saturday, 9am to 7pm. Closed Sunday and Monday.',
    },
    {
      id: 'walk-ins',
      question: 'Do you take walk-ins?',
      answer: 'Walk-ins are welcome before noon. Afternoons are appointment only.',
    },
  ],
  guardrails: [
    { id: 'medical', text: 'Never provide medical advice' },
    { id: 'pricing', text: 'Never quote exact pricing without confirming with a human' },
  ],
  voiceProvider: 'ElevenLabs',
  speedRate: 1,
  stability: 0.5,
  similarityBoost: 0.75,
  styleExaggeration: 0.3,
  transcriberProvider: 'Deepgram',
  transcriberModel: 'Nova-2',
  endpointingMs: 300,
  wordsBeforeInterrupting: 3,
  linearDelayMs: 500,
  noiseCancellation: true,
  voicemailDetection: true,
  keypadInput: false,
  autoReschedule: false,
  ambientNoise: false,
  finalCallMessage: 'Thank you for calling, have a great day!',
  maxCallDurationMin: 10,
  hangupAfterSilenceSec: 15,
  hangupAfterLlmCall: true,
  enableVoicemail: true,
  cancellationPrompt: '',
  acceptInboundCalls: true,
  blockUnknownNumbers: false,
  enableCallForwarding: true,
  forwardToNumber: '',
  sendWhatsappSummary: true,
  toolsEnabled: true,
  analyticsEnabled: true,
  webhookUrl: '',
  templateId: null,
};

export interface DraftController {
  draft: AgentDraft;
  /** Patch one or more fields. */
  update: <K extends keyof AgentDraft>(patch: Pick<AgentDraft, K> | Partial<AgentDraft>) => void;
  /** Curried setter, convenient for a single control. */
  set: <K extends keyof AgentDraft>(key: K) => (value: AgentDraft[K]) => void;
  reset: (next?: Partial<AgentDraft>) => void;
}

export function useAgentDraft(initial?: Partial<AgentDraft>): DraftController {
  const [draft, setDraft] = useState<AgentDraft>({ ...EMPTY_DRAFT, ...initial });

  const update = useCallback((patch: Partial<AgentDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
  }, []);

  const set = useCallback(
    <K extends keyof AgentDraft>(key: K) =>
      (value: AgentDraft[K]) =>
        setDraft((current) => ({ ...current, [key]: value })),
    [],
  );

  const reset = useCallback((next?: Partial<AgentDraft>) => {
    setDraft({ ...EMPTY_DRAFT, ...next });
  }, []);

  return { draft, update, set, reset };
}
