# Create Agent — React implementation

React + TypeScript implementation of the Claude Design handoff bundle, built as
reusable components. Every screen in `create-agent-modal-design/project/` is
implemented and wired into one working flow.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
```

## The journey

```
AgentsPage  ──"Create agent"──▶  CreateAgentModal
                                      │
        ┌─────────────────────────────┼──────────────────────────┐
        │ Manual setup                │ Use a template           │ AI-assisted
        ▼                             ▼                          ▼
   AgentConfigPage            TemplatePickerPage           AgentConfigPage
   (Agent tab)                (step 1 of 2)  ──pick──▶     (Agent tab, Context
        │                                                   is the prompt field)
        ▼
   rail: Agent · Voice · Developer settings ▸
         Prompts & messages · LLM · Audio · Engine · Call & inbound · Tools & analytics
        │
        └──"Create agent"──▶ back to AgentsPage with the new agent prepended
```

All eight config panels read and write **one shared draft** (`useAgentDraft`), so
typing a name updates the live-preview card, picking a voice fills the Audio
tab's read-only Voice row, and switching the model updates the preview. Picking a
template pre-fills the draft's name and context.

## Layout

```
src/
  styles/           tokens.css (1:1 with the bundle's _ds tokens), fonts.css, global.css
  components/       design-system primitives — no product knowledge
    AppShell/         sidebar + canvas
    Badge/            outline status chip, soft marker chip
    Button/           primary | secondary | ghost | icon
    Card/             white surface, hairline border, 16px radius (+ CardDivider)
    Field/            Field, TextInput, TextArea, SelectField, LockedValue
    Icon/             the hand-drawn SVGs from the modal + template screens
    Modal/            scrim, portal, Escape, focus trap, scroll lock
    OptionCard/       icon disc + title/description + chip + chevron (+ list)
    PageHeader/       title, meta line, right-aligned actions
    ProgressBar/      4px step meter
    Section/          bordered subsection, SectionTeaser, Eyebrow, Rule
    SegmentedControl/ Outbound | Inbound | Webcall
    Sidebar/          Sidebar, SidebarBrand, SidebarItem
    Slider/           painted track + real <input type=range>
    Toggle/           Toggle + ToggleField (cell | row | pill layouts)
  features/
    agents/           AgentsPage, AgentCard/AgentGrid, CreateAgentModal, sample data
    create-agent/     draft.ts (shared state), CreateAgentLayout, ConfigRail,
                      LivePreview, AgentConfigPage, TemplatePickerPage,
                      templates.data.tsx, tabs/ (8 panels)
  hooks/            useFocusTrap, useLockBodyScroll
```

`src/index.ts` re-exports everything if you consume this as a package.

## Usage

Drop the whole flow in:

```tsx
import { AgentsPage } from '@/features/agents';
<AgentsPage agents={agents} onCreateAgent={(method) => route(method)} />
```

Or drive the config screen yourself — the draft lives outside it, so you own
persistence:

```tsx
const controller = useAgentDraft({ name: 'Sarah — sales assistant' });

<AgentConfigPage
  controller={controller}
  initialTab="llm"
  onCreate={() => api.createAgent(controller.draft)}
  onSaveDraft={() => api.saveDraft(controller.draft)}
  onBack={() => router.back()}
/>;
```

The modal alone, with your own options:

```tsx
<CreateAgentModal
  open={open}
  onClose={close}
  onSelect={(id) => start(id)}
  options={[
    { id: 'manual', icon: <GridIcon size={18} />, title: 'Manual setup',
      description: 'Build your agent from scratch, section by section.' },
    { id: 'import', icon: <TemplateIcon size={18} />, title: 'Import config',
      description: 'Upload an existing agent definition.', badge: 'New' },
  ]}
/>
```

## Fidelity notes

Values are taken verbatim from the prototypes, including the off-scale sizes they
use (14.5px / 13.5px / 12.5px / 11.5px / 10.5px type, 34px avatar, 38px voice
disc, 40px icon disc, 12px option-card radius, 220px config rail, 280px preview
column). Colors, radii, shadows and spacing route through the token file; the
values the designs use that the base token set doesn't name — `#FAFAF9`/`#FBFBFA`
hover surfaces, `#C9C9C5` hover border, `#EAEAE8` slider rail, `#E4E4E1` toggle
off-state, the 12px option radius, and the modal shadow/scrim — are appended at
the bottom of `tokens.css` or kept local to the component that needs them.

**Font patch (important):** the supplied Mucho Sans OTFs have no glyphs for
punctuation, symbols, or the digit 4, so `you'd` renders as `you±d`. The
prototypes work around this with a `MuchoPatch` `@font-face` that maps only those
codepoints to a system font, listed first in the stack. That patch is ported in
`styles/fonts.css` — don't remove it unless the font files get fixed.

Deliberate departures from the static prototypes, all additive:

- **Interaction the mocks can't express** — Escape and scrim-click close, focus
  trap, focus restore, scroll lock, `role="dialog"` wired to title/description;
  working sliders, toggles, tab switching, collapsible sections, voice
  play/pause, template filtering, FAQ and variable add/remove, and the Inbound
  settings section expanding into its full form.
- **Semantics** — option rows, nav items, toggles, and sliders render as real
  `<button>` / `<input type="range">` / `role="switch"` elements (the prototypes
  use `<div>`s), so keyboard and screen-reader use works.
- **Focus ring** — the brief specifies no focus state; a near-black
  `:focus-visible` ring is added in `global.css` because the screens are
  otherwise unusable by keyboard. Restyle it there if you'd rather it differ.
- **Responsiveness** — the prototypes are a fixed 1440x810 canvas. The agent grid
  drops to two columns under 1100px and one under 720px, the 280px preview column
  hides under 1180px, and the Call & inbound duration grid halves under 1320px.
- **Motion** — 160ms fade/rise on modal entry, matching the transition timing
  already on the option cards, and disabled under `prefers-reduced-motion`.
- **Icons** — the config screens call for Lucide by name, so `lucide-react` is a
  dependency (MIT, the icon set the design system already specifies). The custom
  SVGs drawn inline in the modal and template screens are kept as hand-written
  components in `components/Icon`.
- **Select menus** — the designs draw selects as static rows with a chevron and
  never show an open menu, so `SelectField` renders that row as a button and the
  demo cycles through sample values on click. Wire it to your own popover.
- **Sample data** — voice list, templates, FAQs, guardrails, and default slider
  values are lifted from the prototypes and live in `*.data.*` files / `draft.ts`.

The prototypes' `browser-window.jsx` Chrome frame is presentation chrome for the
design canvas only and is intentionally not ported.

## Gaps worth your call

- **AI-assisted has no design.** The bundle has no screen for it, so it currently
  routes to the config shell's Agent tab, whose *Context* field is literally
  "describe what this agent should do". If you want a dedicated single-prompt
  screen, that's a new design.
- **Routing is internal state**, not a router. The designs show real URLs
  (`/agents`, `/agents/new/templates`, `/agents/new/llm`); swap the `Route` union
  in `App.tsx` for your router when you integrate.
- **Three collapsed teasers are inert.** "Buffering" (Audio), "Response latency"
  (Engine), and "User online detection" (Call & inbound) appear only collapsed in
  the designs, so `SectionTeaser` renders the row and fires `onClick` — there's no
  expanded content designed for them yet. **Inbound settings is not one of them**:
  `Call and Inbound Tab Scrolled` designs its expanded state, so it's a real
  collapse/expand section (click the row to open it).
- **The "Rail — developer settings expanded" specimen** in `Agent Config Shell v2`
  is a second static view of the rail rather than its own screen; it's now a live
  state of `ConfigRail`.
