---
name: paper-ink-ui
description: >-
  Clean Paper + Ink Sketch frontend design system with hand-drawn SVG line-art
  illustrations, Caveat handwritten annotations, tabular JetBrains Mono data,
  and calm GSAP 3 ink-drawing animations. Use when building or restyling web apps,
  dashboards, fintech/ledger interfaces, or landing pages in a warm, tactile
  sketchbook aesthetic.
---

# Paper + Ink Sketch UI Skill

Build calm, tactile, high-contrast web interfaces that look like **black ink drawn on warm dot-grid paper**, accented by electric cobalt blue, warm burnt orange, and soft blurred peach ambient glows.

---

## Core Design Philosophy

1. **Warm Paper, Never Stark White**: Use `#fdfcfa` (`--paper`) with a `24px` `#e8e4de` dot grid and `2–3` heavily blurred (`80px`) peach glow blobs (`--peach-1`, `--peach-2`) at the bottom/edges. Reserve `#ffffff` (`--card`) for elevated cards and inputs.
2. **Restrained, Crisp Elevation**: Replace heavy borders and hard shadows with `1px solid #e8e4de` borders, `16px` card radii, and soft ambient shadows (`0 8px 30px rgba(17, 17, 17, 0.06)`).
3. **Three-Voice Typography**:
   - **UI & Headings (`Inter`)**: Two-weight display headings (`700` in `--blue` paired with `400` in `--ink`) anchored by a hand-drawn `--orange` underline swoosh.
   - **Human Notes (`Caveat` 700)**: Handwritten annotations, micro-labels, and inline error/success callouts rotated `-2°` to `2°` with tiny curved ink arrows.
   - **Precision Data (`JetBrains Mono` 400/500)**: Tabular numerals (`font-variant-numeric: tabular-nums`) for money, IDs, timestamps, status chips, and captions.
4. **Ink Line-Art Illustrations**: Hand-crafted inline SVGs with `#111111` strokes (`2–2.5px`, round caps), subtle `feTurbulence` + `feDisplacementMap` wobble, diagonal hatching shadows, and at most `1–2` colour accents (`--blue`, `--orange`).
5. **Calm "Ink Being Drawn" Motion**: Smooth `power2.out` / `power3.out` eases, staggered `strokeDashoffset` draw-ins, gentle ambient drift, and full `prefers-reduced-motion: reduce` support.

---

## Non-Negotiable Rules

- **No violet or purple anywhere.** No unrequested linear/radial gradients on cards or buttons (only the dot grid and blurred peach ambient blobs).
- **Accessible by default**: Real `<label>` elements, `2px solid var(--blue)` focus rings (`2px` offset), `aria-live="polite"` regions for async status updates, and status chips that always pair colour + icon + uppercase mono text.
- **Responsive at 1440px, 1024px, and 390px**: Multi-column grids collapse to 1 column below `1024px`; mobile buttons (`<= 600px`) go full-width (except `.btn--sm`).
- **Clean SVG Rigging**: Never combine `transform="translate(...) scale(...)"` with CSS `transform-box: fill-box` on the same SVG group, and always pivot rotating limbs/heads with explicit GSAP `svgOrigin: "x y"` coordinates so parts never detach.

---

## Workflow: Applying This Design System

1. **Read the Design Tokens & CSS Reference**: Load [references/tokens-and-css.md](./references/tokens-and-css.md) to set up `tokens.css`, dot-grid + glow-blob backdrop, typography, cards, buttons, inputs, status chips, handwritten callouts, and optional skeuomorphic thermal receipt modal.
2. **Build Inline SVG Illustrations**: Load [references/ink-illustrations.md](./references/ink-illustrations.md) for the `#ink-wobble` filter, hatching pattern, puppet group IDs (`#head`, `#torso`, `#armL`, `#armR`, `#legL`, `#legR`, `#eyes`, `#mouth`), and `Caveat` + `JetBrains Mono` annotation helpers.
3. **Wire Calm GSAP 3 Motion**: Load [references/gsap-motion.md](./references/gsap-motion.md) to implement `enterScreen` (`strokeDashoffset` draw-in + card rise), `idleBreath`, `blink`, `countUp`, and `killActiveMotion()` wrapped in `gsap.matchMedia()`.
4. **Customize Safely**: Follow the adaptation guidelines below when tailoring to a new domain.

---

## Adapting to Other Projects

Developers can adapt this system without losing its identity:
- **Brand Name**: Render as `BrandName<span class="brand-dot">.</span>` (`--ink` + `--orange` period).
- **Domain Props & Currency**: Swap currency formatting (e.g. `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`) or domain SVGs (e.g. piggy bank, ledger wallets, carts, notebooks) while keeping `#111111` ink line art + `1–2` accent colours.
- **Framework Agnostic**: Works out of the box with vanilla HTML/CSS/JS, or drop `tokens.css` + CSS classes into React, Vue, or Svelte and trigger the GSAP timelines in lifecycle hooks (`useEffect`, `onMounted`).

---

## Pre-Delivery Checklist

- [ ] `--paper` (`#fdfcfa`) + `24px` dot grid + blurred `--peach-1`/`--peach-2` blobs active on every screen.
- [ ] Zero purple/violet hex values, zero `3px` hard cartoon borders or offset shadows.
- [ ] Headings combine `--blue` (`700`) + `--ink` (`400`) + orange underline swoosh.
- [ ] All money/IDs/timestamps use `JetBrains Mono` with `tabular-nums`.
- [ ] Status chips include `10%` tinted background + full-colour text + inline SVG icon.
- [ ] SVG illustrations use `#ink-wobble` filter, light hatching, and exact `svgOrigin` pivots.
- [ ] `gsap.matchMedia()` handles `prefers-reduced-motion: reduce` and `killActiveMotion()` runs on route/view change.
- [ ] Verified at `1440px`, `1024px`, and `390px` viewports.

