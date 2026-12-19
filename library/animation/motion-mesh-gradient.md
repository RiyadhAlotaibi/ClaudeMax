---
id: motion-mesh-gradient
title: Animated mesh gradients
category: animation
tags: [mesh-gradient, blur, blobs, background, aurora]
summary: Create soft animated mesh and aurora gradient backgrounds with blurred blobs that move on the GPU only.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animated mesh gradients

**Use when:** a hero, pricing section or app splash needs the soft, multi-color mesh look (Stripe,
Apple style) that slowly shifts behind content. This playbook covers the motion, brand-gradients-waves covers static palettes.

## Quick start
```html
<div class="mesh" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
```
```css
.mesh { position: absolute; inset: 0; overflow: clip; z-index: -1; background: var(--cm-bg); isolation: isolate; }
.mesh i {
  position: absolute; width: 55vmax; aspect-ratio: 1; border-radius: 50%;
  filter: blur(80px); opacity: .7; mix-blend-mode: normal; will-change: transform;
  animation: orbit 22s ease-in-out infinite alternate;
}
.mesh i:nth-child(1) { background: #F3D27A; top: -20%; left: -10%; }
.mesh i:nth-child(2) { background: #E8A0B4; top: 10%; right: -15%; animation-duration: 26s; animation-delay: -6s; }
.mesh i:nth-child(3) { background: #22C9A0; bottom: -25%; left: 20%; animation-duration: 30s; animation-delay: -12s; }
.mesh i:nth-child(4) { background: #6D28D9; bottom: -10%; right: 10%; opacity: .45; animation-duration: 34s; }
@keyframes orbit {
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(12vmax, 8vmax) scale(1.15); }
  100% { transform: translate(-8vmax, 14vmax) scale(.9); }
}
.mesh::after { content: ""; position: absolute; inset: 0; background: url(/img/noise.png); opacity: .05; }
```

## Core moves
- Blobs are plain circles with heavy blur. Only `transform` animates, so the GPU composites without repaint.
- 3 to 5 blobs is enough. Give each a different duration and a negative delay so the pattern never repeats visibly.
- Theme it from tokens: `background: var(--cm-accent)` and `var(--cm-accent-2)` so `data-theme` swaps the palette.
- For light themes (shop, rose) lower opacity to .35 to .5 so text stays readable.
- Static alternative: export one frame as an AVIF under 40 KB and use it for reduced motion and low-end devices.
- WebGL meshes (see motion-webgl-shader-bg) look richer but cost more battery. Use CSS first.

## Pitfalls
- `filter: blur()` on blobs that also change size every frame is costly on old Android. Animate translate only there.
- `mix-blend-mode` on many layers forces extra compositing. Keep `normal` unless the effect demands `screen`.
- Text over bright blobs fails contrast. Add a translucent surface (`background: color-mix(in oklab, var(--cm-bg) 70%, transparent)`) behind copy.
- Blur radius is resolution dependent. Use vmax units for blob size so the look holds from mobile to 4K.

## Done when
- [ ] Only transform animates (verify with DevTools Rendering, Paint flashing).
- [ ] Text contrast passes 4.5:1 over the brightest frame.
- [ ] Palette comes from theme tokens.
- [ ] Reduced motion shows a static frame.
