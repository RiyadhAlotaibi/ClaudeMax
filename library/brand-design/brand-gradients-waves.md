---
id: brand-gradients-waves
title: Gradients and wave backgrounds
category: brand-design
tags: [gradient, oklch, mesh, wave, svg, metallic, banding]
summary: Make smooth brand gradients, metallic gold, mesh glows and SVG waves without banding or muddy middles.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Gradients and wave backgrounds

**Use when:** a design needs gradient fills, a glowing hero background, a metallic gold effect or wave dividers in any ClaudeMax palette.

## Quick start
```css
/* Even blend, no grey middle: interpolate in OKLCH */
.hero { background: linear-gradient(in oklch 135deg, #C8F58A, #22C9A0); }

/* Royal gold metallic: light band, base, shadow, light again */
.gold { background: linear-gradient(115deg,#8C6B1F 0%,#D4AF37 28%,#F7E7A1 45%,#D4AF37 60%,#8C6B1F 100%); }

/* Mesh glow on noir */
.mesh { background:
  radial-gradient(40% 50% at 20% 20%, #E8A0B455, transparent 70%),
  radial-gradient(45% 55% at 80% 30%, #9B6BB055, transparent 70%),
  radial-gradient(50% 60% at 50% 90%, #D4AF3740, transparent 70%), #0B0B0C; }
```

## Palette gradient set
- gold: `#F3E3A6 > #C9A227 > #9A7B16`
- rose wave: `#FBE4EA > #E8A0B4 > #C2577A`
- emerald to mint: `#064E3B > #0F7B5F > #3CB88A > #A8E6CF`
- grape night: `#24112E > #3B1F4A > #9B6BB0`
- night tech: `#0F1311` base with `#C8F58A > #22C9A0` accents

## Wave divider
```svg
<svg viewBox="0 0 1440 120" preserveAspectRatio="none" style="display:block;width:100%;height:80px">
  <path d="M0 64C240 120 480 8 720 48s480 80 720 16V120H0Z" fill="#0F7B5F"/>
</svg>
```
Layer 2 or 3 waves with 20 to 40 percent opacity and shifted control points for depth.

## Core moves
- Use `in oklch` (supported in current Chrome, Safari, Firefox) to avoid desaturated middles between complementary hues.
- Add 2 to 3 percent noise to kill banding on large gradients: an SVG `feTurbulence` overlay at `opacity:.04`.
- Animate gradients by moving `background-position` on a 200 percent size background, 8 to 14 s, ease `cubic-bezier(.2,.7,.2,1)`; respect `prefers-reduced-motion`.
- Text on gradients: test contrast against the lightest stop, or add a scrim.
- For print, flatten gradients and check CMYK banding in proof.

## Pitfalls
- Gold made from one yellow-to-brown blend looks like mustard. Fix: use 5 stops with a bright highlight band.
- Rainbow gradients that fight the brand. Fix: stay within one palette or two adjacent hues.
- Heavy blur filters for glows tank mobile performance. Fix: use radial gradients, not `filter: blur` on large layers.

## Done when
- [ ] Gradients use brand stops only and render without banding at 1440 px.
- [ ] Text on gradients passes contrast at the lightest point.
- [ ] Animated versions respect reduced motion.
