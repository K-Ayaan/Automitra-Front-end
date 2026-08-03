# Automitra Settings UI

React + TypeScript implementation of the Claude Design handoff in
`../settings-profile-ui-mockup/`. All seven prototypes are built, and the
settings nav routes between them.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run typecheck
```

## What's implemented

| Prototype | Page | Notes |
| --- | --- | --- |
| Settings Profile | `ProfilePage` | Four cards in one scroll; the sub-nav is a scroll-spy |
| Settings Organization | `OrganizationPage` | Member table + `InviteMemberDialog` |
| Settings Numbers Compliance | `CompliancePage` | Not Submitted / Rejected / Approved |
| Settings Numbers Phone Numbers | `PhoneNumbersPage` | Locked / empty / list + `BuyNumberDialog` |
| Settings Connectors | `ConnectorsPage` | Tile grid + connect dialog + `ConnectorManageDrawer` |
| Settings Integrations | `IntegrationsPage` | Provider, number sync, developer webhooks |
| Settings Notifications | `NotificationsPage` | Three switch groups with revealed detail fields |

`SettingsRoutes` maps a nav selection to its page — swap it for your router;
every page takes plain props, so nothing there is load-bearing.

`CompliancePage` picks its state from `submission.status`, so the page has one
entry point. In dev, a small switcher in the bottom-right (`src/dev/`) flips
between the three states; it also drives Phone Numbers between its locked,
empty, and populated states. Delete that folder once real data is wired up.

Some prototype frames are drawn at a smaller canvas scale (1120×630 rather than
1600×900). They're the same designs shown smaller, so everything is implemented
at the canonical 1600×900 scale. Where a frame crops a card with a negative
margin to fit its canvas — the compliance strip on Phone Numbers — the card is
drawn at full height here.

## Structure

```
src/
  styles/          tokens.css (1:1 with the handoff design system), fonts, reset
  lib/cx.ts        class-name join
  components/
    ui/            Button, StatusPill, Badge, Tag, Chip, Switch, StatusDot,
                   Field, TextInput, Select, ReadOnlyField, SectionCard,
                   SettingRow, Table, RowMenu, Modal, Drawer, EmptyState,
                   DocumentRow, UploadButton, Callout, InlineNote, TextLink,
                   Divider, SectionLabel, FieldGrid, Stack, Avatar, Icon
    layout/        AppShell, AppSidebar, Topbar, Breadcrumbs,
                   SettingsLayout, SettingsNav, SettingsPanel
  features/settings/
    navigation.tsx        nav configs for both rails
    SettingsRoutes.tsx    nav selection -> page
    profile/              Profile + scroll-spy + form state
    organization/         members, roles, invite dialog
    numbers/              Compliance and Phone Numbers
    connectors/           tile grid, connect dialog, manage drawer
    integrations/         provider config and webhooks
    notifications/        preference groups
```

Everything under `components/` is design-only: no feature imports, no data
fetching, props in and markup out. Anything Compliance-specific lives in
`features/settings/numbers/`.

## Conventions carried over from the design system

- **Tokens, not hex.** `styles/tokens.css` mirrors the bundle's token files.
  Greys the prototypes used inline but never tokenised (`#FAFAF9`, `#D9D9D5`,
  `#B4B4B0`) are named there rather than repeated in components.
- **Near-black is the only strong fill**, reserved for the primary CTA. Selected
  nav is a light-grey pill (`--surface-active`) — never a colour accent.
- **Status colour is functional only.** All three compliance chips render
  neutral, exactly as designed; `StatusPill` still accepts
  `tone="success | error | warning"` for call-outcome use elsewhere.
- **16px radius on cards, 8px on controls**, soft close-in shadows, 1.5px
  outline icons (no filled icons, no emoji).
- **Sentence case**, no exclamation points, precise numbers.

## Fidelity notes

- Icons are inline SVG in `components/ui/Icon.tsx`, with the exact 24×24 path
  data from the prototypes — no icon dependency.
- Mucho Sans is self-hosted from `public/fonts` (copied from the bundle) and
  wired up in `styles/fonts.css`.
- Inputs are `44px` tall: the prototype sets `height:42px` on a content-box
  element with 1px borders, so 44px is what it renders. `--control-height`
  carries the note.
- The prototypes draw static divs where a real app needs controls. Those are
  real elements here: `<button>` for nav, table row menus and inline actions,
  `<select>` for dropdowns, a real checkbox behind `Switch`, and a labelled file
  input behind `UploadButton`, so every page is keyboard-reachable. Row menus,
  dialogs and the drawer close on Escape and on an outside click.
- The prototypes' rows-of-divs tables render as CSS grid with table ARIA roles,
  so the column templates stay in one place per page (`<Table columns>`).
- `SettingsPanel` takes `bodyVariant="bare"` where a page owns its own body
  padding and scrolling. Overriding those by class alone would be a coin toss:
  both rules are single-class selectors, so bundle order would decide.

## Wiring it to real data

Each feature folder has a `*Data.ts` of fixtures matching the prototype copy —
replace them with your API responses. The components read only the shapes in the
neighbouring `types.ts` and the callbacks their page takes:

| Page | Data | Callbacks |
| --- | --- | --- |
| Profile | `ProfileSettings` | `onSave`, `onDiscard`, `onChangePhoto`, `onRemovePhoto`, `onChangePassword`, `onUploadLogo` |
| Organization | `Member[]` | `onInvite`, `onChangeRole`, `onResendInvite`, `onRemoveMember` |
| Compliance | `ComplianceSubmission` | `onUpload`, `onSubmit`, `onResubmit`, `onViewDocuments`, `onViewSubmission` |
| Phone Numbers | `PhoneNumber[]`, `AvailableNumber[]` | `onBuyNumber`, `onGoToCompliance`, `onReassign`, `onViewBilling`, `onReleaseNumber` |
| Connectors | `Connector[]` | `onConnect`, `onDisconnect`, `onLeadFormToggle` |
| Integrations | `IntegrationSettings` | `onReconfigureProvider`, `onRevealApiKey`, `onRetrySync`, `onTestWebhook`, `onSaveWebhook` |
| Notifications | `NotificationPreferences` | `onSave`, `onDiscard` |

Form state is local to each page (`useProfileForm`, and `useState` elsewhere) —
swap it for your form library. `IntegrationsPage` never holds a raw API key: it
renders `maskedApiKey` until you pass a revealed `apiKey` back in.

## Not built

Every prototype in the bundle is implemented. What the prototypes don't specify
and so isn't here: the Change Password and Change Role flows (both are buttons
that call back), pagination on the member and number tables, and the Recent
Deliveries panel behind the Integrations disclosure.
