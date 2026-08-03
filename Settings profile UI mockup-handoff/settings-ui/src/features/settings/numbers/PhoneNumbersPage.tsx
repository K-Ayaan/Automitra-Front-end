import { useState } from 'react';
import { SettingsPanel } from '@/components/layout';
import {
  Button,
  CheckIcon,
  CountryTag,
  DashedCircleIcon,
  DeviceIcon,
  EmptyState,
  LockIcon,
  MinusIcon,
  RowMenu,
  SectionCard,
  StatusDot,
  Table,
  TableCaption,
  TableCell,
  TableHeader,
  TableRow,
  Tag,
  type SelectOption,
} from '@/components/ui';
import { BuyNumberDialog } from './BuyNumberDialog';
import type {
  AvailableNumber,
  ComplianceSummaryLine,
  NumberSyncStatus,
  PhoneNumber,
} from './phoneNumberTypes';
import styles from './PhoneNumbersPage.module.css';

const COLUMNS = '1.5fr 1.1fr 1.2fr 1fr 1.1fr 56px';

const SYNC_LABEL: Record<NumberSyncStatus, string> = {
  synced: 'Synced',
  syncing: 'Syncing…',
  failed: 'Sync Failed',
};

export interface PhoneNumbersPageProps {
  numbers: PhoneNumber[];
  /** Indian numbers cannot be bought until compliance is approved. */
  complianceApproved: boolean;
  /** Provenance strip above the list; omit it and the strip is not drawn. */
  complianceSummary?: ComplianceSummaryLine;
  available?: AvailableNumber[];
  countries?: SelectOption[];
  onBuyNumber?: (number: AvailableNumber) => void;
  onGoToCompliance?: () => void;
  onViewSubmission?: () => void;
  onReassign?: (number: PhoneNumber) => void;
  onViewBilling?: (number: PhoneNumber) => void;
  onReleaseNumber?: (number: PhoneNumber) => void;
  buying?: boolean;
}

/**
 * Settings → Numbers → Phone Numbers. Three states in one page: locked behind
 * compliance, approved but empty, and the populated list.
 */
export function PhoneNumbersPage({
  numbers,
  complianceApproved,
  complianceSummary,
  available,
  countries,
  onBuyNumber,
  onGoToCompliance,
  onViewSubmission,
  onReassign,
  onViewBilling,
  onReleaseNumber,
  buying = false,
}: PhoneNumbersPageProps) {
  const [buyOpen, setBuyOpen] = useState(false);

  return (
    <>
      <SettingsPanel
        title="Numbers"
        description="Manage compliance and the phone numbers connected to your account."
        bodyVariant="bare"
        bodyClassName={styles.body}
      >
        {complianceSummary ? (
          <SectionCard>
            <div className={styles.summary}>
              <span className={styles.summaryText}>
                {complianceSummary.documentCount} documents submitted · Approved on{' '}
                {complianceSummary.approvedOn}
              </span>
              <Button variant="secondary" size="sm" onClick={onViewSubmission}>
                View Submission
              </Button>
            </div>
          </SectionCard>
        ) : null}

        <SectionCard
          fill
          title="Phone Numbers"
          description="Numbers connected to your account."
          action={
            <Button onClick={() => setBuyOpen(true)} disabled={!complianceApproved}>
              + Buy Number
            </Button>
          }
        >
          {!complianceApproved ? (
            <EmptyState
              icon={<LockIcon size={20} />}
              title="Complete compliance to buy numbers"
              description="Indian phone numbers require an approved compliance submission before purchase."
              action={
                <Button variant="secondary" size="sm" onClick={onGoToCompliance}>
                  Go to Compliance →
                </Button>
              }
            />
          ) : numbers.length === 0 ? (
            <EmptyState
              icon={<DeviceIcon size={20} />}
              title="No numbers yet"
              description="Buy your first number to start making and receiving calls."
              action={<Button onClick={() => setBuyOpen(true)}>+ Buy Number</Button>}
            />
          ) : (
            <div className={styles.list}>
              <Table columns={COLUMNS}>
                <TableHeader
                  columns={[
                    'Number',
                    'Type',
                    'WhatsApp Status',
                    'Provider Sync',
                    'Assigned To',
                    'Actions',
                  ]}
                />
                {numbers.map((number, index) => {
                  const whatsapp = number.capability === 'voice-whatsapp';
                  const last = index === numbers.length - 1;

                  return (
                    <TableRow key={number.id} last={last}>
                      <TableCell>
                        <div className={styles.number}>
                          <CountryTag>{number.countryCode}</CountryTag>
                          <span className={styles.numberValue}>{number.number}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Tag>{whatsapp ? 'Voice + WhatsApp' : 'Voice'}</Tag>
                      </TableCell>

                      <TableCell>
                        {whatsapp ? (
                          <Tag icon={<CheckIcon size={12} />}>WhatsApp Ready</Tag>
                        ) : (
                          <Tag tone="quiet" icon={<MinusIcon size={12} />}>
                            Voice Only
                          </Tag>
                        )}
                      </TableCell>

                      <TableCell>
                        <StatusDot tone={number.syncStatus === 'synced' ? 'on' : 'pending'}>
                          {SYNC_LABEL[number.syncStatus]}
                        </StatusDot>
                      </TableCell>

                      <TableCell>
                        {number.assignedTo ?? (
                          <span className={styles.unassigned}>
                            <DashedCircleIcon size={14} />
                            Unassigned
                          </span>
                        )}
                      </TableCell>

                      <TableCell align="end">
                        <RowMenu
                          label={`Actions for ${number.number}`}
                          placement={last ? 'up' : 'down'}
                          items={[
                            {
                              id: 'reassign',
                              label: 'Reassign',
                              onSelect: () => onReassign?.(number),
                            },
                            {
                              id: 'billing',
                              label: 'View Billing',
                              onSelect: () => onViewBilling?.(number),
                            },
                            {
                              id: 'release',
                              label: 'Release Number',
                              strong: true,
                              onSelect: () => onReleaseNumber?.(number),
                            },
                          ]}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </Table>
              <TableCaption>
                {numbers.length} {numbers.length === 1 ? 'number' : 'numbers'}
              </TableCaption>
            </div>
          )}
        </SectionCard>
      </SettingsPanel>

      <BuyNumberDialog
        open={buyOpen}
        onClose={() => setBuyOpen(false)}
        onBuy={(number) => {
          setBuyOpen(false);
          onBuyNumber?.(number);
        }}
        available={available}
        countries={countries}
        buying={buying}
      />
    </>
  );
}
