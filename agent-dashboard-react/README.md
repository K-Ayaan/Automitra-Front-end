# Automitra — AI Agents dashboard (React + TypeScript)

Implementation of the Claude Design handoff in `../agent-dashboard-final/`. Both frames from
`AI Agents.dc.html` are built:

- **1a** — AI Voice Agents grid with the kebab menu
- **1b** — Agent analytics overlay

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run typecheck
```

## Structure

```
src/
  styles/
    tokens.css              design tokens, copied from the handoff _ds/ folder
    fonts.css               Mucho Sans @font-face (OTFs live in public/fonts)
    global.css              reset + base
  components/
    index.ts                public barrel — import everything from here
    icons/                  every SVG from the prototype, one outline family
    primitives/             Avatar, Button, Divider, IconButton, Menu, Modal,
                            SearchField, StatusDot/StatusPill, TooltipChip
    layout/                 AppShell, Sidebar, Topbar, PageHeader
    data/                   DataTable, LineChart, StatCard/StatGrid
    agents/                 AgentCard, AgentGrid, AgentConfigPanel,
                            AgentAnalyticsModal
  data/                     fixture agents + navigation
  hooks/useDismissable.ts   outside-click / Escape for transient surfaces
  pages/AgentsPage.tsx      composes the whole screen
  types.ts                  Agent, CallRecord, status unions + label/tone maps
```

Three layers, deliberately: **primitives** know nothing about agents,
**data** components are generic display, and **agents/** is the only
domain-aware layer. Styling is plain CSS files co-located with each component,
driving off the token custom properties — no CSS-in-JS, no utility framework,
so the design system stays the single source of truth for colour and shape.

## Fidelity notes

Everything below matched the prototype's literal values rather than the nearest
token, since the prototype uses half-pixel type sizes the base token set doesn't
name (13.5px nav, 12.5px meta, 10.5px eyebrow). Those are added to `tokens.css`
under "component scale".

- **Chart.** The prototype's polyline is hand-placed, and its 0 gridline sits at
  y=170 rather than the y=184 its own linear scale implies. `LineChart` models
  that explicitly: the scale is linear (1.05px per call), and the zero rule is a
  separate `axisY` anchor. Reconstructing the series as whole call counts puts
  every vertex within 0.5px of the original.
- **Menu weights.** "Delete" renders at weight 800 as drawn, not in the status
  red the design system reserves for functional colour.
- **Browser chrome.** `browser-window.jsx` is Claude Design's mockup frame, not
  product UI, so it isn't reproduced — the app fills the viewport.

## Behaviour added beyond the static frames

The prototype is a still, so a few states had to be given real interaction:

- The kebab menu is controlled from the page, so only one card's menu can be
  open; it closes on outside click and Escape.
- The "Call" chip on the third card is a hover tooltip. It now shows on
  hover/focus of the call button. Pass `callHintPinned` to hold it open, or
  `callHint={null}` to remove it.
- The analytics overlay opens by clicking any agent card, traps body scroll, and
  closes on scrim click or Escape.
- Sidebar section chevrons collapse their groups.
- The topbar search filters the grid by agent name or voice.

`src/data/agents.ts` is fixture data. Only "Sarah — Fankari House" has a real
analytics payload in the design; the others reuse it so every card can open the
overlay.
