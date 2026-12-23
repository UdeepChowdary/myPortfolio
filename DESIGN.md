# Design System: Udeep Chowdary Portfolio

## 1. Visual Theme & Atmosphere
A calibrated **Spatial Obsidian & Swiss Architectural** engineering portfolio (`DESIGN_VARIANCE: 7`, `MOTION_INTENSITY: 6`, `VISUAL_DENSITY: 4`). The interface pairs deep, tactile zinc-obsidian dark space (with a warm architectural paper light theme) against sharp hairline `1px` compartments, unclipped modern Neo-Grotesque headlines, monospace telemetry labels, and restrained spatial depth that never competes with readable copy.

## 2. Color Palette & Roles

### Dark Substrate — Spatial Obsidian (Default)
- **Obsidian Void** (`#0B0B0D`) — Primary page canvas (pure `#000000` prohibited)
- **Carbon Panel** (`#131316`) — Elevated surface cards, docks, modal headers, and topbars
- **Slate Surface** (`#1A1A1E`) — Subtle hover surfaces and secondary interactive containers
- **Warm Ink** (`#EDEDEA`) — Primary headlines and high-contrast foreground text
- **Muted Zinc** (`#96969E`) — Body copy descriptions, secondary links, and calm metadata
- **Hairline Zinc** (`#26262A`) — Crisp `1px` grid dividers and structural container strokes
- **Calibrated Crimson** (`#E12D2D`) — Single accent color (< 80% effective luminance/saturation) for primary CTAs, active nav underline, status indicator squares, and key technical metrics (`#B91C1C` darkened press/hover state)

### Light Substrate — Swiss Paper
- **Archival Paper** (`#F7F7F4`) — Primary matte canvas background
- **Warm Stone** (`#EFECE6`) — Surface cards and subtle panel backdrops
- **Sandstone Hover** (`#E5E1D8`) — Secondary interactive state fill
- **Charcoal Ink** (`#141416`) — Primary display and high-contrast body text
- **Graphite Gray** (`#57575E`) — Descriptions, captions, and secondary labels
- **Paper Rule** (`#CBC7BE`) — Crisp `1px` grid rules and panel borders
- **Signal Crimson** (`#D62424`) — Single light-mode accent (`#A50F15` darkened hover state)

## 3. Typography Rules
- **Hero & Section Display:** `Syne` (Weights `700`, `800`) — Signature uppercase architectural display type across the navbar mark (`UDEEP.`), stacked Hero name, section titles (`02 SELECTED WORK` through `08 CONTACT`), and contact statement
- **Body:** `Instrument Sans` (Weights `400`, `500`) — Relaxed `1.6` line-height, `65ch` max-width for effortless reading
- **Mono Telemetry:** `IBM Plex Mono` (Weights `400`, `500`) — Exclusively used for eyebrows, unit indices, timestamps, badges, and keyboard shortcuts
- **Banned:** `Inter`, generic system defaults, serif fonts in technical panels, mixed serif/sans headline gimmicks, and oversized uncontained headings that clip horizontally

## 4. Component Stylings
- **Buttons:** Sharp `0px` architectural corners across all surfaces (`Shape Consistency Lock`). Flat fill (`#E12D2D` dark / `#D62424` light) for primary CTAs; zero neon/outer glow shadows. Hairline bordered fill for secondary controls. Tactile press feedback (`translateY(-1px) scale(0.985)`) on active state, minimum `44px` hit target height for interactive controls.
- **Cards & Compartments:** Single clean `1px` hairline structural grids (`gap: 1px` with contrasting parent border color) or quiet editorial negative space — never heavy blurred shadows or nested box clutter.
- **Inputs & Modals:** Label above input, helper/error text inline below input, consistent focus ring (`2px solid var(--red)` with `3px` offset).
- **Loaders & Progress:** Thin deterministic progress bars, horizontal autoscroll tracks with pause controls (`>= 44px` targets), and interactive keyboard triggers (`Cmd/Ctrl + K`). No spinning circular throbbers.

## 5. Layout Principles
- **Sequential Information Flow (AIDA):** Strictly ordered sections matching top-bar navigation: `Hero` → `02 Selected Work` → `03 Approach` → `04 About` → `05 Capabilities` → `06 Journey` → `07 GitHub Heatmap` → `08 Contact` → `Footer`.
- **Full-Viewport Hero:** `min-height: 100dvh` asymmetric grid (`1.1fr / 0.9fr`), crisp status eyebrow, balanced display headline, subtle studio portrait depth with feathered edge masking, and single slim bottom-left highlight dock.
- **Containment & Spatial Zones:** `1400px` centered `.container` (`padding: 0 2rem`), strict CSS Grid over percentage math, `overflow-x: clip` on `.app`, and zero background wireframes or text overlapping readable copy.
- **Responsive Collapse (`< 1024px` / `< 768px`):** Multi-column Hero, Capabilities, About, and Contact grids collapse cleanly to single-column full-width layouts with `clamp()` typography scaling and zero horizontal scroll.

## 6. Motion & Interaction
- **Physics:** Spring choreography (`stiffness: 100, damping: 20` or Framer cubic-bezier `[0.16, 1, 0.3, 1]`) with `prefers-reduced-motion` honored globally via `<MotionConfig reducedMotion="user">`.
- **Micro-Motion:** Subtle ambient pulse dot on open status indicator, horizontal autoscroll reel pausing smoothly on hover/focus/modal open, arrow icon hover shifts (`transform`), and GSAP timeline reveal choreography restricted strictly to GPU-composited `transform` and `opacity`.
- **Fixed Texture Discipline:** CRT micro-rule and noise overlays sit solely on fixed `pointer-events: none` pseudo-elements at whisper opacity (`<= 0.25`).

## 7. Anti-Patterns (Banned)
- No emojis anywhere in markup or visible UI text
- No `Inter` font or generic serifs (`Times New Roman`, `Georgia`, `Garamond`)
- No pure black `#000000` canvas crush or fluorescent neon glow shadows
- No custom fake cursor replacements overlapping native OS pointers
- No background wireframe lines cutting across foreground copy or CTA buttons
- No 3-column equal AI card clutter stacked right below Hero
- No rounded pill radius leaks inside sharp `0px` architectural panels
- No out-of-order section numbering or mismatched navbar anchor sequences
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen")
