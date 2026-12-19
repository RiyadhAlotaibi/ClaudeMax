---
id: motion-gold-shimmer
title: Gold shimmer and shine
category: animation
tags: [gold, shimmer, shine, metallic, text, luxury]
summary: Add metallic gold text, a moving shine sweep and glints on cards and buttons that read as real gold, not yellow.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Gold shimmer and shine

**Use when:** a luxury brand, premium badge, price or headline needs a metallic gold look with a
light sweep, as in the gold and royal-gold themes. Static metallic fills are in brand-gradients-waves.

## Quick start
```css
:root {
  --gold-metal: linear-gradient(100deg,
    #7A5A12 0%, #B8892F 18%, #F3D27A 32%, #FFF6D5 40%, #D4AF37 52%, #8C6A2B 70%, #E9C86B 88%, #7A5A12 100%);
}
.gold-text {
  background: var(--gold-metal); background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: gold-pan 6s ease-in-out infinite alternate;
}
@keyframes gold-pan { from { background-position: 0% 50%; } to { background-position: 100% 50%; } }

/* Shine sweep across a card or button */
.shine { position: relative; overflow: clip; }
.shine::after {
  content: ""; position: absolute; inset: -20% auto -20% -60%; width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255,246,213,.55), transparent);
  transform: skewX(-20deg) translateX(0); pointer-events: none;
  animation: sweep 3.6s cubic-bezier(.65,0,.35,1) infinite; animation-delay: 1.2s;
}
@keyframes sweep { 0% { transform: skewX(-20deg) translateX(0); } 40%, 100% { transform: skewX(-20deg) translateX(420%); } }
```

## Core moves
- Real gold has dark browns and near-white highlights, not just yellow. Use at least 6 stops from #7A5A12 to #FFF6D5.
- The sweep runs 40 percent of the cycle then rests, so it glints occasionally instead of flickering.
- For buttons, trigger the sweep on hover only: `.btn:hover::after { animation: sweep 900ms var(--cm-ease) 1; }`.
- Add depth to gold text with `filter: drop-shadow(0 1px 0 rgba(90,60,10,.35))`, never a blurry glow.
- Gold on dark (`noir`, `soft-dark`) looks richest. On white, darken the gradient start to #5C430F for contrast.
- Arabic gold headlines: keep the gradient on the whole word element, never per letter.
- Glints: a 6 px white four-point star SVG that scales from 0 to 1 and back over 900 ms, placed on corners.

## Pitfalls
- `background-clip: text` with a transparent color is invisible if the gradient fails. Add `@supports not (background-clip: text) { color: #B8892F; }`.
- Animating `background-position` on long paragraphs repaints. Use shimmer on headlines and badges only.
- Too many shining elements cheapen the effect. One shimmer per viewport.
- Pure #FFD700 reads as toy gold. Use the palette above.

## Done when
- [ ] Gold text passes contrast in its darkest gradient region.
- [ ] Shine rests most of the cycle and does not flicker.
- [ ] Fallback color exists for clip-text failures.
- [ ] Reduced motion keeps the gold, removes the movement.
