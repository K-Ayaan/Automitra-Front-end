import { Shield, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { SelectField } from '@/components/Field';
import { Eyebrow, Rule, Section } from '@/components/Section';
import { Slider } from '@/components/Slider';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import panel from './panel.module.css';
import styles from './LlmTab.module.css';

const PROVIDERS = ['OpenAI', 'Anthropic', 'Google'];
const MODELS = ['gpt-4o-mini', 'gpt-4o', 'claude-sonnet-4-5', 'gemini-2.0-flash'];

function cycle(list: string[], current: string) {
  return list[(list.indexOf(current) + 1) % list.length];
}

export function LlmTab({ draft, update }: DraftController) {
  return (
    <Card padding={24}>
      <PanelHeading
        title="LLM"
        description="Choose the model powering your agent's responses. Optional — we've set sensible defaults."
      />

      <div className={`${panel.box} ${panel.sectionsFirst}`}>
        <div className={panel.twoUp}>
          <SelectField
            label="LLM provider"
            value={draft.llmProvider}
            icon={<Sparkles size={16} strokeWidth={1.5} />}
            onClick={() => update({ llmProvider: cycle(PROVIDERS, draft.llmProvider) })}
          />
          <SelectField
            label="Model"
            value={draft.llmModel}
            mono
            onClick={() => update({ llmModel: cycle(MODELS, draft.llmModel) })}
          />
        </div>
        <div className={panel.note}>
          {draft.llmModel} balances speed and quality for most voice agents.
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <Section
          title="Model parameters"
          description="These control how your agent generates responses. Defaults work well for most use cases."
          bodyGap={20}
        >
          <div className={styles.params}>
            <Slider
              title="Max tokens"
              description="Length of each response. Higher values allow longer replies but increase latency."
              min={50}
              max={1000}
              step={10}
              value={draft.maxTokens}
              onChange={(value) => update({ maxTokens: value })}
            />
            <Slider
              title="Temperature"
              description="Higher values increase creativity but risk deviating from the prompt."
              min={0}
              max={2}
              step={0.1}
              value={draft.temperature}
              format={(value) => value.toFixed(1)}
              onChange={(value) => update({ temperature: value })}
            />
            <Slider
              title="Top P"
              description="Nucleus sampling threshold — controls response diversity."
              min={0}
              max={1}
              step={0.05}
              value={draft.topP}
              format={(value) => value.toFixed(1)}
              onChange={(value) => update({ topP: value })}
            />
            <Slider
              title="Presence penalty"
              description="Penalizes introducing new topics. Range −2 to 2."
              min={-2}
              max={2}
              step={0.1}
              bipolar={draft.presencePenalty === 0}
              value={draft.presencePenalty}
              format={(value) => (Number.isInteger(value) ? String(value) : value.toFixed(1))}
              onChange={(value) => update({ presencePenalty: value })}
            />
            <Slider
              title="Frequency penalty"
              description="Penalizes repeated phrases. Range −2 to 2."
              min={-2}
              max={2}
              step={0.1}
              bipolar={draft.frequencyPenalty === 0}
              value={draft.frequencyPenalty}
              format={(value) => (Number.isInteger(value) ? String(value) : value.toFixed(1))}
              onChange={(value) => update({ frequencyPenalty: value })}
            />
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <Section
          title="FAQs & guardrails"
          description="Add specific Q&A pairs and rules your agent should always follow."
        >
          <Eyebrow>FAQs</Eyebrow>
          <div className={styles.faqList}>
            {draft.faqs.map((faq) => (
              <div key={faq.id} className={styles.faq}>
                <div className={styles.faqBody}>
                  <div className={styles.faqLine}>
                    <span className={styles.faqMarker}>Q</span>
                    <span className={styles.question}>{faq.question}</span>
                  </div>
                  <div className={styles.faqLine}>
                    <span className={styles.faqMarker}>A</span>
                    <span className={styles.answer}>{faq.answer}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.removeButton}
                  aria-label={`Remove FAQ: ${faq.question}`}
                  onClick={() => update({ faqs: draft.faqs.filter((item) => item.id !== faq.id) })}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
          <div className={styles.addRow}>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                update({
                  faqs: [
                    ...draft.faqs,
                    { id: `faq-${Date.now()}`, question: 'New question', answer: 'New answer' },
                  ],
                })
              }
            >
              + Add FAQ
            </Button>
          </div>

          <Rule style={{ margin: '20px 0' }} />

          <Eyebrow>Guardrails</Eyebrow>
          <div className={styles.subNote}>Rules your agent must never break.</div>
          <div className={styles.guardrails}>
            {draft.guardrails.map((guardrail) => (
              <div key={guardrail.id} className={styles.guardrail}>
                <span className={styles.leadIcon}>
                  <Shield size={15} strokeWidth={1.5} />
                </span>
                <span className={styles.guardrailText}>{guardrail.text}</span>
                <button
                  type="button"
                  className={styles.removeButton}
                  aria-label={`Remove guardrail: ${guardrail.text}`}
                  onClick={() =>
                    update({
                      guardrails: draft.guardrails.filter((item) => item.id !== guardrail.id),
                    })
                  }
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
          <div className={styles.addRow}>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                update({
                  guardrails: [
                    ...draft.guardrails,
                    { id: `rule-${Date.now()}`, text: 'New guardrail' },
                  ],
                })
              }
            >
              + Add guardrail
            </Button>
          </div>
        </Section>
      </div>
    </Card>
  );
}
