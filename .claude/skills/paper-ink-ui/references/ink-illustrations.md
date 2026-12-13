# Ink Line-Art Illustrations & Puppet Rigging Reference

All illustrations are **hand-written inline SVGs** using `#111111` ink strokes (`2px–2.6px`, `stroke-linecap: round`, `stroke-linejoin: round`), paper-coloured fills (`#fdfcfa`) so the background shows through, diagonal hatching for shadows, and at most **1–2 accent colours** (`--blue` `#2348e6`, `--orange` `#f26b1d`).

---

## 1. SVG Filters & Hatching `<defs>`

Include these in every illustration `<svg>` and apply `filter="url(#<prefix>-wobble)"` to the main drawing `<g>`:

```xml
<defs>
  <filter id="sketch-wobble" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" seed="7" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="G" />
  </filter>

  <pattern id="sketch-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#111111" stroke-width="0.9" opacity="0.22" />
  </pattern>
</defs>
```

---

## 2. Character Puppet Rigging Rules

Every character exposes consistent group IDs so motion timelines work across screens:
- `#character-puppet` (outer wrapper)
- `#head`, `#eyes`, `#mouth`
- `#torso`
- `#armL`, `#armR`
- `#legL`, `#legR`

### Critical SVG Rigging Pitfalls to Avoid
1. **Render order for overlapping limbs**: If arms swing in front of the face (e.g., covering eyes during password entry), place `#armL` and `#armR` **after** `#head` in the SVG DOM so they aren't hidden behind `#head`'s `#fdfcfa` fill.
2. **Exact `svgOrigin` over CSS `transform-box`**: Never mix `transform="translate(...) scale(...)"` with `style="transform-box: fill-box"` on the same `<g>` — Chromium's `matrix` calculation shifts the element's bounding box. Draw characters in direct `viewBox` coordinates and pass explicit `svgOrigin: "x y"` in GSAP (e.g., shoulder coords `"138 136"` and `"202 136"`, or neck base `"230 148"`).
3. **Neck overlap**: Extend the neck rect `4px` behind the top of `#torso` so head tilts never expose a floating gap.

---

## 3. Handwritten `Caveat` + `JetBrains Mono` Annotations

Instead of floating geometric blobs, place **1–2 handwritten annotations** outside the illustration with curved ink arrows pointing at key details:

```js
function buildHandAnnotation({ x, y, title, caption, arrowPath, color = "#2348e6" }) {
  return svgEl("g", { class: "ink-label" }, [
    svgEl("path", {
      class: "ink-stroke",
      d: arrowPath,
      fill: "none",
      stroke: color,
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
    svgEl("text", {
      x, y, fill: color,
      "font-family": "'Caveat', cursive",
      "font-weight": "700",
      "font-size": "21",
      transform: `rotate(-2 ${x} ${y})`,
    }, [title]),
    caption ? svgEl("text", {
      x, y: Number(y) + 15, fill: "#8a8a8a",
      "font-family": "'JetBrains Mono', monospace",
      "font-size": "10",
    }, [caption]) : null,
  ]);
}
```

Keep annotations clear of `#head` and container edges (use `>= 36px` left margin inside `overflow: hidden` cards).

---

## 4. Stroke Draw-In Tagging

Add `class="ink-stroke"` to drawable `<path>`, `<circle>`, `<rect>`, and `<line>` elements so `motion.js` can animate them via `getTotalLength()` + `strokeDashoffset` on screen entry.

