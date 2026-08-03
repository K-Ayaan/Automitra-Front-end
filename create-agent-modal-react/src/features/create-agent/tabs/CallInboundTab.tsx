import { useState } from 'react';
import { PhoneIncoming, UserRoundCheck } from 'lucide-react';
import { Card } from '@/components/Card';
import { TextInput } from '@/components/Field';
import { Rule, Section, SectionTeaser } from '@/components/Section';
import { ToggleField } from '@/components/Toggle';
import type { AgentDraft, DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import panel from './panel.module.css';
import styles from './CallInboundTab.module.css';

/** The boolean toggles in the telephony grid. */
type TelephonyFeature = Extract<
  keyof AgentDraft,
  'noiseCancellation' | 'voicemailDetection' | 'keypadInput' | 'autoReschedule' | 'ambientNoise'
>;

const FEATURES: Array<{ key: TelephonyFeature; title: string; description: string }> = [
  {
    key: 'noiseCancellation',
    title: 'Noise cancellation',
    description: "Reduce background noise on the caller's end.",
  },
  {
    key: 'voicemailDetection',
    title: 'Voicemail detection',
    description: 'Automatically detect when the call reaches voicemail.',
  },
  {
    key: 'keypadInput',
    title: 'Keypad input (DTMF)',
    description: 'Allow callers to respond using their phone keypad.',
  },
  {
    key: 'autoReschedule',
    title: 'Auto reschedule',
    description: "Offer to reschedule if the caller can't talk right now.",
  },
  {
    key: 'ambientNoise',
    title: 'Ambient noise',
    description: 'Play subtle background ambience for a more natural feel.',
  },
];

export function CallInboundTab({ draft, update }: DraftController) {
  // Collapsed in `Call and Inbound Tab`, expanded in the scrolled variant.
  const [inboundOpen, setInboundOpen] = useState(false);

  return (
    <Card padding={20}>
      <PanelHeading
        title="Call & inbound"
        description="Manage call behavior, timeouts, and inbound settings. Optional — defaults handle most scenarios well."
      />

      <div style={{ marginTop: 14 }}>
        <Section
          title="Telephony features"
          description="Call-handling behaviors during conversations."
          inlineHeader
          compact
          bodyGap={12}
        >
          <div className={panel.grid3}>
            {FEATURES.map((feature) => (
              <ToggleField
                key={feature.key}
                layout="cell"
                title={feature.title}
                description={feature.description}
                checked={draft[feature.key]}
                onChange={(checked) =>
                  update({ [feature.key]: checked } as Pick<AgentDraft, TelephonyFeature>)
                }
              />
            ))}
          </div>

          <div style={{ marginTop: 11 }}>
            <TextInput
              label="Final call message"
              size="sm"
              value={draft.finalCallMessage}
              onChange={(event) => update({ finalCallMessage: event.target.value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 10 }}>
        <Section
          title="Duration & timeouts"
          description="How long calls last and when they end."
          inlineHeader
          compact
          bodyGap={12}
        >
          <div className={styles.durationGrid}>
            <TextInput
              label="Max call duration"
              labelVariant="muted"
              size="sm"
              mono
              suffix="min"
              inputMode="numeric"
              value={draft.maxCallDurationMin}
              onChange={(event) =>
                update({ maxCallDurationMin: Number(event.target.value) || 0 })
              }
            />
            <TextInput
              label="Hangup after silence"
              labelVariant="muted"
              size="sm"
              mono
              suffix="sec"
              inputMode="numeric"
              value={draft.hangupAfterSilenceSec}
              onChange={(event) =>
                update({ hangupAfterSilenceSec: Number(event.target.value) || 0 })
              }
            />
            <ToggleField
              layout="pill"
              className={styles.alignEnd}
              title="Hangup after LLM call"
              checked={draft.hangupAfterLlmCall}
              onChange={(checked) => update({ hangupAfterLlmCall: checked })}
            />
            <ToggleField
              layout="pill"
              className={styles.alignEnd}
              title="Enable voicemail"
              checked={draft.enableVoicemail}
              onChange={(checked) => update({ enableVoicemail: checked })}
            />
          </div>

          <div style={{ marginTop: 11 }}>
            <TextInput
              label="Call cancellation prompt"
              labelVariant="muted"
              size="sm"
              placeholder={`e.g. "It sounds like this isn't a good time — I'll try again later."`}
              value={draft.cancellationPrompt}
              onChange={(event) => update({ cancellationPrompt: event.target.value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 10 }}>
        <SectionTeaser
          inline
          icon={<UserRoundCheck size={17} strokeWidth={1.5} />}
          title="User online detection"
          count="3 settings"
          description="Detect if the caller is still present during silences."
        />
      </div>

      <div style={{ marginTop: 10 }}>
        {inboundOpen ? (
          <Section
            title="Inbound settings"
            description="Configure how incoming calls to this agent are handled."
            inlineHeader
            compact
            bodyGap={12}
            open
            onOpenChange={() => setInboundOpen(false)}
          >
            <div className={styles.settingsList}>
              <ToggleField
                className={styles.settingRow}
                size="sm"
                title="Accept inbound calls"
                description="Allow this agent to receive incoming calls."
                checked={draft.acceptInboundCalls}
                onChange={(checked) => update({ acceptInboundCalls: checked })}
              />
              <ToggleField
                className={styles.settingRow}
                size="sm"
                title="Block unknown numbers"
                description="Automatically decline calls from numbers not in your contacts."
                checked={draft.blockUnknownNumbers}
                onChange={(checked) => update({ blockUnknownNumbers: checked })}
              />
              <ToggleField
                className={styles.settingRowLast}
                size="sm"
                title="Enable call forwarding"
                description="Forward calls to a human team member when needed."
                checked={draft.enableCallForwarding}
                onChange={(checked) => update({ enableCallForwarding: checked })}
              />

              {/* Only meaningful while forwarding is on. */}
              {draft.enableCallForwarding ? (
                <div className={styles.forwardBlock}>
                  <label className={styles.forwardLabel} htmlFor="forward-to">
                    Forward to number
                  </label>
                  <input
                    id="forward-to"
                    className={styles.forwardInput}
                    placeholder="+91 98765 43210"
                    value={draft.forwardToNumber}
                    onChange={(event) => update({ forwardToNumber: event.target.value })}
                  />
                </div>
              ) : null}

              <Rule />
              <ToggleField
                className={styles.settingRowLast}
                size="sm"
                title="Send call summary via WhatsApp"
                description="Automatically send a summary of the call to the caller's WhatsApp after it ends."
                checked={draft.sendWhatsappSummary}
                onChange={(checked) => update({ sendWhatsappSummary: checked })}
              />
            </div>

            <div className={styles.closingNote}>
              That's it — you've covered everything in Developer settings for calls.
            </div>
          </Section>
        ) : (
          <SectionTeaser
            inline
            icon={<PhoneIncoming size={17} strokeWidth={1.5} />}
            title="Inbound settings"
            count="4 settings"
            description="Configure how incoming calls are handled."
            onClick={() => setInboundOpen(true)}
          />
        )}
      </div>
    </Card>
  );
}
