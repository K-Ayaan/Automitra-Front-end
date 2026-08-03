import { BookOpenText } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Field, SelectField, TextArea, TextInput } from '@/components/Field';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import styles from './panel.module.css';

const PHONE_NUMBERS = ['+1 (415) 555-0142', '+1 (212) 555-0193'];

export function AgentTab({ draft, update }: DraftController) {
  return (
    <Card padding={24}>
      <PanelHeading title="Agent" description="Tell us about the agent you want to create." />

      <div className={styles.stack}>
        <TextInput
          label="Agent name"
          placeholder="e.g. Sarah — sales assistant"
          value={draft.name}
          onChange={(event) => update({ name: event.target.value })}
        />

        <TextArea
          label="Context"
          placeholder="Describe what this agent should do, who it's for, and how it should sound — e.g. 'A friendly assistant for a hair salon that books appointments and answers questions about services.'"
          value={draft.context}
          maxCount={600}
          onChange={(event) => update({ context: event.target.value })}
          help="We'll use this to set up your agent's behavior. You can fine-tune the exact prompt later in developer settings."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SelectField
            label="Phone number"
            value={draft.phoneNumber || 'Select a phone number'}
            onClick={() => {
              // Cycle the sample numbers — swap for your own picker.
              const next = PHONE_NUMBERS[(PHONE_NUMBERS.indexOf(draft.phoneNumber) + 1) % PHONE_NUMBERS.length];
              update({ phoneNumber: next });
            }}
          />
          <div className={styles.inlineHelpRow}>
            <span>Only compliance-approved numbers are shown. Manage numbers in settings.</span>
            <a href="#numbers" className={styles.inlineLink}>
              Go to numbers →
            </a>
          </div>
        </div>

        <Field
          label="Knowledge base"
          help="Give your agent information to answer questions accurately."
        >
          <div className={styles.dropZone}>
            <span className={styles.icon}>
              <BookOpenText size={18} strokeWidth={1.5} />
            </span>
            <span className={styles.dropZoneLabel}>
              {draft.knowledgeBase ?? 'Attach a knowledge base'}
            </span>
            <Button variant="secondary" size="sm">
              Browse
            </Button>
          </div>
        </Field>
      </div>
    </Card>
  );
}
