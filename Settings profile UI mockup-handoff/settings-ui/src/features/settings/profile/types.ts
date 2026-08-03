/** Ids of the four Profile cards — they double as the sub-nav item ids. */
export type ProfileSectionId =
  | 'personal-information'
  | 'security'
  | 'company-profile'
  | 'company-branding';

export interface PersonalInformation {
  firstName: string;
  lastName: string;
  email: string;
  emailVerified: boolean;
  /** Assigned by an admin, so it is shown rather than edited. */
  role: string;
  initials: string;
  avatarUrl?: string;
}

export interface SecuritySettings {
  /** Human-readable age of the current password, e.g. "3 months ago". */
  passwordChangedAgo: string;
  twoFactorEnabled: boolean;
}

export interface CompanyProfile {
  cin: string;
  gstNumber: string;
  gstVerified: boolean;
  gstCertificateUrl: string;
}

export interface CompanyBranding {
  companyName: string;
  whatsappSenderNumber: string;
  /** WhatsApp sender approval, granted by the provider. */
  whatsappStatus: string;
  logoInitial: string;
  logoUrl?: string;
  brandColor: string;
}

export interface ProfileSettings {
  personal: PersonalInformation;
  security: SecuritySettings;
  company: CompanyProfile;
  branding: CompanyBranding;
}
