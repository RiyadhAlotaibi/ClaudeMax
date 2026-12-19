---
id: motion-canvas-particles
title: Particles on canvas
category: animation
tags: [canvas, particles, 2d, gold-dust, stars]
summary: Render thousands of drifting particles (gold dust, stars, confetti) on a 2D canvas with DPR scaling and frame-rate independence.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Particles on canvas

**Use when:** a hero needs floating gold dust, stars, snow, bubbles or a celebratory confetti
burst that DOM elements could not handle at scale.

## Quick start: gold dust
```html
<canvas id="dust" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
```
```js
const c = document.getElementById("dust"), ctx = c.getContext("2d");
let W, H, dpr, parts = [];
const COLORS = ["#F3D27A", "#D4AF37", "#FFF6D5", "#B8892F"];

function resize() {
  dpr = Math.min(devicePixelRatio, 2);
  W = c.clientWidth; H = c.clientHeight;
  c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.round((W * H) / 9000);          // density, not a fixed number
  parts = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 8, vy: -(Math.random() * 12 + 4),       // px per second
    a: Math.random() * Math.PI * 2, col: COLORS[(Math.random() * COLORS.length) | 0],
  }));
}
let last = performance.now(), running = true;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  ctx.clearRect(0, 0, W, H);
  for (const p of parts) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt * 2;
    if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
    ctx.globalAlpha = 0.45 + Math.sin(p.a) * 0.35;      // twinkle
    ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  if (running) requestAnimationFrame(frame);
}
new ResizeObserver(resize).observe(c);
new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) { last = performance.now(); requestAnimationFrame(frame); } }).observe(c);
```

## Core moves
- Scale by `devicePixelRatio` (capped at 2) and draw in CSS pixels via `setTransform`.
- Move in units per second times `dt` so speed is the same on 60 Hz and 120 Hz screens. Clamp `dt` to 50 ms after tab switches.
- Particle count from area (`W * H / 9000`) keeps density consistent from mobile to 4K.
- Batch by color: draw all particles of one color in a single path to cut state changes.
- Pre-render a soft glow sprite to an offscreen canvas and `drawImage` it instead of `shadowBlur`, which is slow.
- Confetti: `canvas-confetti` (`confetti({ particleCount: 120, spread: 70, colors: COLORS })`) for one-off bursts.
- Over 5,000 particles: move to WebGL (motion-webgl-shader-bg or three.js `Points`).

## Pitfalls
- `shadowBlur` per particle drops frames fast. Use sprites.
- Forgetting to stop the loop offscreen wastes battery on long pages.
- Canvas without `aria-hidden` and without a text alternative confuses screen readers. It is decoration, hide it.
- Resizing without resetting the transform compounds the scale and blurs everything.

## Done when
- [ ] Same speed on 60 Hz and 120 Hz displays.
- [ ] Sharp on retina, capped at DPR 2.
- [ ] Loop stops offscreen and for reduced motion.
- [ ] Holds 60 fps on a mid-range phone.
