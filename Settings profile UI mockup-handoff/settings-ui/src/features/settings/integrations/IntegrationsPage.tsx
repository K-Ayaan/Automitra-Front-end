import { useState } from 'react';
import { SettingsPanel } from '@/components/layout';
import {
  Button,
  ChevronRightIcon,
  Field,
  SectionCard,
  SectionLabel,
  SettingRow,
  StatusDot,
  Switch,
  Table,
  TableCell,
  TableHeader,
  TableRow,
  Tag,
  TextInput,
  TextLink,
} from '@/components/ui';
import type { StatusDotTone } from '@/components/ui';
import type { IntegrationSettings, ProviderSyncStatus, WebhookEvent } from './types';
import styles from './IntegrationsPage.module.css';

const NUMBER_COLUMNS = '1.4fr 1.4fr 1fr';

const SYNC_LABEL: Record<ProviderSyncStatus, string> = {
  synced: 'Synced',
  syncing: 'Syncing…',
  failed: 'Sync Failed',
};

const SYNC_TONE: Record<ProviderSyncStatus, StatusDotTone> = {
  synced: 'on',
  syncing: 'pending',
  failed: 'failed',
};

export interface IntegrationsPageProps {
  settings: IntegrationSettings;
  onReconfigureProvider?: () => void;
  onRevealApiKey?: () => void;
  onRetrySync?: (numberId: string) => void;
  onViewAllNumbers?: () => void;
  onTestWebhook?: (url: string) => void;
  onSaveWebhook?: (url: string, events: WebhookEvent[]) => void;
  onViewDeliveries?: () => void;
  /** Set once the key has been revealed; the page never holds the raw value. */
  apiKey?: string;
}

/** Settings → Integrations. Provider config, number sync, and outbound webhooks. */
export function IntegrationsPage({
  settings,
  onReconfigureProvider,
  onRevealApiKey,
  onRetrySync,
  onViewAllNumbers,
  onTestWebhook,
  onSaveWebhook,
  onViewDeliveries,
  apiKey,
}: IntegrationsPageProps) {
  const [webhookUrl, setWebhookUrl] = useState(settings.webhookUrl);
  const [events, setEvents] = useState(settings.events);

  const { agentProvider, numbers } = settings;

  const toggleEvent = (id: string, enabled: boolean) => {
    setEvents((current) =>
      current.map((event) => (event.id === id ? { ...event, enabled } : event)),
    );
  };

  return (
    <SettingsPanel
      title="Integrations"
      description="Manage the technical providers powering your voice, numbers, and outbound events."
      bodyVariant="bare"
      bodyClassName={styles.body}
    >
      <SectionCard
        padding="compact"
        title="Agent Provider"
        description="Your voice AI platform configuration."
      >
        <div className={styles.providerRow}>
          <span className={styles.providerName}>{agentProvider.name}</span>
          <Tag>{agentProvider.status}</Tag>
        </div>

        <div className={styles.providerMeta}>
          <div className={styles.providerKey}>
            <span>API Key: {apiKey ?? agentProvider.maskedApiKey}</span>
            {apiKey === undefined ? <TextLink onClick={onRevealApiKey}>Reveal</TextLink> : null}
          </div>
          <span>Connected since {agentProvider.connectedSince}</span>
        </div>

        <div className={styles.cardActions}>
          <Button variant="secondary" size="sm" onClick={onReconfigureProvider}>
            Reconfigure
          </Button>
        </div>
      </SectionCard>

      <SectionCard
        padding="compact"
        title="Number Provider"
        description="Numbers synced from your provider account."
      >
        <Table columns={NUMBER_COLUMNS} className={styles.numberList}>
          <TableHeader columns={['Number', 'Sync Status', 'Last Synced']} />
          {numbers.map((number, index) => (
            <TableRow key={number.id} last={index === numbers.length - 1}>
              <TableCell>
                <span className={styles.numberValue}>{number.number}</span>
              </TableCell>
              <TableCell>
                <StatusDot
                  tone={SYNC_TONE[number.status]}
                  action={
                    number.status === 'failed' ? (
                      <TextLink strong onClick={() => onRetrySync?.(number.id)}>
                        Retry
                      </TextLink>
                    ) : undefined
                  }
                >
                  {SYNC_LABEL[number.status]}
                </StatusDot>
              </TableCell>
              <TableCell>{number.lastSynced}</TableCell>
            </TableRow>
          ))}
        </Table>

        <div className={styles.cardActions}>
          <Button variant="secondary" size="sm" onClick={onViewAllNumbers}>
            View All Numbers →
          </Button>
        </div>
      </SectionCard>

      <SectionCard
        padding="compact"
        title="Developer Webhooks"
        description="Send real-time event data from Automitra to your own systems."
      >
        <p className={styles.webhookNote}>
          For inbound lead capture from platforms like Facebook or HubSpot, use Connectors instead.
        </p>

        <Field label="Webhook URL" className={styles.webhookField}>
          <div className={styles.webhookRow}>
            <TextInput
              type="url"
              className={styles.webhookInput}
              placeholder="https://yourapp.com/webhook"
              value={webhookUrl}
              onChange={(event) => setWebhookUrl(event.target.value)}
            />
            <Button variant="secondary" size="sm" onClick={() => onTestWebhook?.(webhookUrl)}>
              Test
            </Button>
          </div>
        </Field>

        <SectionLabel className={styles.eventsLabel}>Send events for:</SectionLabel>
        <div className={styles.events}>
          {events.map((event, index) => (
            <SettingRow
              key={event.id}
              density="tight"
              divider={index < 2 ? 'bottom' : 'none'}
              title={<span className={styles.eventLabel}>{event.label}</span>}
              control={
                <Switch
                  checked={event.enabled}
                  aria-label={event.label}
                  onChange={(enabled) => toggleEvent(event.id, enabled)}
                />
              }
            />
          ))}
        </div>

        <div className={styles.cardActions}>
          <Button onClick={() => onSaveWebhook?.(webhookUrl, events)}>Save Webhook</Button>
        </div>
      </SectionCard>

      <button type="button" className={styles.deliveries} onClick={onViewDeliveries}>
        <ChevronRightIcon size={14} />
        Recent Deliveries ({settings.recentDeliveryCount})
      </button>
    </SettingsPanel>
  );
}
