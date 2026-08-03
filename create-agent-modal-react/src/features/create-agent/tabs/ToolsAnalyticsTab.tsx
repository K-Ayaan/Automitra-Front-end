import { CheckCheck } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Field, TextInput } from '@/components/Field';
import { Section } from '@/components/Section';
import { ToggleField } from '@/components/Toggle';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import styles from './ToolsAnalyticsTab.module.css';

export function ToolsAnalyticsTab({ draft, update }: DraftController) {
  return (
    <Card padding={20}>
      <PanelHeading
        title="Tools & analytics"
        description="Extend your agent's capabilities and track its performance. Optional."
      />

      <div style={{ marginTop: 16 }}>
        <Section
          title="Agent tools"
          description="Let your agent take actions during a call, like booking appointments or checking availability."
          bodyGap={0}
        >
          <ToggleField
            className={styles.ruleAbove}
            title="Enable tools"
            description="Allow this agent to call external functions during conversations."
            checked={draft.toolsEnabled}
            onChange={(checked) => update({ toolsEnabled: checked })}
          />
          <div className={styles.empty}>
            <span className={styles.emptyLabel}>No tools connected yet.</span>
            <Button variant="secondary" size="sm">
              + Add tool
            </Button>
          </div>
        </Section>
      </div>

      <div style={{ marginTop: 12 }}>
        <Section
          title="Analytics & monitoring"
          description="Track call performance and send events to your own systems."
          bodyGap={0}
        >
          <ToggleField
            className={styles.ruleBoth}
            title="Enable analytics"
            description="Collect performance metrics for this agent, visible in its analytics view."
            checked={draft.analyticsEnabled}
            onChange={(checked) => update({ analyticsEnabled: checked })}
          />

          <div style={{ marginTop: 13 }}>
            <Field
              label="Webhook URL"
              help="Automitra will send call events to this endpoint. Manage global webhook defaults in Settings > Integrations."
            >
              <div className={styles.webhookRow}>
                <div className={styles.webhookInput}>
                  <TextInput
                    mono
                    placeholder="https://yourapp.com/webhook"
                    value={draft.webhookUrl}
                    onChange={(event) => update({ webhookUrl: event.target.value })}
                  />
                </div>
                <Button variant="secondary" size="sm" style={{ height: 38 }}>
                  Test
                </Button>
              </div>
            </Field>
          </div>
        </Section>
      </div>

      <div className={styles.done}>
        <span className={styles.doneIcon}>
          <CheckCheck size={17} strokeWidth={1.5} />
        </span>
        <div style={{ minWidth: 0 }}>
          <div className={styles.doneTitle}>You've completed developer settings.</div>
          <div className={styles.doneBody}>
            Review your agent or create it now — you can always come back and adjust these settings
            later.
          </div>
        </div>
      </div>
    </Card>
  );
}
