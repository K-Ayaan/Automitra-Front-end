import { useId, useState } from 'react';
import { SettingsPanel } from '@/components/layout';
import {
  Button,
  Field,
  SectionCard,
  Select,
  SettingRow,
  Switch,
  TextInput,
  type SelectOption,
} from '@/components/ui';
import { summaryTimeOptions } from './notificationData';
import type { NotificationPreferences } from './types';
import styles from './NotificationsPage.module.css';

export interface NotificationsPageProps {
  preferences: NotificationPreferences;
  timeOptions?: SelectOption[];
  onSave?: (preferences: NotificationPreferences) => void;
  onDiscard?: () => void;
  saving?: boolean;
}

/**
 * Settings → Notifications. Three grouped switch lists; the two switches with a
 * destination reveal their field only once they are on.
 */
export function NotificationsPage({
  preferences,
  timeOptions = summaryTimeOptions,
  onSave,
  onDiscard,
  saving = false,
}: NotificationsPageProps) {
  const [values, setValues] = useState(preferences);
  const timeSelectId = useId();

  const set = <K extends keyof NotificationPreferences>(
    key: K,
    value: NotificationPreferences[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const toggle = (key: keyof NotificationPreferences, label: string) => (
    <Switch
      checked={values[key] as boolean}
      aria-label={label}
      onChange={(checked) => set(key, checked as NotificationPreferences[typeof key])}
    />
  );

  return (
    <SettingsPanel
      title="Notification Preferences"
      description="Choose how and when you want to hear from us."
      bodyVariant="bare"
      bodyClassName={styles.body}
      footer={
        <>
          <Button
            variant="ghost"
            onClick={() => {
              setValues(preferences);
              onDiscard?.();
            }}
          >
            Discard
          </Button>
          <Button onClick={() => onSave?.(values)} disabled={saving}>
            {saving ? 'Saving…' : 'Save Preferences'}
          </Button>
        </>
      }
    >
      <SectionCard
        padding="list"
        title="Email Notifications"
        description="Sent to your account email address."
      >
        <div className={styles.rows}>
          <SettingRow
            divider="top"
            title="Missed Call Alerts"
            description="Get notified by email when a call goes unanswered."
            control={toggle('emailMissedCalls', 'Missed call alerts')}
          />
          <SettingRow
            divider="top"
            title="New Lead Captured"
            description="Get notified when a new lead comes in from any connector."
            control={toggle('emailNewLead', 'New lead captured')}
          />
          <SettingRow
            divider="top"
            title="Low Wallet Balance"
            description="Get notified when your account balance drops below a threshold."
            control={toggle('emailLowBalance', 'Low wallet balance')}
          />
          <SettingRow
            divider="top"
            title="Compliance Status Updates"
            description="Get notified when your compliance submission status changes."
            control={toggle('emailComplianceUpdates', 'Compliance status updates')}
          />
        </div>
      </SectionCard>

      <SectionCard padding="list" title="Call Alerts" description="Real-time alerts for call activity.">
        <div className={styles.rows}>
          <SettingRow
            divider="top"
            title="In-App Call Notifications"
            description="Show a notification banner when a call starts or ends."
            control={toggle('inAppCallNotifications', 'In-app call notifications')}
          />
          <SettingRow
            divider="top"
            title="SMS Alerts for Missed Calls"
            description="Send a text message to your phone for missed calls."
            control={toggle('smsMissedCalls', 'SMS alerts for missed calls')}
          >
            {values.smsMissedCalls ? (
              <Field label="Phone Number">
                <TextInput
                  type="tel"
                  className={styles.smsField}
                  placeholder="Confirm the number to receive SMS alerts"
                  value={values.smsPhoneNumber}
                  onChange={(event) => set('smsPhoneNumber', event.target.value)}
                />
              </Field>
            ) : null}
          </SettingRow>
        </div>
      </SectionCard>

      <SectionCard
        padding="list"
        title="Daily Summary"
        description="A digest of yesterday's activity, delivered once a day."
      >
        <div className={styles.rows}>
          <SettingRow
            divider="top"
            title="Enable Daily Summary Email"
            description="Includes calls handled, new leads, and wallet usage."
            control={toggle('dailySummary', 'Daily summary email')}
          >
            {values.dailySummary ? (
              <div className={styles.timeRow}>
                <label className={styles.timeLabel} htmlFor={timeSelectId}>
                  Send at
                </label>
                {/* The wrapper carries the width: `Select` fills its parent. */}
                <div className={styles.timeSelect}>
                  <Select
                    id={timeSelectId}
                    className={styles.timeSelectControl}
                    options={timeOptions}
                    value={values.dailySummaryTime}
                    onChange={(event) => set('dailySummaryTime', event.target.value)}
                  />
                </div>
              </div>
            ) : null}
          </SettingRow>
        </div>
      </SectionCard>
    </SettingsPanel>
  );
}
