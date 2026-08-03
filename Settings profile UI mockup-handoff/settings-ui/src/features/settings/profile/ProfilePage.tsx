import { SettingsPanel } from '@/components/layout';
import {
  Avatar,
  Badge,
  Button,
  Divider,
  ExternalLinkIcon,
  Field,
  FieldGrid,
  FieldGridSpan,
  SectionCard,
  SettingRow,
  Switch,
  TextInput,
  TextLink,
  UploadButton,
} from '@/components/ui';
import { useProfileForm, type ProfileFormValues } from './useProfileForm';
import { useSectionSpy } from './useSectionSpy';
import type { ProfileSectionId, ProfileSettings } from './types';
import styles from './ProfilePage.module.css';

const SECTION_ORDER: readonly ProfileSectionId[] = [
  'personal-information',
  'security',
  'company-profile',
  'company-branding',
];

export interface ProfilePageProps {
  profile: ProfileSettings;
  /** Sub-nav selection; the panel scrolls to it and reports it back on scroll. */
  activeSectionId?: ProfileSectionId;
  onActiveSectionChange?: (id: ProfileSectionId) => void;
  onChangePhoto?: (file: File) => void;
  onRemovePhoto?: () => void;
  onChangePassword?: () => void;
  onUploadLogo?: (file: File) => void;
  onSave?: (values: ProfileFormValues) => void;
  onDiscard?: () => void;
  saving?: boolean;
}

/**
 * Settings → Profile. One scrolling panel of four cards; the sub-nav tracks
 * whichever card is at the top, exactly as the prototype's scroll handler does.
 */
export function ProfilePage({
  profile,
  activeSectionId,
  onActiveSectionChange,
  onChangePhoto,
  onRemovePhoto,
  onChangePassword,
  onUploadLogo,
  onSave,
  onDiscard,
  saving = false,
}: ProfilePageProps) {
  const form = useProfileForm(profile);
  const { containerRef, registerSection, handleScroll } = useSectionSpy<ProfileSectionId>({
    ids: SECTION_ORDER,
    activeId: activeSectionId,
    onActiveChange: onActiveSectionChange,
  });

  const { personal, security, branding } = profile;

  return (
    <SettingsPanel
      title="Profile"
      description="Your personal, security and company details."
      stacked
      bodyRef={containerRef}
      onBodyScroll={handleScroll}
      footer={
        <>
          <Button
            variant="ghost"
            onClick={() => {
              form.reset();
              onDiscard?.();
            }}
          >
            Discard
          </Button>
          <Button onClick={() => onSave?.(form.values)} disabled={saving}>
            {saving ? 'Saving…' : 'Save Changes'}
          </Button>
        </>
      }
    >
      <SectionCard
        id="personal-information"
        ref={registerSection('personal-information')}
        padding="roomy"
        title="Personal Information"
        description="How you appear to teammates across Automitra."
      >
        <div className={styles.identity}>
          <div className={styles.photo}>
            <Avatar
              initials={personal.initials}
              src={personal.avatarUrl}
              alt={`${personal.firstName} ${personal.lastName}`}
              size={120}
              fontSize={34}
            />
            <div className={styles.photoActions}>
              <UploadButton accept="image/png,image/jpeg" onSelect={onChangePhoto} tone="plain">
                Change Photo
              </UploadButton>
              <TextLink tone="muted" onClick={onRemovePhoto}>
                Remove
              </TextLink>
            </div>
            <p className={styles.photoHint}>JPG or PNG, at least 200×200px</p>
          </div>

          <FieldGrid className={styles.identityFields} style={{ gap: '28px 24px' }}>
            <Field label="First Name">
              <TextInput
                value={form.values.firstName}
                onChange={(event) => form.change('firstName', event.target.value)}
              />
            </Field>
            <Field label="Last Name">
              <TextInput
                value={form.values.lastName}
                onChange={(event) => form.change('lastName', event.target.value)}
              />
            </Field>
            <Field
              label="Email Address"
              badge={personal.emailVerified ? <Badge tone="muted">Verified</Badge> : undefined}
            >
              <TextInput
                type="email"
                value={form.values.email}
                onChange={(event) => form.change('email', event.target.value)}
              />
            </Field>
            <Field label="Role">
              <div className={styles.lockedField}>
                <Badge tone="muted">{personal.role}</Badge>
              </div>
            </Field>
          </FieldGrid>
        </div>
      </SectionCard>

      <SectionCard
        id="security"
        ref={registerSection('security')}
        title="Security"
        description="Keep your account protected."
      >
        <SettingRow
          density="comfortable"
          title="Password"
          description={`Last changed ${security.passwordChangedAgo}`}
          control={
            <Button variant="secondary" size="sm" onClick={onChangePassword}>
              Change Password
            </Button>
          }
        />
        <Divider />
        <SettingRow
          density="comfortable"
          title="Two-Factor Authentication"
          description="Add an extra layer of security to your account."
          control={
            <Switch
              checked={form.values.twoFactorEnabled}
              onChange={(checked) => form.change('twoFactorEnabled', checked)}
              aria-label="Two-factor authentication"
            />
          }
        />
      </SectionCard>

      <SectionCard
        id="company-profile"
        ref={registerSection('company-profile')}
        title="Company Profile"
        description="Registration details used on invoices and compliance records."
      >
        <FieldGrid style={{ marginTop: 26, gap: '22px 24px' }}>
          <Field label="CIN">
            <TextInput
              value={form.values.cin}
              onChange={(event) => form.change('cin', event.target.value)}
            />
          </Field>
          <Field
            label="GST Number"
            badge={profile.company.gstVerified ? <Badge tone="muted">Verified</Badge> : undefined}
          >
            <TextInput
              value={form.values.gstNumber}
              onChange={(event) => form.change('gstNumber', event.target.value)}
            />
          </Field>
          <FieldGridSpan>
            <Field label="GST Certificate URL">
              <div className={`${styles.slotField} ${styles.slotFieldTight}`}>
                <span className={styles.slotValue}>{form.values.gstCertificateUrl}</span>
                <a
                  className={styles.openLink}
                  href={form.values.gstCertificateUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLinkIcon size={14} />
                  Open
                </a>
              </div>
            </Field>
          </FieldGridSpan>
        </FieldGrid>
      </SectionCard>

      <SectionCard
        id="company-branding"
        ref={registerSection('company-branding')}
        title="Company Branding"
        description="How your company appears to customers on calls and messages."
      >
        <FieldGrid style={{ marginTop: 26, gap: '22px 24px' }}>
          <Field label="Company Name">
            <TextInput
              value={form.values.companyName}
              onChange={(event) => form.change('companyName', event.target.value)}
            />
          </Field>
          <Field label="Whatsapp Sender Number">
            <div className={styles.slotField}>
              <span className={styles.slotValue}>{branding.whatsappSenderNumber}</span>
              <Badge tone="muted">{branding.whatsappStatus}</Badge>
            </div>
          </Field>
          <Field label="Company Logo">
            <div className={styles.logoRow}>
              <span className={styles.logoTile}>
                {branding.logoUrl ? (
                  <img className={styles.logoImage} src={branding.logoUrl} alt="" />
                ) : (
                  branding.logoInitial
                )}
              </span>
              <UploadButton accept="image/svg+xml,image/png" onSelect={onUploadLogo} tone="plain">
                Upload Logo
              </UploadButton>
              <span className={styles.logoHint}>SVG or PNG, max 1 MB</span>
            </div>
          </Field>
          <Field label="Brand Color">
            <div className={styles.colorField}>
              <input
                className={styles.swatch}
                type="color"
                value={form.values.brandColor}
                aria-label="Brand colour"
                onChange={(event) => form.change('brandColor', event.target.value)}
              />
              <span className={styles.colorValue}>{form.values.brandColor.toUpperCase()}</span>
            </div>
          </Field>
        </FieldGrid>
      </SectionCard>
    </SettingsPanel>
  );
}
