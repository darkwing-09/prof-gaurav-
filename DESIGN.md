---
name: Gaurav Rai Portfolio Design System
description: Tactile editorial exhibition gallery pairing warm stone and parchment surfaces with midnight ink, deep teal, brass gold, and self-hosted serif typography.
colors:
  parchment-ground: "#f5f1eb"
  stone-hero: "#e8e4dd"
  ivory-card: "#f9f7f4"
  archival-white: "#ffffff"
  midnight-ink: "#1a1a2e"
  ink-secondary: "#3f3f52"
  ink-muted: "#565669"
  editorial-teal: "#2d6a6a"
  teal-hover: "#1e4d4d"
  teal-light: "#3a8585"
  teal-wash: "#e8f4f0"
  brass-gold: "#c8a84e"
  gold-ink: "#7d6118"
  gold-wash: "#f0e6c8"
typography:
  display:
    fontFamily: "\"DM Serif Display\", Georgia, serif"
    fontSize: "clamp(2.6rem, 4.4vw, 4.15rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "\"DM Serif Display\", Georgia, serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"DM Serif Display\", Georgia, serif"
    fontSize: "1.24rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "\"Inter\", system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.68
    letterSpacing: "0em"
  label:
    fontFamily: "\"Inter\", system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "12px"
  md: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  section-y: "clamp(56px, 6.8vw, 92px)"
  header-h: "72px"
components:
  button-primary:
    backgroundColor: "{colors.editorial-teal}"
    textColor: "{colors.archival-white}"
    rounded: "{rounded.pill}"
    padding: "13px 26px"
  button-primary-hover:
    backgroundColor: "{colors.teal-hover}"
  button-outline:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.pill}"
    padding: "13px 24px"
  plate-card:
    backgroundColor: "{colors.ivory-card}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.md}"
    padding: "18px 20px 20px"
  filter-pill-active:
    backgroundColor: "{colors.editorial-teal}"
    textColor: "{colors.archival-white}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
---

# Design System: Gaurav Rai Portfolio

## Overview

**Creative North Star: "The Editorial Cinema Stage"**

Built around Gaurav Rai's work as a Graphic Designer & Social Media Handler, the system treats the browser like a warm architectural monograph gallery rather than a generic dark-mode tech showcase. Saturated client posters, YouTube thumbnails, and logos sit inside calm warm-stone (`#e8e4dd`), parchment (`#f5f1eb`), and archival paper (`#ffffff` / `#f9f7f4`) frames so every design piece commands visual priority without chromatic competition.

Depth comes from subtle layered planes—translucent WebGL studio vellum frames on desktop, soft drop shadows on transparent portrait cutouts, and a high-contrast midnight-ink Lightroom modal (`#1a1a2e` / `#151525`) for inspecting uncropped work—while browser chrome (selection, focus rings, scrollbars, underline offsets) is themed consistently from the palette.

**Key Characteristics:**
- Warm tactile light-mode exhibition grounds alternating between stone, parchment, and paper white, anchored by a high-contrast midnight-ink footer finale.
- Self-hosted `DM Serif Display` (regular & italic) paired with `Inter` for clean metadata legibility and tabular numerals.
- Authentic aspect-ratio framing (`4/5`, `1/1`, `16/9`) with metadata badges placed below artwork plates rather than over artwork faces.
- Purposeful Framer Motion choreography (`cubic-bezier(0.16, 1, 0.3, 1)`) paired with full `prefers-reduced-motion` fallbacks and offscreen WebGL pausing.

## Colors

A warm archival neutral base lets bold client creatives lead, supported by deep editorial teal for primary actions and muted brass gold for awards.

### Primary
- **Editorial Teal** (`#2d6a6a`): Primary CTAs, active filter pills, italic display accents (`<em>`), active navigation underline, and focus rings.
- **Deep Teal Hover** (`#1e4d4d`): Hover state for primary buttons and high-contrast text on teal-wash chips (`#e8f4f0`).
- **Light Teal** (`#3a8585`): Dark-surface focus rings, status indicator dot, and interactive highlights on `#1a1a2e`.

### Secondary
- **Brass Gold** (`#c8a84e`): Architectural WebGL wireframe edges, footer marquee separators, and headline italic emphasis on dark surfaces.
- **Deep Gold Ink** (`#7d6118`) on **Gold Wash** (`#f0e6c8`): Award badges (`1st Place · $500 Prize`, competition honors) maintaining WCAG AA contrast on light surfaces.

### Neutral
- **Parchment Ground** (`#f5f1eb`): Default page ground (`--bg`), Services section ground, Testimonials section ground, and dark-mode primary text (`--ink-on-dark`).
- **Hero Stone** (`#e8e4dd`): First-viewport studio stage (`--bg-hero`) and artwork frame mats.
- **Ivory Paper** (`#f9f7f4`) & **Archival White** (`#ffffff`): Portfolio plates, sticky profile dossier, active service row, and Lightroom details panel.
- **Midnight Ink** (`#1a1a2e`): Primary typography, Lightroom modal backdrop scrim, and continuous contact marquee / footer ground (`#23233b` elevated console cards).
- **Secondary & Muted Ink** (`#3f3f52`, `#565669`): Body copy and secondary specimen captions meeting >= 4.5:1 contrast against warm light surfaces.

### Named Rules
**The Artwork-First Contrast Rule.** Neutral grounds remain warm and restrained so client posters, YouTube thumbnails, and logos carry 100% of the chromatic intensity.
**The Unobstructed Plate Rule.** Award and commission tags live in `.work-plate__meta` below the image frame; never overlay stickers across artwork faces.

## Typography

**Display Font:** `DM Serif Display` (self-hosted via `@fontsource/dm-serif-display`, Georgia fallback)
**Body Font:** `Inter` (self-hosted via `@fontsource/inter`, system-ui sans fallback)

**Character:** High-contrast editorial serif headlines with italic teal accents paired against crisp geometric sans metadata and tabular numerals.

### Hierarchy
- **Display** (400, `clamp(2.6rem, 4.4vw, 4.15rem)`, line-height `1.05`): Opening hero headline (`I'm Gaurav Rai`) and monumental parallax `GAURAV` studio watermark (`clamp(5.25rem, 17vw, 15.5rem)`).
- **Headline** (400, `clamp(2.1rem, 4.4vw, 3.3rem)`, line-height `1.1`): Section titles leading directly without eyebrow kickers.
- **Title** (400, `1.2rem`–`1.6rem`, line-height `1.2`–`1.3`): Exhibition plate titles, Lightroom modal headings, and brief card headers.
- **Body** (400/500, `1rem`, line-height `1.68`): Bio narrative, project descriptions, and FAQ answers constrained to 56–65ch measure.
- **Label** (600, `0.74rem`–`0.88rem`, `.tabular-nums`): Filter counts, dates, phone numbers, plate counters (`Plate 02 / 13`), and turnaround pills.

### Named Rules
**The Zero-Kicker Rule.** Section headings stand on their own weight without tiny uppercase eyebrow labels stacked above them.
**The Tabular Figures Rule.** Counts, years, phone numbers, and plate indices use `font-variant-numeric: tabular-nums` to prevent layout jitter.

## Layout

Centered container (`max-width: 1240px`) with fluid horizontal gutters (`clamp(20px, 5vw, 64px)`) and alternating light section grounds (`#e8e4dd` -> `#ffffff` -> `#f5f1eb` -> `#ffffff` -> `#f5f1eb` -> `#ffffff`) ending in the `#1a1a2e` contact console.

- **Hero (`#hero`):** Two-column asymmetric grid (`0.92fr` portrait cutout stage / `1.08fr` headline, role switcher, CTAs, and `On Exhibition` preview deck) collapsing to single-column above-the-fold copy + deck on `<= 920px`.
- **Selected Works (`#work`):** 4-column desktop grid (`repeat(4, minmax(0, 1fr))`) for multi-row collections with landscape `16/9` thumbnails spanning full width (`1 / -1`) as a horizontal split specimen plate, switching cleanly to 3-column flush rows (`repeat(3, minmax(0, 1fr))`) when filtering 3-item categories; 2 columns under `840px`, 1 column under `640px`.
- **Services & About (`#services`, `#about`):** Two-column split layouts with sticky specimen preview / sticky profile dossier (`top: calc(72px + 28px)`).

## Elevation & Depth

Surfaces declare elevation once—either via crisp 1px hairlines (`rgba(26, 26, 46, 0.10)`) at rest with soft ambient shadow revealed on hover/focus (`--shadow-lg`), or via floating elevation (`--shadow-md`) without border stacking on hero glass pills, the `On Exhibition` deck, and the sticky `Services` specimen frame.

### Shadow Vocabulary
- **Subtle Resting Depth** (`box-shadow: 0 2px 6px rgba(26, 26, 46, 0.05), 0 1px 2px rgba(26, 26, 46, 0.06)`): Navbar avatar and scrolled header.
- **Floating Studio Surface** (`box-shadow: 0 8px 24px rgba(26, 26, 46, 0.08), 0 2px 6px rgba(26, 26, 46, 0.04)`): Hero exhibition deck, hero credential pills, sticky service specimen panel, and primary button hover.
- **Plate Inspection Lift** (`box-shadow: 0 20px 48px rgba(26, 26, 46, 0.12), 0 6px 16px rgba(26, 26, 46, 0.06)`): Portfolio plate hover/focus and mobile navigation drawer.

### Named Rules
**The Single-Elevation Rule.** Never stack a visible 1px border and a heavy drop shadow on the same resting container; reveal shadow on interaction or omit the border on floating surfaces.

## Shapes

- **Cards & Exhibition Plates:** Rounded 16px corners (`--radius: 16px`) for portfolio plates, Lightroom dialog, and dossier containers.
- **Internal Frames & Inputs:** Rounded 12px corners (`--radius-sm: 12px`) for nested thumbnails, form inputs, and icon badges.
- **Controls & Tags:** Full pill geometry (`--radius-pill: 999px`) for buttons, filter tabs, skill chips, and status indicators.

## Components

### Buttons
- **Shape:** Full pill (`999px`), minimum `44px` height for touch accessibility.
- **Primary:** Editorial Teal (`#2d6a6a`) background, archival white text, `13px 26px` padding; shifts to `#1e4d4d` with `-2px` vertical lift and `--shadow-md` on hover.
- **Outline:** Translucent ivory (`rgba(255, 255, 255, 0.55)`) with `1.5px solid rgba(26, 26, 46, 0.16)`, shifting to solid `#ffffff` and `#2d6a6a` border on hover.

### Chips & Filter Tabs
- **Style:** Segmented warm-parchment filter container housing pill buttons with sliding `layoutId` teal indicator and `.tabular-nums` item counts.
- **Badge Variants:** Gold wash (`#f0e6c8` / `#7d6118`) for competition wins; teal wash (`#e8f4f0` / `#1e4d4d`) for paid commissions and agency status.

### Cards / Plates
- **Corner Style:** `16px` radius.
- **Aspect Discipline:** Enforces authentic `4/5`, `1/1`, and `16/9` image frames via `object-fit: cover` inside the grid and `object-fit: contain` inside the dark `#151525` Lightroom inspector mat.

### Inputs / Fields
- **Style:** Dark-surface brief inputs (`#1a1a2e` field on `#23233b` card, `12px` radius, `1px solid rgba(245, 241, 235, 0.14)` stroke, `color-scheme: dark`).
- **Select Control:** Custom `appearance: none` wrapper with inline Lucide `ChevronDown` icon (`right: 14px`) to prevent right-edge clipping.
- **Focus:** `2px solid #3a8585` outline with `2px` offset.

### Navigation
- **Style:** Fixed `72px` frosted parchment bar (`rgba(245, 241, 235, 0.88)` + `backdrop-filter: blur(16px)`), active section underline (`2px` teal), external Resume PDF link, and accessible Escape-dismissible mobile drawer below `920px`.

### Hero Exhibition Stage & Lightroom Inspector
- **Hero Stage:** `Three.js` translucent vellum/gold planes (`HeroCanvas`) paused automatically via `IntersectionObserver` when scrolled offscreen and hidden on `< 768px` / `prefers-reduced-motion`; pairs with an overlapping `AnimatePresence` crossfade `On Exhibition` deck so no blank flash occurs during auto-advance.
- **Lightroom Inspector:** Full-screen focus-trapped dialog (`ArrowLeft`/`ArrowRight`/`Escape`) displaying full artwork, project brief, tools used, and `"Commission Similar Work"` action.

## Do's and Don'ts

### Do:
- **Do** preserve exact artwork aspect ratios (`4/5`, `1/1`, `16/9`) across grid plates, specimen previews, and the Lightroom modal.
- **Do** pause continuous WebGL loops (`frameloop`) when scrolled out of view and honor `prefers-reduced-motion` across Framer Motion and CSS marquees.
- **Do** keep every contrast pair >= 4.5:1 (`#565669` muted ink minimum on `#f5f1eb`/`#ffffff`, `#f5f1eb` on `#1a1a2e`).

### Don't:
- **Don't** place kickers/eyebrows above section headings, use gradient text, or substitute emoji characters for vector icons.
- **Don't** overlay commission or award badges on top of poster artwork faces.
- **Don't** include dead `href="#"` social links or stack both border and ambient shadow on floating cards.
