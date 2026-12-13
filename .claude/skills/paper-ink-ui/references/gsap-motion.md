# GSAP 3 Motion System Reference

Load **GSAP 3** + **MotionPathPlugin** (no paid Club GSAP plugins required):

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/MotionPathPlugin.min.js"></script>
```

---

## 1. Timeline Tracking & Cleanup

Track every created timeline/tween in an array and revert `gsap.matchMedia()` when leaving a screen so no loops or orphaned tweens leak:

```js
const activeTimelines = [];
let mm = null;

function track(tl) {
  activeTimelines.push(tl);
  return tl;
}

export function killActiveMotion() {
  while (activeTimelines.length) {
    const tl = activeTimelines.pop();
    if (tl && typeof tl.kill === "function") tl.kill();
  }
  if (mm) {
    mm.revert();
    mm = null;
  }
}
```

---

## 2. Screen Enter: Ink Draw-In (`enterScreen`)

Use `strokeDasharray` + `strokeDashoffset` for a calm `"ink being drawn"` reveal:
1. Fade transition veil (`0.14s` `power2.out`) and swap DOM.
2. Stagger `.ink-stroke` paths (`0.75s`, `stagger: 0.035`, `power2.out`).
3. Draw `.heading-swoosh path` left → right (`0.45s`, `power3.out`).
4. Fade in `.ink-label` annotations (`0.35s`).
5. Rise cards `12px → 0` (`0.4s`, `power2.out`).

Under `prefers-reduced-motion: reduce`, skip the veil and draw-in and render the final DOM state immediately.

---

## 3. Idle Loops (`idleBreath` & `blink`)

Keep **at most 3 loops** active per screen, wrapped in `gsap.matchMedia()`:
- **Torso breathing**: `#torso` `scaleY: 1.018`, `duration: 2.8`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`.
- **Ambient glow drift**: `.glow-blob` `x: ±28`, `y: ±22`, `duration: 24`, `repeat: -1`, `yoyo: true`.
- **Random blink**: `#eyes` `scaleY: 0.1 → 1`, `repeat: -1`, `repeatDelay: gsap.utils.random(2.2, 5, 0.2)`.

---

## 4. Interaction & Data Moments

- **`countUp(el, targetAmount, formatter)`**: Tween `{ val: 0 }` → `targetAmount` over `0.8s` (`power2.out`), updating `el.textContent` with `Intl.NumberFormat` on each tick.
- **`coverEyes()` / `uncoverEyes()`**: Call `gsap.killTweensOf(["#armL", "#armR"])` first, then rotate `#armL` and `#armR` around exact `svgOrigin` shoulder coordinates (`power2.out`, `0.28s`). Bind `coverEyes` to `focus` and `uncoverEyes` to `blur` (never re-trigger on every `input` keystroke).
- **`coinTransfer()`**: Move `#flying-coin` (ink circle with accent symbol) along `#coin-path` via `MotionPathPlugin` (`power2.inOut`, `0.9s`), tilting `#head` around explicit neck `svgOrigin`.
- **`success()`**: Briefly apply `.is-glow-ok` (`--ok` border glow) to the receiving container and settle the coin.
- **`failure()`**: Glide the coin back along `#coin-path` (`start: 0.65, end: 0`, `power2.out`) and show an orange handwritten callout.

