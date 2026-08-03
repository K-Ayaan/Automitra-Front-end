import { Divider, Drawer, Field, SectionLabel, Select, SettingRow, Switch, Tag, TextLink } from '@/components/ui';
import { cx } from '@/lib/cx';
import { ConnectorLogo } from './ConnectorLogo';
import type { Connector, LeadForm } from './types';
import styles from './ConnectorsPage.module.css';

export interface ConnectorManageDrawerProps {
  connector?: Connector;
  onClose: () => void;
  onDisconnect?: (connector: Connector) => void;
  onAccountChange?: (connector: Connector, account: string) => void;
  onAgentChange?: (connector: Connector, agent: string) => void;
  onLeadFormToggle?: (connector: Connector, form: LeadForm, enabled: boolean) => void;
}

/** Manage panel for a connected connector — account, routing, forms, activity. */
export function ConnectorManageDrawer({
  connector,
  onClose,
  onDisconnect,
  onAccountChange,
  onAgentChange,
  onLeadFormToggle,
}: ConnectorManageDrawerProps) {
  if (!connector) return null;

  const { account, assignedAgent, leadForms = [], activity = [] } = connector;

  return (
    <Drawer
      open
      onClose={onClose}
      label={`Manage ${connector.name}`}
      header={
        <div className={styles.drawerHeader}>
          <ConnectorLogo logo={connector.logo} iconSize={20} className={styles.drawerLogo} />
          <div>
            <div className={styles.drawerTitleRow}>
              <span className={styles.drawerTitle}>{connector.name}</span>
              <Tag>Connected</Tag>
            </div>
            <TextLink
              tone="muted"
              className={styles.drawerDisconnect}
              onClick={() => onDisconnect?.(connector)}
            >
              Disconnect
            </TextLink>
          </div>
        </div>
      }
    >
      {account ? (
        <Field label="Ad Account">
          <Select
            options={[{ value: account, label: account }]}
            value={account}
            onChange={(event) => onAccountChange?.(connector, event.target.value)}
          />
        </Field>
      ) : null}

      {assignedAgent ? (
        <Field label="Assigned Agent">
          <Select
            options={[{ value: assignedAgent.name, label: assignedAgent.name }]}
            value={assignedAgent.name}
            onChange={(event) => onAgentChange?.(connector, event.target.value)}
          />
        </Field>
      ) : null}

      {leadForms.length > 0 ? (
        <div className={styles.drawerSection}>
          <SectionLabel>Lead Forms</SectionLabel>
          {leadForms.map((form, index) => (
            <SettingRow
              key={form.id}
              density="compact"
              divider={index === leadForms.length - 1 ? 'none' : 'bottom'}
              title={form.name}
              description={`${form.submissions} submissions`}
              control={
                <Switch
                  checked={form.enabled}
                  aria-label={form.name}
                  onChange={(enabled) => onLeadFormToggle?.(connector, form, enabled)}
                />
              }
            />
          ))}
        </div>
      ) : null}

      {activity.length > 0 ? (
        <>
          <Divider />
          <div className={styles.drawerSection}>
            <SectionLabel>Sync Activity</SectionLabel>
            <ol className={styles.timeline}>
              {activity.map((event, index) => {
                const last = index === activity.length - 1;

                return (
                  <li key={event.id} className={styles.event}>
                    <div className={styles.eventRail} aria-hidden="true">
                      <span
                        className={cx(
                          styles.eventDot,
                          event.tone === 'latest' && styles.eventDotLatest,
                          event.tone === 'recent' && styles.eventDotRecent,
                        )}
                      />
                      {last ? null : <span className={styles.eventLine} />}
                    </div>
                    <div className={cx(styles.eventBody, last && styles.eventBodyLast)}>
                      <div className={styles.eventText}>{event.description}</div>
                      <div className={styles.eventTime}>{event.timestamp}</div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </>
      ) : null}
    </Drawer>
  );
}
