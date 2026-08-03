import { useState } from 'react';
import { AppShell, AppSidebar, SettingsLayout, SettingsNav, Topbar } from '@/components/layout';
import type { Crumb } from '@/components/layout';
import { appNavItems, settingsNavItems } from '@/features/settings/navigation';
import { SettingsRoutes, type SettingsSelection } from '@/features/settings/SettingsRoutes';
import type { ComplianceStatus } from '@/features/settings/numbers';
import { StatePreview } from '@/dev/StatePreview';

const CURRENT_USER = { name: 'Rhea Menon', initials: 'RM' };

/** Settings → <section> → <sub-item>, resolved from the nav config. */
function breadcrumbsFor(selection: SettingsSelection): Crumb[] {
  const section = settingsNavItems.find((item) => item.id === selection.id);
  const child = section?.children?.find((item) => item.id === selection.childId);

  return [
    { label: 'Settings' },
    ...(section ? [{ label: section.label }] : []),
    ...(child ? [{ label: child.label }] : []),
  ];
}

export function App() {
  // Swap these two for your router + data layer.
  const [status, setStatus] = useState<ComplianceStatus>('rejected');
  const [selection, setSelection] = useState<SettingsSelection>({
    id: 'numbers',
    childId: 'compliance',
  });

  return (
    <>
      <AppShell
        sidebar={<AppSidebar items={appNavItems} activeId="settings" user={CURRENT_USER} />}
        topbar={
          <Topbar
            breadcrumbs={breadcrumbsFor(selection)}
            user={CURRENT_USER}
            onSearch={() => {}}
            onNotifications={() => {}}
          />
        }
      >
        <SettingsLayout
          nav={
            <SettingsNav
              items={settingsNavItems}
              activeId={selection.id}
              activeChildId={selection.childId}
              onSelect={(id, childId) => setSelection({ id, childId })}
            />
          }
        >
          <SettingsRoutes
            selection={selection}
            onSelectionChange={setSelection}
            complianceStatus={status}
          />
        </SettingsLayout>
      </AppShell>

      <StatePreview value={status} onChange={setStatus} />
    </>
  );
}
