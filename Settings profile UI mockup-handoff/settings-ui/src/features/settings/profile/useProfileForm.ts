import { useCallback, useRef, useState } from 'react';
import type { ProfileSettings } from './types';

/** The editable subset of `ProfileSettings` — role and verification are not. */
export interface ProfileFormValues {
  firstName: string;
  lastName: string;
  email: string;
  cin: string;
  gstNumber: string;
  gstCertificateUrl: string;
  companyName: string;
  whatsappSenderNumber: string;
  brandColor: string;
  twoFactorEnabled: boolean;
}

export function toProfileFormValues(profile: ProfileSettings): ProfileFormValues {
  return {
    firstName: profile.personal.firstName,
    lastName: profile.personal.lastName,
    email: profile.personal.email,
    cin: profile.company.cin,
    gstNumber: profile.company.gstNumber,
    gstCertificateUrl: profile.company.gstCertificateUrl,
    companyName: profile.branding.companyName,
    whatsappSenderNumber: profile.branding.whatsappSenderNumber,
    brandColor: profile.branding.brandColor,
    twoFactorEnabled: profile.security.twoFactorEnabled,
  };
}

/** Local state for the Profile panel; swap for your form library when wiring the API. */
export function useProfileForm(profile: ProfileSettings) {
  // Snapshot the first values so `reset` restores the saved state, not the last edit.
  const initial = useRef<ProfileFormValues>(toProfileFormValues(profile));
  const [values, setValues] = useState<ProfileFormValues>(initial.current);

  const change = useCallback(
    <K extends keyof ProfileFormValues>(key: K, value: ProfileFormValues[K]) => {
      setValues((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const reset = useCallback(() => {
    setValues(initial.current);
  }, []);

  return { values, change, reset, setValues };
}

export type ProfileFormController = ReturnType<typeof useProfileForm>;
