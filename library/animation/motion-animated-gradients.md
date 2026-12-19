---
id: motion-animated-gradients
title: Animated gradients
category: animation
tags: [gradient, css, property, conic, background]
summary: Animate linear, radial and conic gradients smoothly with @property, background-position and conic rotation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animated gradients

**Use when:** a button border, card edge, hero background or text needs a living gradient instead
of a flat fill.

## Quick start
```css
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@property --c1 { syntax: "<color>"; inherits: false; initial-value: #B8892F; }

/* Rotating gradient border */
.cm-ring {
  border: 1.5px solid transparent; border-radius: 999px;
  background:
    linear-gradient(var(--cm-surface), var(--cm-surface)) padding-box,
    conic-gradient(from var(--angle), #8C6A2B, #F3D27A, #B8892F, #8C6A2B) border-box;
  animation: spin 6s linear infinite;
}
@keyframes spin { to { --angle: 360deg; } }

/* Drifting background */
.cm-drift {
  background: linear-gradient(120deg, #0F1311, #1B2A22, #22C9A0, #C8F58A, #0F1311);
  background-size: 400% 400%;
  animation: drift 18s ease-in-out infinite alternate;
}
@keyframes drift { to { background-position: 100% 50%; } }

/* Color shift */
.cm-shift { background: radial-gradient(circle at 30% 20%, var(--c1), transparent 60%); transition: --c1 600ms; }
.cm-shift:hover { --c1: #E8A0B4; }
```

## Core moves
- Gradients cannot interpolate directly. Register custom properties with `@property` and animate those.
- `background-position` on an oversized gradient (300 to 400 percent) is the most compatible trick, but it repaints. Keep it on small or few elements.
- Conic rotation via `--angle` gives the luxe rotating border used on premium CTAs.
- Use `in oklch` for richer blends: `linear-gradient(in oklch 120deg, ...)` avoids grey middle tones between gold and rose.
- Slow is expensive-looking: 12 to 24 s per loop for backgrounds, 4 to 8 s for borders.
- For huge full-screen gradients, animate `transform` on a blurred, oversized pseudo-element instead (see motion-mesh-gradient).

## Pitfalls
- `@property` is required for `--angle`. Without it the value jumps. Supported in all evergreen browsers since 2024.
- Animating `background-position` on a full-viewport layer repaints every frame and drains mobile GPUs.
- Gradient banding on dark themes: add a 2 to 3 percent noise overlay (`background-image: url(noise.png)`, opacity .04).
- Neon-bright gradients clash with the house style. Keep saturation moderate and mix in the theme ink color.

## Done when
- [ ] Animated properties are registered with `@property`.
- [ ] Full-screen gradients animate via transform, not repaint.
- [ ] No visible banding on dark backgrounds.
- [ ] Loops pause for reduced motion.
