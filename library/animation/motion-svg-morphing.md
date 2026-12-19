---
id: motion-svg-morphing
title: SVG morphing
category: animation
tags: [svg, morph, path, flubber, morphsvg]
summary: Morph one SVG shape into another with CSS d transitions, GSAP MorphSVG or flubber for icons, blobs and logo moments.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SVG morphing

**Use when:** an icon changes meaning (play to pause, menu to close), a blob background breathes,
or a logo transforms into another shape.

## Quick start (GSAP MorphSVG, free since 3.13)
```js
import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
gsap.registerPlugin(MorphSVGPlugin);

gsap.to("#blob", {
  morphSVG: { shape: "#blob-2", type: "rotational" },
  duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true,
});
```

## CSS only (Chrome, Firefox; Safari partial)
```css
.icon path { d: path("M4 6h16M4 12h16M4 18h16"); transition: d 300ms cubic-bezier(.2,.7,.2,1); }
.icon.open path { d: path("M6 6L18 18M6 12h0M6 18L18 6"); }
```
CSS `d` morphing needs both paths to have the same number and type of commands.

## flubber (any two shapes, no plugin)
```js
import { interpolate } from "flubber";   // npm i flubber (ask first)
const mix = interpolate(pathA, pathB, { maxSegmentLength: 2 });
animate(0, 1, { duration: 0.8, onUpdate: t => el.setAttribute("d", mix(t)) });   // Motion animate
```

## Core moves
- Design both shapes with the same point count when possible. It gives the smoothest morph.
- MorphSVG `shapeIndex` controls which point maps to which. Use `"auto"` or tune with `findShapeIndex()` in dev.
- `type: "rotational"` avoids shapes collapsing through the middle on organic blobs.
- Convert `<circle>`, `<rect>`, `<polygon>` to paths first (`MorphSVGPlugin.convertToPath("circle")`).
- Keep blob loops slow: 6 to 12 s with `sine.inOut` feels luxurious, under 3 s feels nervous.
- For icon toggles, a 250 to 350 ms morph is enough. Pair it with `aria-label` updates.

## Pitfalls
- CSS `d` transitions fail silently when command counts differ. The shape just jumps.
- Morphing filled Arabic calligraphy into Latin text produces messy intermediate frames. Cross-fade instead.
- Large morphing paths with filters (blur, drop-shadow) repaint every frame. Rasterize the filter or drop it.
- Safari does not animate the CSS `d` property. Use GSAP or flubber for Safari users.

## Done when
- [ ] Morph is smooth with no self-intersection flashes.
- [ ] Works in Safari through a JS path.
- [ ] Icon toggles update accessible labels.
- [ ] Decorative blob loops pause offscreen and under reduced motion.
