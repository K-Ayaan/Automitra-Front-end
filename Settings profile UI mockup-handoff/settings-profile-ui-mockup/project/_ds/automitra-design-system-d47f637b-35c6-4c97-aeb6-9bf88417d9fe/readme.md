# Automitra Design System

## Overview

Automitra is a B2B SaaS product for AI-driven outbound/inbound calling and CRM data sync — the palette language ("call outcome", "sync status") points to a voice-agent / call-intelligence platform used by revenue teams. No codebase, Figma file, or existing brand assets were attached to this project; this design system was authored **from scratch** against the brand brief supplied directly by the user (color palette, shape/typography rules, and tone). Treat every visual and component decision below as a first draft to react to, not a recovered spec.

**Sources provided:** none (no Figma link, GitHub repo, or codebase path was attached). The brief below is the only source of truth:

> Page/canvas #F4F4F3, sidebar/card #FFFFFF, hairline border #E8E8E6, primary text #171717, muted text #8A8A87, one strong fill color (near-black) for primary buttons only, no-color active states (light gray pill), functional-only status colors (green/red/amber), strictly monochrome charts, mucho sans, 16px card radius / 8px control radius, soft shadows, 1.5px line icons, no dark mode.

If a Figma file, repo, or additional brand material becomes available, reattach it and this system should be rebuilt/reconciled against that ground truth rather than the assumptions here.

## Content fundamentals

No product copy was supplied, so tone is inferred from the visual brief (calm, restrained, data-forward) rather than transcribed from real UI strings. Treat this section as a placeholder convention until real copy is provided.

- **Voice:** plain, operational, low-hype. Describes what happened, not how impressive it is — "Call completed", "Sync failed — retry", "3 leads updated", not "Amazing! Your sync is complete!"
- **Person:** second person for guidance and empty states ("Connect your CRM to start syncing calls"); first person plural sparingly for system-level statements ("We couldn't reach the server").
- **Casing:** sentence case everywhere — nav labels, buttons, headers, table columns. No title case, no ALL CAPS except small status chips where uppercase + letter-spacing reads as a system tag (e.g. "SYNCED").
- **Punctuation:** no exclamation points. Periods omitted in UI microcopy (labels, buttons, table cells); full sentences in body/help text take periods.
- **Numbers/data:** precise and literal — "42 calls today", "98% synced" — never rounded language like "dozens" or "most".
- **Emoji:** none. The brand has no emoji in any surface.
- **Errors:** state the fact and the fix in one line: "Call failed — no answer. Retrying in 2 hours."

## Visual foundations

- **Color:** near-monochrome. #F4F4F3 page canvas, pure white cards/sidebar, #E8E8E6 hairline borders. Near-black #171717 is the *only* strong fill in the UI — reserved for the primary CTA. There is no secondary brand color and no gradients anywhere. Status colors (green/red/amber) are strictly functional: they mark call outcomes and sync states, never used decoratively or as accents on chrome/nav.
- **Active states:** no color accent. Selected nav/tab = a light-gray pill (#F0F0EE) or a white card lifted with a soft shadow, with bold near-black text. No colored borders or fills on "selected".
- **Type:** a single grotesk sans family — **Mucho Sans**, the brand's real uploaded font (weights: thin, light, regular, bold, heavy, black, plus italics) — across every size. Display sizes are restrained (32px), not oversized marketing type; this is a working data product, not a landing page.
- **Shape:** 16px radius on cards and modals, 8px on buttons/inputs/pills. Consistent — never mix a sharper or rounder radius on the same size of element.
- **Shadow:** soft, low-opacity, close-in shadows only (`--shadow-sm`, `--shadow-card`) — never a heavy drop shadow or hard-edged box shadow. Elevation communicates hierarchy quietly (a lifted active tab, a modal), not decoration.
- **Borders:** hairline (#E8E8E6, \~1px) is the default separator between cards/rows; borders are structural, not colorful.
- **Backgrounds/imagery:** no photography, illustration, texture, or pattern anywhere in the system — this is a pure data-product UI. No full-bleed imagery, no hand-drawn illustration style. If marketing imagery is needed later, ask; none is assumed here.
- **Transparency/blur:** none observed/assumed in the brief; modals use a plain scrim, not blur.
- **Animation:** not specified in the brief. Default to minimal, fast (150–200ms) opacity/transform fades on menus, tooltips, and modal entry; no bounce/spring easing — keep it as understated as the rest of the system.
- **Hover/press:** hover = subtle background shift toward `--surface-active` (#F0F0EE) on rows/nav items, or a slight darken (not lighten) on the near-black primary button; press = a slightly deeper shade, no scale/shrink effects.
- **Charts:** strictly monochrome — black line, black/gray/light-gray bar and donut segments on a single hue ramp (`--chart-1..4`). No categorical rainbow palettes ever.
- **Layout:** left sidebar (white, hairline right border) + content canvas (#F4F4F3) is the base product shell; cards float on the canvas with 16px radius and hairline borders.

## Iconography

No icon assets or icon-font were provided. Substituting **Lucide** (CDN, MIT-licensed) as the closest match to "1.5px line icons, consistent weight, no filled icons" — Lucide's stroke width is tunable to 1.5 and its default style is already outline-only. Do not mix in filled icons or emoji. No unicode-character icons. See `assets/README.md` for usage notes and the CDN script tag to include.

**Fonts:** Mucho Sans OTF files (thin/light/regular/bold/heavy/black + italics) were supplied by the user and are wired as `@font-face` in `tokens/fonts.css`, self-hosted from `fonts/`. `--font-mono` still has no source (Roboto Mono, system fallback).

## Intentional additions

No component source (Figma/codebase) was provided, so this system authors the standard primitive set a product like this needs: Button, Input, Select, Checkbox, Switch, Badge/StatusPill, Tag, Card, Tabs, Dialog, Toast, Tooltip, Table, and a Sidebar nav shell. Sized and named for a calling/CRM-sync product specifically (e.g. `StatusPill` doubles as the call-outcome / sync-status chip called out in the brief).

## Index

- `styles.css` — root stylesheet, import this one file.
- `tokens/` — colors, typography, spacing, shape (radius/shadow) custom properties, fonts (Mucho Sans @font-face).
- `fonts/` — Mucho Sans OTF files (brand-supplied).
- `assets/` — iconography usage notes (no logo supplied — brand name renders in type wherever a mark would go).
- `guidelines/` — foundation specimen cards (Design System tab: Colors, Type, Spacing, Shape groups).
- `components/core/` — Button, Input, Select, Checkbox, Switch, Badge, Tag, Card, Tabs, Dialog, Toast, Tooltip, Table, Sidebar.
- `ui_kits/dashboard/` — Automitra call/sync dashboard recreation (sidebar nav, call log table, sync status, live call detail).
- `SKILL.md` — Claude Code-compatible skill file for using this system outside this project.

## Caveats

No logo was supplied — the brand name is rendered in type wherever a mark belongs. No real product copy or real icon assets were supplied — both remain flagged substitutions (tone inferred; Lucide icons). Brand fonts (Mucho Sans) were later supplied and are now wired as real `@font-face` files; `--font-mono` (Roboto Mono) still has no uploaded file or CDN source and falls back to system mono fonts.
