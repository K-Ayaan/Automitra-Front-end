import type { SelectOption } from '@/components/ui';
import type { NotificationPreferences } from './types';

/** Copy from `Settings Notifications.dc.html`. Replace with your API response. */
export const notificationFixture: NotificationPreferences = {
  emailMissedCalls: true,
  emailNewLead: true,
  emailLowBalance: true,
  emailComplianceUpdates: false,
  inAppCallNotifications: true,
  smsMissedCalls: true,
  smsPhoneNumber: '',
  dailySummary: true,
  dailySummaryTime: '09:00',
};

export const summaryTimeOptions: SelectOption[] = [
  { value: '07:00', label: '7:00 AM' },
  { value: '08:00', label: '8:00 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '18:00', label: '6:00 PM' },
];
