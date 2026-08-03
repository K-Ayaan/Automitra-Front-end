import { Captions, Timer } from 'lucide-react';
import { Card } from '@/components/Card';
import { SelectField } from '@/components/Field';
import { Section, SectionTeaser } from '@/components/Section';
import { Slider } from '@/components/Slider';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import panel from './panel.module.css';

const TRANSCRIBERS = ['Deepgram', 'AssemblyAI', 'Whisper'];
const TRANSCRIBER_MODELS = ['Nova-2', 'Nova-3', 'Base'];

function cycle(list: string[], current: string) {
  return list[(list.indexOf(current) + 1) % list.length];
}

export function EngineTab({ draft, update }: DraftController) {
  return (
    <Card padding={24}>
      <PanelHeading
        title="Engine"
        description="Control how your agent listens and responds in real time. Optional — defaults are tuned for natural conversation."
      />

      <div className={panel.sectionsFirst}>
        <Section
          title="Transcription"
          description="Settings for converting caller speech to text."
          bodyGap={16}
        >
          <div className={panel.twoUp}>
            <SelectField
              label="Transcriber provider"
              value={draft.transcriberProvider}
              icon={<Captions size={16} strokeWidth={1.5} />}
              onClick={() =>
                update({ transcriberProvider: cycle(TRANSCRIBERS, draft.transcriberProvider) })
              }
            />
            <SelectField
              label="Transcriber model"
              value={draft.transcriberModel}
              mono
              onClick={() =>
                update({ transcriberModel: cycle(TRANSCRIBER_MODELS, draft.transcriberModel) })
              }
            />
          </div>
          <div style={{ marginTop: 18 }}>
            <Slider
              title="Endpointing"
              description="How long to wait in silence before considering the caller finished speaking."
              min={100}
              max={1000}
              step={50}
              valueWidth={58}
              value={draft.endpointingMs}
              format={(value) => `${value}ms`}
              onChange={(value) => update({ endpointingMs: value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <Section
          title="Interruption handling"
          description="Controls how your agent responds when a caller speaks over it."
        >
          <div className={panel.grid2}>
            <Slider
              title="Words before interrupting"
              description="Minimum number of words the caller must say before the agent stops talking."
              min={1}
              max={10}
              step={1}
              valueWidth={66}
              value={draft.wordsBeforeInterrupting}
              format={(value) => `${value} word${value === 1 ? '' : 's'}`}
              onChange={(value) => update({ wordsBeforeInterrupting: value })}
            />
            <Slider
              title="Linear delay"
              description="Additional pause before the agent resumes speaking after an interruption."
              min={0}
              max={1000}
              step={50}
              valueWidth={66}
              value={draft.linearDelayMs}
              format={(value) => `${value}ms`}
              onChange={(value) => update({ linearDelayMs: value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <SectionTeaser
          icon={<Timer size={18} strokeWidth={1.5} />}
          title="Response latency"
          count="1 setting"
          description="How quickly your agent replies after the caller finishes speaking."
        />
      </div>
    </Card>
  );
}
