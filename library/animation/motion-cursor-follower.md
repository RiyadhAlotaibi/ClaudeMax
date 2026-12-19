---
id: motion-cursor-follower
title: Cursor followers
category: animation
tags: [cursor, pointer, follower, lerp, blend-mode]
summary: Add a smooth custom cursor dot and ring with lerp, hover states and mix-blend-mode, desktop only and accessible.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cursor followers

**Use when:** a portfolio, luxury brand or agency site wants a custom cursor ring that trails the
pointer and grows over links and images.

## Quick start
```html
<div class="cur-dot" aria-hidden="true"></div><div class="cur-ring" aria-hidden="true"></div>
```
```css
.cur-dot, .cur-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999; border-radius: 50%; translate: -50% -50%; }
.cur-dot  { width: 6px; height: 6px; background: var(--cm-accent); }
.cur-ring { width: 36px; height: 36px; border: 1px solid var(--cm-accent); transition: width 300ms var(--cm-ease), height 300ms var(--cm-ease), background-color 300ms; }
.cur-ring.hover { width: 72px; height: 72px; background: color-mix(in oklab, var(--cm-accent) 15%, transparent); }
@media (hover: none), (prefers-reduced-motion: reduce) { .cur-dot, .cur-ring { display: none; } }
```
```js
const dot = document.querySelector(".cur-dot"), ring = document.querySelector(".cur-ring");
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`; }, { passive: true });
(function loop() {
  const k = 0.16;                       // lerp factor: lower trails more
  rx += (mx - rx) * k; ry += (my - ry) * k;
  ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a, button, [data-cursor]").forEach(el => {
  el.addEventListener("pointerenter", () => ring.classList.add("hover"));
  el.addEventListener("pointerleave", () => ring.classList.remove("hover"));
});
```

## Core moves
- Dot follows instantly, ring lerps (factor 0.12 to 0.2). The gap between them is the whole effect.
- Use `translate3d` on fixed elements and `translate: -50% -50%` to center without extra math.
- Hover states: grow the ring, show a label (`data-cursor="View"`), or invert with `mix-blend-mode: difference` on a white ring.
- Keep the native cursor visible. Hiding it (`cursor: none`) hurts usability and accessibility audits.
- Frame-rate independent lerp: `k = 1 - Math.pow(0.001, dt / 1000)` using the rAF delta.
- Pause the rAF loop when the tab is hidden (`document.visibilityState`).

## Pitfalls
- Animating `left` and `top` instead of transform causes layout every frame.
- Width and height transitions on the ring are fine because it is tiny. Do not do this on big elements.
- Followers on touch devices appear stuck at the last tap. Hide them with `(hover: none)`.
- Event listeners on hundreds of elements: use event delegation on `document` with `closest("a,button")`.

## Done when
- [ ] Hidden on touch devices and for reduced motion.
- [ ] Native cursor still visible.
- [ ] Only transforms update per frame.
- [ ] Hover state works on all links and buttons.
