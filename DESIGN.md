---
name: Leon Zjakić (Crynspier) — Obsidian Chladni Plate
description: Deep anodized obsidian acoustic workshop where interactive Chladni eigenmodes index shipped AI, security, and software systems.
colors:
  accent: "#e59348"
  accent-hover: "#f0a45d"
  accent-soft: "rgba(229, 147, 72, 0.14)"
  bench: "#07080b"
  plate: "#0d1017"
  plate-raised: "#131722"
  plate-active: "#171c29"
  ink: "#eef1f7"
  ink-mode: "#cfd6e4"
  ink-secondary: "#a1abc0"
  ink-muted: "#8792a7"
  rule: "#212735"
  rule-strong: "#313a4e"
typography:
  display:
    fontFamily: '"Bricolage Grotesque", ui-sans-serif, sans-serif'
    fontSize: "clamp(2.85rem, 4.7vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Bricolage Grotesque", ui-sans-serif, sans-serif'
    fontSize: "clamp(1.9rem, 3.2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Bricolage Grotesque", ui-sans-serif, sans-serif'
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Atkinson Hyperlegible", ui-sans-serif, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: '"Fragment Mono", ui-monospace, monospace'
    fontSize: "0.76rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.03em"
    fontFeature: "tnum"
rounded:
  plate-frame: "4px"
  skip: "6px"
  glyph: "8px"
  plate: "10px"
  control: "999px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "72px"
  space-9: "96px"
components:
  button-plate:
    backgroundColor: "rgba(13, 16, 23, 0.72)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "7px 13px"
  button-plate-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "7px 13px"
  button-tune-inline:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "5px 11px"
  link-pill-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bench}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  link-pill-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.bench}"
  link-pill-secondary:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  link-pill-secondary-hover:
    textColor: "{colors.accent}"
  readout-pill:
    backgroundColor: "rgba(13, 16, 23, 0.86)"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "6px 14px"
  mode-row:
    textColor: "{colors.ink-mode}"
    padding: "13px 6px 13px 0"
  mode-row-active:
    textColor: "{colors.ink}"
    padding: "13px 6px 13px 6px"
  glyph-box:
    backgroundColor: "{colors.plate}"
    rounded: "{rounded.glyph}"
    padding: "6px"
    width: "72px"
    height: "72px"
  plate-shell:
    backgroundColor: "{colors.plate}"
    rounded: "{rounded.plate}"
    padding: "clamp(22px, 3vw, 44px)"
  ledger-row:
    textColor: "{colors.ink}"
    padding: "48px 0"
---

# Design System: Leon Zjakić (Crynspier) — Obsidian Chladni Plate

## Overview

**Creative North Star: "The Obsidian Acoustic Plate"**

This system treats a personal technical portfolio as a calibrated laboratory instrument on a dark obsidian bench rather than a marketing showcase. At the center of the first viewport sits a milled anodized Chladni plate where each shipped software system corresponds to a symmetric standing-wave eigenmode `(m, n)` over `[0, 1]^2`. Quartz sand settles onto curved mathematical nodal lines in cool silver-white, carries a subtle ambient tungsten-amber shimmer across settled grains, and flashes warm tungsten amber when mechanically excited—anchoring the entire color and motion vocabulary in physical acoustics.

Below the plate, the surface opens into a quiet engineering ledger carved purely by hairline steel rules and generous vertical rhythm. Typography pairs an expressive technical grotesk for names and project titles with a hyperlegible humanist sans for plain-spoken technical claims and a crisp tabular monospace for modes, stacks, and package versions. Every UI transition uses a single exponential settle curve (`cubic-bezier(0.16, 1, 0.3, 1)` at `180ms`–`280ms`), matching the damped mechanical settling of grains on metal while degrading cleanly to exact-math marching-squares SVG contours whenever WebGL is unavailable or reduced motion is requested.

The system explicitly rejects bright paper grounds, gold or brass palettes, exterior drop shadows, nested card grids, uppercase eyebrow labels above headings, floating decorative 3D blobs, and regional or geographic heritage motifs.

**Key Characteristics:**
- Dark obsidian bench framing a milled anodized plate with recessed inset depth, zero exterior drop shadows, and hairline rule structure.
- Single tungsten-amber chromatic signal shared between active UI controls, focus indicators, four mid-edge plate tuning notches, and excited/shimmering Chladni sand.
- Three self-hosted `.woff2` font families separating structural display (`Bricolage Grotesque`), high-legibility prose (`Atkinson Hyperlegible`), and true-weight `400` tabular telemetry (`Fragment Mono`).
- Real-time Three.js GPU particle physics (`25,000` grains desktop / `11,500` compact) with saddle-point escape, exact-coordinate etched bezel (`±1.01`), and deterministic marching-squares SVG parity for reduced-motion and no-WebGL environments.
- Decoupled mode-scale controls (tune in place vs. explicit `Inspect entry` anchor) and an understated engineering ledger with direct outbound evidence links.

## Colors

A restrained dark-anodized neutral hierarchy anchored by cool silver-slate inks and punctuated by a single warm tungsten-amber excitation signal.

### Primary
- **Tungsten Amber** (`--accent`, `#e59348`): Sole chromatic signal across the interface—used for the active mode top rule, active mode telemetry code, active `Inspect entry` link, primary live/registry action pills, list dash markers, inline contact underlines, text selection fill, `2px` keyboard focus rings, the four mid-edge WebGL plate tuning notches, and energized/shimmering sand grains.
- **Lit Tungsten** (`--accent-hover`, `#f0a45d`): Hover highlight for primary filled action pills (`.ext-link.primary:hover`) and active `.mode-jump:hover` links, raising luminance without shifting hue.
- **Tungsten Glow Wash** (`--accent-soft`, `rgba(229, 147, 72, 0.14)`): Tinted fill behind pressed plate toggle controls (`[aria-pressed="true"]`); a softer `8%` amber horizontal wash highlights `:target` ledger rows after in-page jumps.

### Neutral
- **Deep Obsidian Bench** (`--bench`, `#07080b`): Root page ground, scrollbar track, theme-color meta surface, and high-contrast ink inside filled Tungsten Amber primary pills and skip links.
- **Anodized Obsidian Plate** (`--plate`, `#0d1017`): Primary instrument surface for the plate enclosure (layered under a `158deg` `#141925` → `#0d1017` → `#080a0f` metallic sheen and `6%` silver radial center glow), secondary action pills, `72px` nodal glyph stamps, and the 404 panel.
- **Machined Slate Step** (`--plate-raised`, `#131722`): Defined tonal step one level above the base plate for raised instrument surfaces when future views need layered panels.
- **Active Slate Step** (`--plate-active`, `#171c29`): Defined tonal step for elevated active or selected surface states without resorting to drop shadows.
- **Silver Quartz Ink** (`--ink`, `#eef1f7`): Primary display titles, body summaries, active/hovered mode names, SVG nodal paths, and default link ink.
- **Anodized Mode Ink** (`--ink-mode`, `#cfd6e4`): Rest-state ink for unselected project names inside the right-hand mode scale, keeping inactive modes distinct from the active Silver Quartz highlight while maintaining strong legibility.
- **Steel Slate Ink** (`--ink-secondary`, `#a1abc0`): Supporting prose, problem statements, bullet points, mode claims, and secondary scroll/tune controls.
- **Engraved Ash Ink** (`--ink-muted`, `#8792a7`): Monospace metadata, inactive mode codes, stack tags, readout labels, education notes, skill terms, and footer notes.
- **Hairline Plate Rule** (`--rule`, `#212735`): `1px` structural hairline framing the plate shell and SVG fallback, separating ledger rows, mode scale items, education entries, and interest list rows.
- **Structural Steel Rule** (`--rule-strong`, `#313a4e`): Higher-contrast `1px` hairline for section header dividers, footer top border, pill control borders, default link underlines, and scrollbar thumbs.

### Named Rules
**The Single Signal Rule.** Tungsten Amber (`#e59348`, hover `#f0a45d`) is the only chromatic accent in the entire system and is strictly reserved for active selection, primary live/registry links, focus rings, plate tuning notches, and acoustic grain energy; never introduce secondary brand hues or decorative colored badges.

**The Obsidian Contrast Rule.** Keep all text, icons, and nodal contours in the cool silver-to-steel neutral ramp against deep obsidian grounds (`#07080b`–`#0d1017`) so contrast meets WCAG 2.2 AA everywhere—including controls floating beside the active particle canvas—and never swap to light paper grounds or brass/gold fills.

## Typography

**Display Font:** Bricolage Grotesque (with `ui-sans-serif, sans-serif` fallback; self-hosted `/fonts/bricolage-grotesque-*.woff2`, weights `500` and `700`, `latin` + `latin-ext` subsets, Latin preloaded)
**Body Font:** Atkinson Hyperlegible (with `ui-sans-serif, sans-serif` fallback; self-hosted `/fonts/atkinson-hyperlegible-*.woff2`, weights `400` and `700`, `latin` + `latin-ext` subsets, `400` Latin preloaded)
**Label/Mono Font:** Fragment Mono (with `ui-monospace, monospace` fallback; self-hosted `/fonts/fragment-mono-400-*.woff2`, weight `400` only, `latin` + `latin-ext` subsets)

**Character:** Compact, tightly tracked technical grotesk headings establish mechanical authority while Atkinson Hyperlegible keeps dense technical descriptions effortlessly scannable and Fragment Mono engraves eigenmodes, versions, and controls at true `400` weight with tabular precision.

### Hierarchy
- **Display** (`700`, `clamp(2.85rem, 4.7vw, 4.75rem)` desktop / `2.25rem` mobile, line-height `0.94`, tracking `-0.03em`): Site owner name (`h1.site-title`) anchored top-left inside the Chladni plate shell, balanced with `text-wrap: balance`.
- **Headline** (`700`, `clamp(1.9rem, 3.2vw, 2.75rem)`, line-height `1.08`, tracking `-0.025em`): Major dossier section headings (`Selected Systems`, `How I Work & Background`) paired inline with a supporting `.section-note`.
- **Title** (`700`, `1.75rem` ledger project titles / `1.5rem` desktop and `1.35rem` mobile mode names / `1.35rem` panel subheadings / `1.12rem` education programs, line-height `1.12`, tracking `-0.02em`): Project identifiers, mode scale labels, and subsection anchors.
- **Body** (`400` with `700` inline emphasis, `1rem` base / `1.08rem` ledger summaries / `0.92rem`–`0.96rem` mobile lead and technical details, line-height `1.46`–`1.65`): Plain-spoken technical prose constrained to `30ch` in the hero lead (`42ch` mobile), `48ch` in section notes, `62ch` in method prose, and `68ch` in project ledger bodies.
- **Label** (`400`, `0.72rem`–`0.86rem`, line-height `1.4`, tracking `0.03em` on buttons and `0.06em` uppercase on the plate interaction hint): Monospace telemetry, eigenmode coordinates (`mode 2 · 5`), stack tags, package versions, interactive pill controls, contact links, and skill category labels—always rendered at native weight `400` without synthetic bolding.

### Named Rules
**The No-Eyebrow Rule.** Never place uppercase kicker or eyebrow labels above headings; hierarchy comes directly from Bricolage Grotesque scale, tight negative tracking, and hairline section dividers.

**The Tabular Telemetry Rule.** Every numerical identifier—eigenmode pairs, semantic versions, study periods, and live plate readouts—renders in Fragment Mono at native `400` weight with `font-variant-numeric: tabular-nums` so columns and readouts never jitter when values change.

## Layout

The page follows a two-act spatial architecture: a full-viewport framed instrument above the fold, opening into a centered ruled technical dossier below.

- **First-Viewport Plate Stage:** `.plate-stage` wraps the anodized `.plate-shell` inside a responsive bench gutter (`clamp(12px, 2vw, 28px)`), filling `min-height: 100svh`. Inside, `.plate-shell` uses a 3-column × 4-row CSS Grid (`minmax(248px, 300px) minmax(0, 1fr) minmax(260px, 316px)` by `auto 1fr auto auto`) with `16px 24px` (`--space-4 var(--space-5)`) gap and `clamp(22px, 3vw, 44px)` inner padding. Column 1 stacks identity (row 1), plate controls (row 2), interaction hint + direct contact links (row 3), and the bottom scroll cue (row 4). Column 2 centers the interactive Chladni arena (`min-height: 420px`) and telemetry readout across all four rows. Column 3 vertically centers the five-item engraved mode scale across all four rows.
- **Engineering Dossier & Footer:** Below the fold, `.dossier` and `.site-footer` align to a shared centered measure of `min(1240px, 100% - clamp(24px, 6vw, 96px))`. Vertical rhythm runs on the `--space-*` token ladder (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `72px`, `96px`), with `96px` separating major dossier sections (`--space-9`) and `48px` vertical padding per flagship system row (`--space-7`).
- **Ledger Grids:** Each `.system-row` is a 3-column grid (`96px` glyph stamp column, `minmax(200px, 260px)` title/meta/tune column, `minmax(0, 1fr)` body column up to `68ch`). The grouped `.npm-series` uses `minmax(225px, 255px) minmax(0, 1fr) auto` with a nowrap `.npm-pkg` name+version group. The background section uses a 2-column `.split-ledger` (`1fr 1.15fr`, `48px` gap, `48px` top spacing above secondary panel `h3` headings) and a `150px 1fr` `.skill-dl` definition list.
- **Responsive Breakpoints:**
  - `<= 1100px` (Tablet / Narrow Desktop): `.plate-shell` shifts to 2 columns (`minmax(0, 1fr) minmax(260px, 310px)`) × 5 rows (`auto minmax(340px, 1fr) auto auto auto`), stacking identity, plate arena, plate controls, contact block, and scroll cue on the left while `.mode-scale` spans all 5 rows on the right.
  - `<= 820px` (Mobile): `.plate-stage` drops to `10px` padding and natural height; `.plate-shell` collapses to a single 6-row column (`12px` gap, `18px 16px 22px` padding) ordered identity (`2.25rem` single-line `h1`, `0.92rem` lead) → `224px` plate arena (`212px` SVG fallback) → centered `.plate-controls` immediately beneath the plate → `.mode-scale` (`11px` row padding, `1.35rem` mode names) → `.plate-contact-block` → `.plate-scroll-cue`. Glyph columns turn horizontal (`54px` box), and ledger rows, npm rows, split background panels, and skill definitions stack into single columns.
  - `< 768px` (WebGL Budget): Particle count drops automatically from `25,000` to `11,500` grains while capping device pixel ratio at `2`.

## Elevation & Depth

This system uses zero exterior drop shadows; surfaces sit flush on the obsidian bench rather than floating above it. Depth comes from milled anodized **inset** shading on the primary instrument enclosure, tonal obsidian stepping, hairline engraved rules, and optical brightness contrast between luminous silver-quartz sand and dark anodized aluminum.

### Shadow Vocabulary
- **Milled Plate Inset** (`box-shadow: inset 0 1px 0 rgba(232, 235, 242, 0.08), inset 0 0 96px rgba(0, 0, 0, 0.64)`): Applied exclusively to `.plate-shell` to catch a faint top chamfer highlight and deepen the perimeter into a recessed metal well around the acoustic arena.

- **Layer 0 — Bench (`#07080b`):** Unbroken root canvas carrying the dossier ledger and framing the plate stage.
- **Layer 1 — Milled Anodized Plate (`#0d1017`):** Framed by a `1px` `--rule` hairline, recessed with the Milled Plate Inset shadow, and subtly modeled with a `158deg` directional gradient (`#141925` → `#0d1017` → `#080a0f`) and a `6%` silver radial center glow.
- **Layer 2 — Translucent Instrument Chrome (`rgba(13, 16, 23, 0.72)` / `0.86`):** Semi-opaque dark capsules (`--plate` at 72%–86% alpha) with `1px` borders keep plate buttons and telemetry readouts legible over nearby sand without blurring or casting exterior shadows.
- **Layer 3 — Active Signal & Focus (`#e59348`):** A `2px` solid Tungsten Amber top border marks the active `.mode-row`, while a crisp `2px solid #e59348` outline (`outline-offset: 3px`) marks keyboard focus everywhere.

### Named Rules
**The Engraved Plane Rule.** Surfaces cast zero exterior drop shadows at rest or on hover; physical depth is restricted to the milled inset recess on `.plate-shell`, while interactive state changes communicate through `1px`–`2px` border shifts, `6px` horizontal indents, or tonal fills.

**The No-Boxes-in-Boxes Rule.** Never wrap below-the-fold project entries, method paragraphs, or education items in bordered cards; let horizontal hairlines carry sectioning directly on the obsidian bench, reserving closed borders strictly for the primary plate shell, `72px` nodal glyph stamps, and the centered 404 panel.

## Shapes

A disciplined contrast between softly chamfered technical rectangles for structural frames and full-capsule pills for interactive triggers and telemetry:

- **Outer Instrument Frame (`10px` radius, `--radius-plate`):** Used on `.plate-shell` and `.not-found-box` to suggest machined anodized metal rather than sharp wireframe boxes.
- **Nodal Glyph Stamp (`8px` radius):** Square `72px × 72px` (`54px` mobile) specimen stamp framing each project's marching-squares Chladni contour.
- **Utility Micro-Radii (`6px` / `4px`):** `6px` on the focused `.skip-link` badge; `4px` on the `1px solid #212735` frame around `.chladni-fallback` (while the live WebGL plate renders an exact-coordinate square bezel in Three.js at `±1.01`).
- **Full-Capsule Controls (`999px` radius, `--radius-control`):** Applied uniformly to plate excitation/pause pills, the live mode readout capsule, inline `Tune on plate` buttons, external repo/registry/live pills, and scrollbar thumbs.
- **Iconography Geometry:** Custom inline `15px × 15px` SVGs drawn on a `16 × 16` viewBox with `1.5px` stroke width, `stroke-linecap: round`, `stroke-linejoin: round`, and `currentColor` inheritance—no external icon fonts or third-party icon packs.

## Components

Every interactive primitive uses Fragment Mono (`0.74rem`–`0.84rem`, weight `400`), transitions smoothly via `180ms`–`220ms cubic-bezier(0.16, 1, 0.3, 1)`, and inherits a global `2px solid #e59348` (`3px` offset) `:focus-visible` ring.

### Buttons
Refined, low-profile instrument capsules that stay quiet at rest and snap cleanly to Tungsten Amber on interaction.
- **Shape:** Full-capsule pill (`999px` radius).
- **Plate Control Pill (`.plate-btn`):** `7px 13px` padding, `rgba(13, 16, 23, 0.72)` fill, `1px solid #313a4e` border, `#eef1f7` text, `0.76rem` Fragment Mono with `7px` icon gap. Hover shifts border and text to `#e59348`. Pressed toggle state (`[aria-pressed="true"]`) shifts to `rgba(229, 147, 72, 0.14)` fill with `#e59348` border and ink. Automatically hidden when WebGL is inactive or reduced motion is enabled; placed directly beneath the plate on mobile (`<= 820px`).
- **Primary External Action Pill (`.ext-link.primary`):** Reserved for live demos and published package registries (`crates.io`, `Cadenzal Live`). Filled `#e59348` background, `#07080b` ink, `8px 14px` padding, `0.8rem` Fragment Mono (`400` weight). Hover brightens fill and border to `--accent-hover` (`#f0a45d`).
- **Secondary External Action Pill (`.ext-link`):** Used for GitHub repository links. `#0d1017` plate fill, `1px solid #313a4e` border, `#eef1f7` ink, `8px 14px` padding; hover shifts border and text to `#e59348`.
- **Inline Tune Control (`.tune-inline`):** Compact `5px 11px` ghost pill inside each ledger entry (`1px solid #313a4e`, `#a1abc0` ink, `0.74rem` mono) that tunes the top plate to that project's eigenmode and scrolls smoothly back to `#top`.

### Navigation
Hairline-engraved scale and plain monospace links with decoupled tuning and section navigation.
- **Engraved Mode Scale (`.mode-scale` / `.mode-row`):** Vertical stack of 5 hairline-divided `.mode-row` containers (`13px 6px 13px 0` padding, `1px solid #212735` top hairline, `8px` internal gap). Each row decouples two explicit controls:
  - **Mode Tune Button (`.mode-item`):** Full-width `<button aria-pressed="true|false">` displaying `mode m · n` + stack metadata (`0.75rem`/`0.72rem` mono), project name (`1.5rem` desktop / `1.35rem` mobile Bricolage Grotesque, `--ink-mode` `#cfd6e4` inactive), and one-line claim (`0.88rem` Atkinson Hyperlegible). Mouse hover (`pointerType === 'mouse'`), keyboard focus, or click tunes the plate in place (clicking an already active mode triggers `bowPulse()`); never scrolls the viewport away unexpectedly.
  - **Inspect Entry Anchor (`.mode-jump`):** Dedicated `<a href="#<id>">` (`0.74rem` mono, `#e59348`, hover `#f0a45d`) revealed only when `.mode-row[data-active="true"]`, giving visitors an explicit jump to the full ledger row.
  - **Active & Hover State:** Hovering or activating `.mode-row` indents `6px` (`220ms`) and lifts `.mode-name` to `#eef1f7`; `data-active="true"` replaces the top border with `2px solid #e59348` and lights `.mode-code` amber.
- **Direct Contact & Footer Links (`.plate-contact`, `.footer-links`):** Fragment Mono links (`0.84rem`–`0.86rem`). Contact links carry persistent `#e59348` underlines (`5px` offset) and diagonal arrow SVGs; global links carry `--rule-strong` underlines (`4px` offset) shifting to `#e59348` on hover.
- **Skip Link (`.skip-link`):** Off-screen until keyboard focus, revealing top-left (`12px` / `16px`) as a solid `#e59348` badge with `#07080b` mono text (`10px 16px` padding, `6px` radius) jumping directly to `#systems`.

### Cards / Containers
Flat ruled enclosures and structured horizontal rows rather than elevated card grids.
- **Anodized Plate Shell (`.plate-shell`):** Full-viewport primary enclosure (`10px` radius, `1px solid #212735`, milled inset depth, subtle directional + radial metallic gradient, `isolation: isolate`, `overflow: hidden`).
- **Ruled Systems Ledger Row (`.system-row`):** Open horizontal row separated by `1px solid #212735` (`48px 0` padding, `scroll-margin-top: 28px`). Highlights briefly with a subtle left-to-right `8%` amber gradient on `:target`. Contains a `72px` clickable `.glyph-box` button (`#0d1017` fill, `8px` radius, `1px solid #212735`, hover border `#e59348`), title/stack/status column, and body prose with `7px × 1.5px` amber dash bullets.
- **Grouped Modern npm Series (`.npm-series` / `.npm-row`):** Hairline-divided sub-ledger nested inside the `digestory · npm` entry with a nowrap `.npm-pkg` column (`minmax(225px, 255px)`), amber tabular version, one-line summary, and direct `npm` + `GitHub` links.
- **404 Enclosure (`.not-found-box`):** Centered `min(560px, 100%)` anodized plate container (`48px` padding, `#0d1017` fill, `1px solid #212735`, `10px` radius) using the standard primary/secondary action pills.

### Interactive Chladni Acoustic Plate (Signature Component)
The central artifact (`src/scripts/chladni-plate.ts` + `src/scripts/chladni-math.ts`) renders genuine symmetric standing-wave nodal figures rather than pre-baked animation loops.
- **Symmetric Standing-Wave Contract:** Maps plate coordinates `[-1, 1]^2` onto `[0, 1]^2` (`u = (x + 1) / 2`, `v = (y + 1) / 2`) and evaluates `Z(u, v) = cos(nπu)cos(mπv) + cos(mπu)cos(nπv) = 0` for five mapped project modes: `localegate` `(2, 5)`, `git-agecrypt` `(2, 4)`, `cadenzal` `(2, 3)`, `diffloom` `(3, 5)`, and `digestory · npm` `(3, 6)`.
- **Etched Bezel & Tuning Notches:** The Three.js orthographic scene (`CAMERA_PAD = 1.05`) draws an exact-coordinate square bezel (`LineLoop` at `±1.01`, `#252c3b`, opacity `0.78`) and four mid-edge Tungsten Amber tuning notches (`LineSegments`, `#e59348`, opacity `0.55`, length `0.045`), while grains clamp inside `±0.96` (`PLATE_LIMIT`) so sand never overhangs the frame at any aspect ratio.
- **Particle Simulation & Shaders:** Spawns `25,000` GPU point particles (`11,500` below `768px`, DPR capped at `2`) from a deterministic LCG PRNG (`seed 1337429`), pre-settled for `28` synchronous steps with crossing/saddle-point escape (`gradMag < 0.36`) so frame 1 is crisp and clump-free. The `14%` warm tungsten-amber shimmer grains sit in the tail of the `BufferGeometry` (`i >= warmStart`, `z = 0.02`, `aSeed` `0.85..1.0`, `aSize` `2.1..3.2`) so `NormalBlending` draws them cleanly above settled white quartz grains (`z = 0`, `aSeed` `0..0.83`). Each frame applies analytical gradient descent (`pull = (0.0155 + globalExcite * 0.012) * scale / (gradMag + 0.15)`), live crossing/saddle-point dispersion whenever `gradMag < 0.34` (`0.042 * scale` scatter), antinode scatter (`baseDrive = 0.012 + globalExcite * 0.062`), mode interpolation (`0.14 * scale`), viscous damping (`0.80^scale`), decaying excitation (`0.955^scale`; `0.94` on mode switch, `1.0` on `Excite plate`, `0.48` floor on pointer press), and radial + swirl pointer impulses (`crosshair` cursor, `touch-action: pan-y`). Custom GLSL shaders render circular grains (`1.25px`–`5.2px`) blending silver-quartz (`rgb(0.79..0.96, 0.83..0.97, 0.90..0.99)`) with both kinetic tungsten-amber glow and a `uTime`-driven ambient tungsten shimmer (`rgb(0.90, 0.58, 0.28)`).
- **Telemetry & Power Discipline:** Paired with a live `.plate-readout` capsule (`aria-live="polite"`, `6px 14px` padding, `rgba(13, 16, 23, 0.86)` fill, `1px solid #212735`). Pauses rendering automatically when scrolled out of view (`IntersectionObserver`, threshold `0.02`), when the browser tab is hidden, or when `Pause sand` is pressed, and cleanly disposes particle, bezel, and notch GPU resources on `beforeunload`.
- **Reduced-Motion & No-WebGL Fallback:** If `(prefers-reduced-motion: reduce)` matches or WebGL context creation fails, `mountChladniPlate` returns `null`, hides `#bow-plate-btn` and `#pause-plate-btn`, and keeps the server-rendered exact-math marching-squares SVG (`#chladni-fallback-svg`, `400 × 400`, `64 × 64` grid resolution, `#eef1f7` stroke at `1.5px` and `0.82` opacity inside its own `1px solid #212735` `4px`-radius frame) visible—updating its exact path live on every mode switch. Under `prefers-reduced-motion: reduce`, CSS also forces `scroll-behavior: auto` and collapses transitions/animations to `0.01ms`.

## Do's and Don'ts

### Do:
- **Do** keep the obsidian ground (`#07080b`) and anodized plate (`#0d1017`) free of exterior drop shadows, relying on the single milled inset shadow on `.plate-shell`, `1px` hairline rules (`#212735` / `#313a4e`), and luminance steps for structure.
- **Do** reserve Tungsten Amber (`#e59348`, hover `#f0a45d`) exclusively for active mode indicators, active `Inspect entry` links, primary live/registry action pills, contact underlines, list markers, keyboard focus outlines, plate tuning notches, and acoustic sand energy.
- **Do** keep every numerical coordinate, version, date, and telemetry counter in Fragment Mono at native `400` weight with `font-variant-numeric: tabular-nums`.
- **Do** keep mode tuning decoupled from page scrolling (`.mode-item` tunes in place; `.mode-jump` navigates to the ledger entry) and keep every mode backed by exact-math SVG contours when WebGL is disabled or `prefers-reduced-motion: reduce` is active.
- **Do** maintain self-hosted `.woff2` fonts (`Bricolage Grotesque`, `Atkinson Hyperlegible`, `Fragment Mono`) and inline `1.5px`-stroke SVGs with zero third-party runtime widgets or icon CDN calls.

### Don't:
- **Don't** introduce light paper backgrounds, gold/brass palettes, or secondary accent hues that compete with Tungsten Amber.
- **Don't** add exterior `box-shadow` elevations, glowing neon halos, or nested card boxes inside the below-the-fold engineering ledger.
- **Don't** place uppercase eyebrow or kicker labels above section or project headings, or apply synthetic bold (`font-weight: 700`) to `Fragment Mono`.
- **Don't** turn the WebGL plate into a 3D game, floating abstract blob, or non-interactive background loop; keep every motion tied directly to symmetric `[0, 1]` Chladni eigenmode physics and user input.
- **Don't** include regional or geographic heritage motifs, resume PDF downloads, or third-party stats widgets on portfolio surfaces.
