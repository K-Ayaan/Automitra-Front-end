import { Gauge, Globe, Waves } from 'lucide-react';
import { Card } from '@/components/Card';
import { LockedValue, SelectField } from '@/components/Field';
import { Section, SectionTeaser } from '@/components/Section';
import { Slider } from '@/components/Slider';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import panel from './panel.module.css';

const VOICE_PROVIDERS = ['ElevenLabs', 'PlayHT', 'Cartesia'];

export function AudioTab({ draft, update }: DraftController) {
  return (
    <Card padding={24}>
      <PanelHeading
        title="Audio"
        description="Fine-tune your agent's voice output. Optional — your selected voice already sounds natural by default."
      />

      <div className={`${panel.box} ${panel.sectionsFirst}`}>
        <div className={panel.twoUp}>
          <SelectField
            label="Voice provider"
            value={draft.voiceProvider}
            icon={<Waves size={16} strokeWidth={1.5} />}
            onClick={() =>
              update({
                voiceProvider:
                  VOICE_PROVIDERS[
                    (VOICE_PROVIDERS.indexOf(draft.voiceProvider) + 1) % VOICE_PROVIDERS.length
                  ],
              })
            }
          />
          {/* Voice and language belong to the Voice tab — shown read-only here. */}
          <LockedValue
            label="Voice"
            value={draft.voice || 'Not selected yet'}
            action="Change in Voice tab →"
          />
        </div>
        <div style={{ marginTop: 14 }}>
          <LockedValue
            label="Language"
            value={draft.language}
            icon={<Globe size={16} strokeWidth={1.5} />}
            action="Change in Voice tab →"
          />
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <Section
          title="Voice tuning"
          description="Adjust how your agent's voice sounds and performs. Defaults work well for most agents."
        >
          <div className={panel.grid2}>
            <Slider
              title="Speed rate"
              description="How fast your agent speaks."
              min={0.5}
              max={1.5}
              step={0.05}
              valueWidth={48}
              value={draft.speedRate}
              format={(value) => `${value.toFixed(1)}x`}
              onChange={(value) => update({ speedRate: value })}
            />
            <Slider
              title="Stability"
              description="Higher values produce more consistent, less expressive speech."
              min={0}
              max={1}
              step={0.05}
              valueWidth={48}
              value={draft.stability}
              format={(value) => value.toFixed(2).replace(/0$/, '')}
              onChange={(value) => update({ stability: value })}
            />
            <Slider
              title="Similarity boost"
              description="How closely the output matches the original voice sample."
              min={0}
              max={1}
              step={0.05}
              valueWidth={48}
              value={draft.similarityBoost}
              format={(value) => value.toFixed(2).replace(/0$/, '')}
              onChange={(value) => update({ similarityBoost: value })}
            />
            <Slider
              title="Style exaggeration"
              description="Amplifies the voice's natural style and emotion."
              min={0}
              max={1}
              step={0.05}
              valueWidth={48}
              value={draft.styleExaggeration}
              format={(value) => value.toFixed(2).replace(/0$/, '')}
              onChange={(value) => update({ styleExaggeration: value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <SectionTeaser
          icon={<Gauge size={18} strokeWidth={1.5} />}
          title="Buffering"
          count="1 setting"
          description="Controls audio streaming latency vs. smoothness."
        />
      </div>
    </Card>
  );
}
