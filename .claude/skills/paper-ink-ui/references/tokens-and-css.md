# Tokens, Typography & Component CSS Reference

## 1. Design Tokens (`tokens.css`)

```css
:root {
  --paper:   #fdfcfa;  /* page background */
  --card:    #ffffff;  /* cards, inputs */
  --line:    #e8e4de;  /* 1px borders, dividers, dot grid */
  --ink:     #111111;  /* headings, illustration lines */
  --text-2:  #5a5a5a;  /* body / subtitles */
  --text-3:  #8a8a8a;  /* captions, placeholders */
  --blue:    #2348e6;  /* PRIMARY: buttons, links, key headings, focus ring */
  --orange:  #f26b1d;  /* ACCENT: underlines, small highlights, brand dot */
  --peach-1: #fbd3b4;  /* background glow */
  --peach-2: #f7a86f;  /* background glow */
  --ok:      #1f9d55;  /* COMPLETED / ACTIVE */
  --warn:    #d97706;  /* PENDING / FROZEN */
  --bad:     #dc2626;  /* FAILED / REVERSED / CLOSED */

  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-hand: "Caveat", cursive;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  --border:    1px solid var(--line);
  --shadow:    0 8px 30px rgba(17, 17, 17, 0.06);
  --shadow-lg: 0 14px 36px rgba(17, 17, 17, 0.10);

  --radius-card:  16px;
  --radius-input: 12px;
  --radius-pill:  999px;
}
```

### Google Fonts `<link>`
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

---

## 2. Page Background (Dot Grid + Blurred Peach Glows)

```css
html, body {
  font-family: var(--font-sans);
  color: var(--ink);
  background-color: var(--paper);
  background-image: radial-gradient(var(--line) 1px, transparent 1px);
  background-size: 24px 24px;
}

.bg-glows {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.glow-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
}
.glow-blob--1 { width: 460px; height: 460px; background: var(--peach-1); bottom: -140px; left: -100px; }
.glow-blob--2 { width: 420px; height: 420px; background: var(--peach-2); bottom: -160px; right: -80px; }
.glow-blob--3 { width: 340px; height: 340px; background: var(--peach-1); top: 12%; right: -120px; opacity: 0.45; }
```

---

## 3. Two-Weight Headings + Orange Underline Swoosh

Pair a `700` `--blue` word with a `400` `--ink` contrast word, and place an SVG underline swoosh beneath the key word:

```html
<h1>
  <span class="heading-underline-wrap">
    Welcome
    <svg class="heading-swoosh" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M 2,7 Q 58,1 118,6" fill="none" stroke="#f26b1d" stroke-width="2.6" stroke-linecap="round" />
    </svg>
  </span>
  <span class="heading-light">back</span>
</h1>
```

```css
h1 { font-size: clamp(2rem, 4vw, 2.85rem); font-weight: 700; color: var(--blue); letter-spacing: -0.025em; }
.heading-light { font-weight: 400; color: var(--ink); }
.heading-underline-wrap { position: relative; display: inline-block; }
.heading-swoosh { position: absolute; left: 0; bottom: -6px; width: 100%; height: 10px; overflow: visible; pointer-events: none; }
```

---

## 4. Core Components

- **Cards (`.card`)**: `--card`, `border: var(--border)`, `border-radius: 16px`, `box-shadow: var(--shadow)`, `padding: 1.5rem`. Hover: `transform: translateY(-3px); border-color: #d4cfc6;` (`180ms ease`).
- **Inputs (`.input`, `.select`)**: `--card`, `border: var(--border)`, `border-radius: 12px`, `padding: 0.78rem 0.95rem`. Focus: `outline: 2px solid var(--blue); outline-offset: 2px;`.
- **Primary Button (`.btn--primary`)**: `--blue` background, `--card` text, `border-radius: 999px`, `box-shadow: 0 6px 18px rgba(35, 72, 230, 0.22)`. Hover lifts `2px`; `:active` scales to `0.98` (`100ms`).
- **Secondary Link Button (`.btn--secondary`)**: Transparent background, `--blue` text, `::after { content: " ↗"; }`.
- **Status Chips (`.chip`)**: `font-family: var(--font-mono); font-size: 12px; border-radius: 999px;`, `10%` opacity background + full-colour text + `13px` inline SVG icon (`--ok`, `--warn`, `--bad`).
- **Handwritten Callouts (`.handwritten-callout`)**: `font-family: var(--font-hand); font-weight: 700; font-size: 1.3rem; color: var(--orange); transform: rotate(-1deg);` with a tiny `24x20` curved SVG arrow pointing toward the related field (use `--ok` for success notes like `"Sent ✓"`).
- **Floating Pill Nav (`.pill-nav`)**: `rgba(255, 255, 255, 0.9)` + `backdrop-filter: blur(12px)`, `1px solid var(--line)`, brand name with `.brand-dot { color: var(--orange); }`, links in `--text-2`, active pill in `--blue` (`rgba(35, 72, 230, 0.08)` background).

---

## 5. Skeuomorphic Thermal Receipt Pattern (Optional Module)

For payment/audit confirmations, use a paper-themed modal (`.printer-modal-card`) with:
- Recessed ink printer mouth (`.printer-slot`: `height: 14px; border-radius: 999px; background: var(--ink);`)
- `overflow: hidden` chute (`.receipt-chute`)
- Crisp `#ffffff` paper (`.receipt-paper`) with SVG-masked sawtooth top/bottom edges (`9px` height)
- Stepped mechanical feed `@keyframes thermalPrintFeed` (`2s cubic-bezier(0.22, 0.61, 0.36, 1)`) with `prefers-reduced-motion: reduce` fallback.

---

## 6. Responsive Breakpoints

- `<= 1024px`: Two-column split layouts (`.auth-grid`, `.send-layout`, `.home-hero`) collapse to `1fr`.
- `<= 600px`: Hide secondary nav labels, shrink illustration `max-width` to `250px`, and make `.btn` `width: 100%` (keeping `.btn--sm` `width: auto`).

