# Automitra — Call History (React + TypeScript)

React implementation of the `Calls.dc.html` design handoff: the Call History table
(Frame 1) and the Call Detail drawer (Frame 2), built as reusable components on the
Automitra design system tokens.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run typecheck
```

No runtime dependencies beyond React — every icon, control and layout piece is local.

## Structure

```
src/
  styles/
    tokens.css              design system tokens, ported from _ds/tokens/*.css
    global.css              @font-face (Mucho Sans), reset, keyframes
  components/
    icons/                  Icon base + every glyph in the mockup, as components
    ui/                     design-system primitives (see below)
    layout/                 AppShell, Sidebar, Topbar, PageHeader, BrowserChrome
  features/calls/           the Call History screen
  utils/format.ts           duration, date-time and currency formatting
public/fonts/               Mucho Sans OTFs, copied from the handoff bundle
```

### Primitives — `components/ui`

| Component | Notes |
| --- | --- |
| `Button` | `primary` (near-black pill CTA) / `secondary`; `md` 38px, `sm` 36px |
| `IconButton` | `sm` 30 / `md` 34 / `lg` 38, optional border and unread dot |
| `Card` | white surface, hairline border, 16px radius, optional uppercase eyebrow |
| `StatCard`, `StatCardGrid` | the KPI row |
| `StatusPill` | `solid` / `muted` / `outline`; icon or pulsing dot |
| `SearchInput`, `Select` | 40px controls; `Select` wraps a native `<select>` |
| `DataTable` | generic CSS-grid table with per-column tracks, selection, sticky header |
| `Pagination` | `1 2 3 … 29` windowing via `getPageItems` |
| `Drawer`, `DrawerSection`, `DrawerDivider` | portalled right panel, Esc + scrim close, focus restore |
| `DetailField`, `DetailGrid` | the read-only two-column field block |
| `AudioPlayer` | real `<audio>` playback, seek and mute |
| `Avatar`, `Transcript` | initials avatar; speaker/utterance list |

Everything is generic — `DataTable` takes `DataTableColumn<T>[]`, so nothing in
`components/` knows about calls.

### Feature — `features/calls`

- `CallHistoryPage` — fully controlled composition of the whole screen.
- `CallsTable` — the eight column definitions, `Call`-typed.
- `CallFilters`, `CallDetailDrawer`, `CallStatusPill`.
- `useCallHistory` — client-side search, status filter, pagination, selection.
- `types.ts` — `Call`, `CallStatus`, `CallStats`, …
- `mockCalls.ts` — demo data (the mockup's seven rows, plus a generated tail).

`CallHistoryPage` holds no state, so a server-paginated deployment swaps
`useCallHistory` for its own data source and passes the same props.

```tsx
const calls = useCallHistory({ calls: MOCK_CALLS, pageSize: 10 });

<CallHistoryPage
  calls={calls.calls}
  stats={calls.stats}
  search={calls.search}
  onSearchChange={calls.setSearch}
  /* …status, page, selection… */
/>;
```

`CallStatusPill` maps status to presentation in one table (`STATUS_PRESENTATION`),
so adding a status is a single entry rather than a change at each call site.

## Notes on the design

**Typography.** The mockup restricts Mucho Sans to latin letters via `unicode-range`,
so digits and punctuation fall through to the system grotesk. That rule is reproduced
in `global.css` — dropping it visibly changes the number-dense table.

**Colour.** Only the tokens from the handoff are used. The `--am-*` block in
`tokens.css` names the extra ramp steps the mockup relies on that the base token set
does not define (`#A6A6A2`, `#5F5F5C`, `#B5B5B1`, `#F7F7F6`, the scrim).

**Browser chrome.** `BrowserChrome` reproduces the mockup's window frame (dots,
address bar). It is review scaffolding — the app renders `AppShell` without it.

**Interaction added.** The prototype is static; search, status filtering, pagination,
row selection, drawer open/close, sidebar group collapse and audio playback are all
live here. Rows are keyboard-focusable and activate on Enter/Space; the drawer traps
nothing but restores focus and closes on Escape.

## Two places the mockup was internally inconsistent

1. **WhatsApp state on row 1.** The table marks `+971 50 412 8830` as
   "WhatsApp follow-up sent" (filled icon), but the drawer for that same call shows
   "No post-call WhatsApp trigger yet / Not Triggered". Both now derive from one
   `call.whatsApp` field, so they cannot disagree; the demo record keeps the table's
   `sent` state and shows matching drawer copy.

2. **Page size.** The footer reads "Showing 1 to 7 of 282 calls" while the pager ends
   at page 29 — 282 across 29 pages is 10 per page, not 7. The seven visible rows
   look like an artifact of the 990px frame height. The demo uses `pageSize: 10`,
   which makes the "… 29" pager correct; the summary therefore reads "Showing 1 to 10
   of 282 calls". Pass a different `pageSize` if 7 was intended — the pager count
   follows automatically.

The KPI figures in the design (282 total, 203 completed, 6 active, 0:41 average) are
not hardcoded — `computeCallStats` derives them, and the demo dataset is built so
they come out at exactly those values.
