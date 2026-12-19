---
id: motion-wavy-gradient-themes
title: Wavy gradient backgrounds per theme
category: animation
tags: [waves, gradient, svg, themes, gold, rose, emerald, mint, grape]
summary: Layer animated SVG waves filled with gold, rose, emerald, mint and grape gradients that follow the ClaudeMax theme.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Wavy gradient backgrounds per theme

**Use when:** a section divider, hero footer or splash screen needs flowing waves in the brand
palette, switching automatically with `data-theme`. Static gradient and wave design lives in brand-gradients-waves.

## Quick start
```html
<div class="waves" aria-hidden="true">
  <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
    <defs>
      <linearGradient id="wg" x1="0" x2="1">
        <stop offset="0" stop-color="var(--w1)"/><stop offset=".5" stop-color="var(--w2)"/><stop offset="1" stop-color="var(--w3)"/>
      </linearGradient>
    </defs>
    <g class="layer l1"><path d="M0 120 Q 360 40 720 120 T 1440 120 T 2160 120 T 2880 120 V200 H0Z" fill="url(#wg)" opacity=".35"/></g>
    <g class="layer l2"><path d="M0 140 Q 360 80 720 140 T 1440 140 T 2160 140 T 2880 140 V200 H0Z" fill="url(#wg)" opacity=".6"/></g>
    <g class="layer l3"><path d="M0 165 Q 360 125 720 165 T 1440 165 T 2160 165 T 2880 165 V200 H0Z" fill="url(#wg)"/></g>
  </svg>
</div>
```
```css
.waves svg { width: 100%; height: 180px; display: block; }
.waves .layer { animation: wave 16s linear infinite; }
.waves .l2 { animation-duration: 22s; animation-direction: reverse; }
.waves .l3 { animation-duration: 30s; }
@keyframes wave { to { transform: translateX(-1440px); } }

[data-theme="gold"]      { --w1: #8C6A2B; --w2: #F3D27A; --w3: #B8892F; }
[data-theme="royal-gold"]{ --w1: #5C430F; --w2: #D4AF37; --w3: #FFF1C1; }
[data-theme="rose"]      { --w1: #B76E79; --w2: #F4C2C2; --w3: #E8A0B4; }
[data-theme="emerald"]   { --w1: #064E3B; --w2: #10B981; --w3: #A7F3D0; }
[data-theme="mint"]      { --w1: #22C9A0; --w2: #C8F58A; --w3: #E9FFF5; }
[data-theme="grape"]     { --w1: #2E0A3A; --w2: #6D28D9; --w3: #C084FC; }
```

## Core moves
- Each path is two periods wide (2880 units) and translates by exactly one period (1440), so the loop is seamless.
- Three layers at different speeds and opacities create depth. Reverse the middle layer for a gentle cross current.
- `preserveAspectRatio="none"` stretches waves to any width without recalculating paths.
- CSS variables inside `stop-color` work in modern browsers, so the theme switch is instant.
- Flip the SVG (`transform: scaleY(-1)`) to use it as a top divider.
- For RTL pages, keep the direction. Waves are decorative and do not carry reading order.

## Pitfalls
- A mismatch between the translate distance and the path period causes a visible jump each loop.
- Large SVG waves animated with `d` or SMIL repaint heavily. Animate the group transform only.
- Waves taller than 25 vh behind text reduce readability. Keep them at the section edges.
- Some older Safari versions ignore `var()` in SVG presentation attributes. Set `style="stop-color: var(--w1)"` as a fallback.

## Done when
- [ ] Loop is seamless at 1x and 0.25x playback in DevTools Animations.
- [ ] All six themes render their palette.
- [ ] Only transform animates.
- [ ] Reduced motion stops the waves.
