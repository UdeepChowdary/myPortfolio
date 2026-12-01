# Design System — Editorial Redline

The visual language is a black-and-white editorial layout interrupted by one signal colour. It is deliberately flat: hairline borders, square corners, mono metadata, oversized display type.

## Colour tokens

Defined in `src/index.css`. Every component must use these; no hard-coded hex values in component CSS.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#080808` | `#F7F7F4` | Page background |
| `--surface` | `#101010` | `#FFFFFF` | Cards, inputs, panels |
| `--surface-2` | `#171717` | `#EEEEEA` | Secondary fills, image placeholders |
| `--text` | `#F4F4F0` | `#101010` | Primary text |
| `--text-muted` | `#929292` | `#666666` | Secondary text, metadata |
| `--red` | `#FF2B2B` | `#D71920` | Accent, active state, focus ring |
| `--red-dark` | `#B91C1C` | `#A50F15` | Hover/pressed accent |
| `--border` | `#292929` | `#D7D7D2` | Hairlines, dividers, outlines |

Semantic aliases `--text-primary` / `--text-secondary` map to `--text` / `--text-muted`.

Geometry: `--radius-sm: 2px`, `--radius-md: 6px`. There are no pills and no 20px+ radii.

The theme is stored in `localStorage` under `theme` and applied as `data-theme` on `<html>` before React mounts (inline script in `index.html`). All toggles read the shared `useTheme()` hook so they never drift.

## Typography

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display | Syne | 700, 800 | Uppercase, tight tracking (`-0.02em`), line-height ≤ 1 |
| Body | Instrument Sans | 400, 500 | 1.6 line-height |
| Mono | IBM Plex Mono | 400, 500 | Labels, metadata, buttons, terminal |

Loaded once in `index.html`. Do not add families without removing an existing one.

## Layout

- `.container` — max 1400px, 2rem gutters.
- `.grid-12` — 12 columns desktop, 6 columns ≤1099px, single column ≤767px.
- Sections use `.section-header` (number, title, expanding rule) and are numbered 01–08.
- Vertical rhythm is generous: sections run 6–12rem of padding; cards use hairline borders rather than shadows.

## Components

- `.btn` / `.btn-primary` / `.btn-outline` — 2px radius, mono uppercase label, 0.875rem.
- Section headers, rules, tags — all hairline `--border`.
- Cards: no radius, 1px border, hard offset shadow only where stacking needs depth.
- Utilities: `.text-red`, `.gradient-text`, `.glass-panel`, `.pulse-dot`, `.sr-only`, `.skip-link`.

## Motion

- Framer Motion for entrance and layout animation; Lenis for smooth scroll (disabled under `prefers-reduced-motion`).
- Motion must communicate hierarchy or state. No looping decorative animation on content.
- Durations 0.2–0.8s; spring transitions for layout indicators.
- Background canvas effects (NeuralXRay, Matrix rain) pause when the tab is hidden and are skipped for reduced motion and touch-only devices.

## Accessibility

- Visible focus ring: 2px `--red`, 3px offset, on every interactive element.
- Dialogs: `role="dialog"`, `aria-modal`, labelled by their heading, Escape to close, focus trapped and restored, background scroll locked.
- Mobile menu: `aria-controls`, `aria-expanded`, Escape and backdrop close, scroll lock.
- All images have meaningful `alt`; decorative layers are `aria-hidden`.
- Colour is never the only signal (active nav also uses weight/underline via the indicator).

## Image rules

- Project art and portraits ship as WebP at 1400px (projects) / 900px (portraits).
- Always provide intrinsic `width`/`height`; hero art uses `fetchPriority="high"`, everything below the fold is lazy.
- Light/dark variants are mounted conditionally, never both.
