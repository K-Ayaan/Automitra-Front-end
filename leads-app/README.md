# Automitra — Leads (React + TypeScript)

Implementation of `final-leads/project/Leads.dc.html` from the Claude Design handoff bundle.
The HTML prototype's visual output is reproduced 1:1; its internal structure (the `sc-for` /
`sc-if` template runtime) is not — everything is componentised instead.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production bundle
```

## Layout

```
src/
  styles/          design tokens, copied verbatim from the bundle's _ds/
  lib/             cx() class-name helper
  components/      the reusable, product-agnostic layer  →  import from '@/components'
  features/leads/  the Leads screen, built out of those components
```

Nothing in `components/` imports from `features/`. Every component takes its data as props,
uses design tokens only (no hard-coded hex outside `styles/tokens/colors.css`), and ships its
styles in a co-located CSS module.

## Component layer

| Component | Notes |
| --- | --- |
| `AppShell` | Sidebar + top bar + padded canvas column (`maxWidth`, default 1400) |
| `Sidebar` | Collapsible nav groups, driven by a `NavGroup[]` |
| `TopBar` | Command-search entry point, notifications, user avatar |
| `PageHeader` | Title, description, right-aligned action buttons |
| `Card` | 16px radius, hairline border, soft shadow. `flush` clips full-bleed content |
| `Button` / `IconButton` | `primary`/`secondary`; icon buttons in `outline`/`ghost`/`cta` |
| `Badge` | Status pill — `neutral`/`solid`/`muted` + functional `success`/`error`/`warning` |
| `Avatar` | Initials circle, derives initials from a name |
| `Checkbox` | Real `<input type="checkbox">` behind the 16px box |
| `TextField` | Bordered input with an optional leading icon, `sm`/`md` |
| `FilterPill` | Dropdown trigger (`Status: All`) — opening the menu is the caller's job |
| `SegmentedControl` | `pill` (view switcher) and `block` (stage picker) variants |
| `DataTable<T>` | CSS-grid table with typed column defs — see below |
| `StatCard` / `StatGrid` | KPI tile with optional trend delta |
| `Pagination` | Windowed page numbers + prev/next, with a summary caption |
| `EmptyState` | Icon, title, description, action inside a card |
| `Drawer` + `DrawerSection`/`DrawerRow` | Right-hand detail panel (portal, scrim, Escape to close) |
| `Timeline` | Dot-and-rail activity feed |
| `Icon` / `ChannelIcon` | 1.5px outline set; `ChannelIcon` holds the coloured brand marks |

### `DataTable`

Columns are data, so the same table renders any row type:

```tsx
const columns: Column<Lead>[] = [
  { id: 'name', header: 'Name', width: '1.6fr', layout: 'stack', cellStyle: { gap: 2 },
    render: (lead) => <>…</> },
  { id: 'actions', header: 'Actions', width: '0.8fr', align: 'right', render: … },
];

<Card flush>
  <DataTable columns={columns} rows={leads} rowKey={(l) => l.id} onRowClick={open} />
</Card>
```

`width` values become the shared `grid-template-columns` track list, so header and body cells
stay aligned. Rows are keyboard-activatable; controls inside a row stop propagation.

## Leads feature

`useLeads()` owns list state (search, row selection, open record, stage edits) and takes its
rows as an option — point it at the API and nothing else changes:

```tsx
const { visibleLeads, search, setSearch, selectedLead, selectLead, setStage } =
  useLeads({ leads: await fetchLeads() });
```

`<LeadsPage />` composes the screen. It keeps the prototype's preview switcher
(Table / Drawer / Empty state); pass `showViewSwitcher={false}` to drop it in production.

## Deviations from the prototype, and why

- **Semantics/a11y.** Clickable `div`s became `button`s, the row checkbox is a real
  `<input>`, the drawer is a `role="dialog"` portal that closes on Escape, and rows are
  focusable. Visual output is unchanged.
- **Hover/focus states.** The prototype only defines a row hover. Buttons, nav items, pills
  and pagination got the hover treatment the design system's brief specifies (shift toward
  `--surface-active`, primary fill darkens) plus focus-visible outlines.
- **Pagination is real.** The prototype hardcodes `1…5` with a fixed caption; here the window
  is computed from `page`/`pageCount` and the caption from the visible range. With the sample
  data (10 rows, 1,204 total) the first page renders identically.
- **Row selection works.** The checkbox column was decorative in the prototype.

## Not in the bundle

Only `Leads.dc.html` and the design tokens shipped. The nav's other destinations (Dashboard,
Calls, Contacts, Pipeline, Connectors, Sync Settings), the Filter/Export actions, the
"Ask Automitra" search, notifications, and the filter pills' menus have no designs — they are
wired as callbacks with no target. `--font-mono` still has no font file, per the DS readme.
