import { ConnectorsPage, connectorFixtures } from './connectors';
import { IntegrationsPage, integrationFixture } from './integrations';
import { NotificationsPage, notificationFixture } from './notifications';
import {
  CompliancePage,
  PhoneNumbersPage,
  availableNumberFixtures,
  businessTypeOptions,
  complianceFixtures,
  complianceSummaryFixture,
  countryOptions,
  phoneNumberFixtures,
  useCaseOptions,
} from './numbers';
import type { ComplianceStatus } from './numbers';
import { OrganizationPage, memberFixtures } from './organization';
import { ProfilePage, profileFixture } from './profile';
import type { ProfileSectionId } from './profile';

/** Which settings section is on screen, and which sub-item within it. */
export interface SettingsSelection {
  id: string;
  childId?: string;
}

export interface SettingsRoutesProps {
  selection: SettingsSelection;
  onSelectionChange: (selection: SettingsSelection) => void;
  /** Dev-only switch for the three compliance states. */
  complianceStatus: ComplianceStatus;
}

/**
 * Maps a nav selection to its page. Swap this for your router — every page
 * takes plain props, so nothing here is load-bearing.
 */
export function SettingsRoutes({
  selection,
  onSelectionChange,
  complianceStatus,
}: SettingsRoutesProps) {
  switch (selection.id) {
    case 'organization':
      return (
        <OrganizationPage
          members={memberFixtures}
          onInvite={(values) => console.info('invite', values)}
          onChangeRole={(member) => console.info('change role', member.id)}
          onResendInvite={(member) => console.info('resend invite', member.id)}
          onRemoveMember={(member) => console.info('remove member', member.id)}
        />
      );

    case 'numbers':
      return selection.childId === 'phone-numbers' ? (
        <PhoneNumbersPage
          numbers={complianceStatus === 'approved' ? phoneNumberFixtures : []}
          complianceApproved={complianceStatus === 'approved'}
          complianceSummary={
            complianceStatus === 'approved' ? complianceSummaryFixture : undefined
          }
          available={availableNumberFixtures}
          countries={countryOptions}
          onGoToCompliance={() =>
            onSelectionChange({ id: 'numbers', childId: 'compliance' })
          }
          onBuyNumber={(number) => console.info('buy number', number.id)}
          onViewSubmission={() => console.info('view submission')}
          onReassign={(number) => console.info('reassign', number.id)}
          onViewBilling={(number) => console.info('view billing', number.id)}
          onReleaseNumber={(number) => console.info('release', number.id)}
        />
      ) : (
        <CompliancePage
          submission={complianceFixtures[complianceStatus]}
          businessTypeOptions={businessTypeOptions}
          useCaseOptions={useCaseOptions}
          onUpload={(documentId) => console.info('upload', documentId)}
          onSubmit={(values) => console.info('submit', values)}
          onResubmit={() => console.info('resubmit')}
          onViewDocuments={() => console.info('view documents')}
          onViewSubmission={() => console.info('view submission')}
        />
      );

    case 'connectors':
      return (
        <ConnectorsPage
          connectors={connectorFixtures}
          onConnect={(connector) => console.info('connect', connector.id)}
          onDisconnect={(connector) => console.info('disconnect', connector.id)}
          onLeadFormToggle={(connector, form, enabled) =>
            console.info('lead form', connector.id, form.id, enabled)
          }
        />
      );

    case 'integrations':
      return (
        <IntegrationsPage
          settings={integrationFixture}
          onReconfigureProvider={() => console.info('reconfigure provider')}
          onRevealApiKey={() => console.info('reveal api key')}
          onRetrySync={(numberId) => console.info('retry sync', numberId)}
          onViewAllNumbers={() => onSelectionChange({ id: 'numbers', childId: 'phone-numbers' })}
          onTestWebhook={(url) => console.info('test webhook', url)}
          onSaveWebhook={(url, events) => console.info('save webhook', url, events)}
          onViewDeliveries={() => console.info('view deliveries')}
        />
      );

    case 'notifications':
      return (
        <NotificationsPage
          preferences={notificationFixture}
          onSave={(preferences) => console.info('save preferences', preferences)}
          onDiscard={() => console.info('discard preferences')}
        />
      );

    case 'profile':
    default:
      return (
        <ProfilePage
          profile={profileFixture}
          activeSectionId={(selection.childId as ProfileSectionId | undefined) ?? undefined}
          onActiveSectionChange={(childId) => onSelectionChange({ id: 'profile', childId })}
          onChangePhoto={(file) => console.info('change photo', file.name)}
          onRemovePhoto={() => console.info('remove photo')}
          onChangePassword={() => console.info('change password')}
          onUploadLogo={(file) => console.info('upload logo', file.name)}
          onSave={(values) => console.info('save profile', values)}
          onDiscard={() => console.info('discard profile')}
        />
      );
  }
}
