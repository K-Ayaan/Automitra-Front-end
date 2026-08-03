export interface NotificationPreferences {
  emailMissedCalls: boolean;
  emailNewLead: boolean;
  emailLowBalance: boolean;
  emailComplianceUpdates: boolean;
  inAppCallNotifications: boolean;
  smsMissedCalls: boolean;
  /** Confirmed destination for SMS alerts; empty until the user sets one. */
  smsPhoneNumber: string;
  dailySummary: boolean;
  /** 24h `HH:mm`, rendered in the user's locale by the select. */
  dailySummaryTime: string;
}
