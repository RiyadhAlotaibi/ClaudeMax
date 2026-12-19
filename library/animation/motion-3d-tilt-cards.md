---
id: motion-3d-tilt-cards
title: Hover cards with 3D tilt
category: animation
tags: [3d, tilt, perspective, hover, card, glare]
summary: Tilt product and feature cards in 3D toward the pointer with perspective, depth layers and a moving glare.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hover cards with 3D tilt

**Use when:** product cards, pricing tiers or credit-card style badges should rotate subtly toward
the cursor with a light glare, on desktop.

## Quick start
```html
<div class="tilt"><div class="tilt-card">
  <img class="layer" style="--z: 40px" src="/p/watch.avif" alt="">
  <h3 class="layer" style="--z: 24px">Royal Oud</h3>
  <span class="glare"></span>
</div></div>
```
```css
.tilt { perspective: 900px; }
.tilt-card {
  --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 50%;
  position: relative; transform-style: preserve-3d; border-radius: 24px; overflow: clip;
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 500ms cubic-bezier(.2,.7,.2,1);
}
.tilt-card.active { transition-duration: 80ms; }
.tilt-card .layer { transform: translateZ(var(--z)); }
.glare { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light;
  background: radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,.55), transparent 55%); opacity: 0; transition: opacity 300ms; }
.tilt-card.active .glare { opacity: 1; }
```
```js
const MAX = 10; // degrees
document.querySelectorAll(".tilt-card").forEach(card => {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.classList.add("active");
    card.style.setProperty("--ry", `${(px - 0.5) * 2 * MAX}deg`);
    card.style.setProperty("--rx", `${(0.5 - py) * 2 * MAX}deg`);
    card.style.setProperty("--gx", `${px * 100}%`); card.style.setProperty("--gy", `${py * 100}%`);
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("active");
    card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg");
  });
});
```

## Core moves
- Max tilt 6 to 12 degrees. More makes text unreadable and feels toy-like.
- `perspective` 800 to 1200 px on the parent. Smaller values exaggerate the distortion.
- Short transition while moving (80 ms) smooths jitter, long transition on leave (500 ms) gives a graceful settle.
- `translateZ` on inner layers creates parallax depth inside the card. Needs `transform-style: preserve-3d`.
- Glare uses `soft-light` blend on light cards and `overlay` on dark gold cards.
- Mobile alternative: tilt from `DeviceOrientationEvent` only after an explicit user gesture and permission on iOS, or skip it.

## Pitfalls
- `overflow: hidden` flattens `preserve-3d` in some browsers. Use `overflow: clip` and test, or move the clip to an inner layer.
- Tilting in a grid causes cards to overlap neighbors at large angles. Add gap or reduce MAX.
- Text rendered on a rotated plane can blur. Keep the resting state at exactly 0deg.
- Reading `getBoundingClientRect` every move is fine for one card. Cache it on `pointerenter` for grids.

## Done when
- [ ] Resting state is perfectly flat and crisp.
- [ ] Only fine pointers get the effect.
- [ ] Inner layers show depth without clipping.
- [ ] Reduced motion disables tilt and glare.
