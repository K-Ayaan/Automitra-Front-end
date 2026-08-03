import { useState } from 'react';
import { SettingsPanel } from '@/components/layout';
import { Button, Modal, RefreshIcon, StatusDot } from '@/components/ui';
import { cx } from '@/lib/cx';
import { ConnectorLogo } from './ConnectorLogo';
import { ConnectorManageDrawer } from './ConnectorManageDrawer';
import { connectorSyncSummary } from './connectorData';
import type { Connector, LeadForm } from './types';
import styles from './ConnectorsPage.module.css';

export interface ConnectorsPageProps {
  connectors: Connector[];
  /** Trailing half of the footer line, e.g. "last sync 12 minutes ago". */
  syncSummary?: string;
  onConnect?: (connector: Connector) => void;
  onDisconnect?: (connector: Connector) => void;
  onLeadFormToggle?: (connector: Connector, form: LeadForm, enabled: boolean) => void;
}

/**
 * Settings → Connectors. A grid of platform tiles: connecting one opens a
 * consent dialog, managing a connected one opens the drawer.
 */
export function ConnectorsPage({
  connectors,
  syncSummary = connectorSyncSummary,
  onConnect,
  onDisconnect,
  onLeadFormToggle,
}: ConnectorsPageProps) {
  const [connecting, setConnecting] = useState<Connector>();
  const [managing, setManaging] = useState<Connector>();

  const connectedCount = connectors.filter((connector) => connector.connected).length;

  return (
    <>
      <SettingsPanel
        title="Connectors"
        description="Connect external platforms to automatically capture and call new leads."
        bodyVariant="bare"
        bodyClassName={styles.body}
      >
        <div className={styles.grid}>
          {connectors.map((connector) => (
            <div key={connector.id} className={styles.tile}>
              <button
                type="button"
                className={cx(styles.button, connector.connected && styles.buttonConnected)}
                onClick={() =>
                  connector.connected ? setManaging(connector) : setConnecting(connector)
                }
              >
                <ConnectorLogo logo={connector.logo} />
                {connector.connected ? (
                  <span className={styles.connectedMark}>
                    <RefreshIcon size={12} strokeWidth={2} />
                  </span>
                ) : null}
              </button>
              <span className={styles.tileName}>{connector.name}</span>
            </div>
          ))}
        </div>

        <p className={styles.summary}>
          <StatusDot tone={connectedCount > 0 ? 'on' : 'off'}>
            {connectedCount} connected · {syncSummary}
          </StatusDot>
        </p>
      </SettingsPanel>

      <Modal
        open={connecting !== undefined}
        onClose={() => setConnecting(undefined)}
        width={360}
        title={`Connect ${connecting?.name ?? ''}`}
        icon={
          connecting ? (
            <ConnectorLogo logo={connecting.logo} iconSize={20} className={styles.dialogLogo} />
          ) : undefined
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setConnecting(undefined)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (connecting) onConnect?.(connecting);
                setConnecting(undefined);
              }}
            >
              Continue to {connecting?.name}
            </Button>
          </>
        }
      >
        <p className={styles.dialogCopy}>{connecting?.scopeDescription}</p>
      </Modal>

      <ConnectorManageDrawer
        connector={managing}
        onClose={() => setManaging(undefined)}
        onDisconnect={(connector) => {
          setManaging(undefined);
          onDisconnect?.(connector);
        }}
        onLeadFormToggle={onLeadFormToggle}
      />
    </>
  );
}
