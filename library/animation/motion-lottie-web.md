---
id: motion-lottie-web
title: Lottie on the web
category: animation
tags: [lottie, dotlottie, after-effects, bodymovin, svg]
summary: Ship After Effects animations to the web with dotLottie or lottie-web, with lazy loading, scroll control and theming.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lottie on the web

**Use when:** a designer delivers an After Effects or LottieFiles animation (icons, empty states,
success checkmarks, hero illustrations) that must play crisp at any size.

## Quick start
```bash
npm i @lottiefiles/dotlottie-web   # (ask first) canvas renderer, supports .lottie and .json
```
```html
<canvas id="hero-anim" style="width:320px;height:320px"></canvas>
<script type="module">
  import { DotLottie } from "@lottiefiles/dotlottie-web";
  const anim = new DotLottie({
    canvas: document.getElementById("hero-anim"),
    src: "/anim/success.lottie", autoplay: false, loop: false,
  });
  const io = new IntersectionObserver(([e]) => e.isIntersecting ? anim.play() : anim.pause());
  io.observe(anim.canvas);
</script>
```
Classic SVG renderer:
```js
import lottie from "lottie-web/build/player/lottie_light";
const a = lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: true, path: "/anim/badge.json" });
```

## Core moves
- Prefer `.lottie` (zipped, often 60 to 80 percent smaller than JSON) and the dotLottie player.
- Use `lottie_light` build when the file has no expressions. It is about half the size.
- Scrub with scroll: `anim.setFrame(progress * anim.totalFrames)` from a ScrollTrigger `onUpdate`.
- Segments: `a.playSegments([0, 45], true)` for an idle loop, then `[45, 90]` for a success state.
- Theme colors: dotLottie themes, or edit hex values in JSON (`"c":{"k":[r,g,b,1]}` with 0 to 1 channels) at build time.
- Speed and direction: `setSpeed(1.5)`, `setDirection(-1)` for a reverse on hover-out.
- Keep files under 150 KB. Ask designers to avoid raster images, masks on large layers and heavy effects.

## Pitfalls
- AE effects like Gaussian blur, glow and 3D layers do not export. Check the LottieFiles preview before integrating.
- Autoplaying many Lotties at once burns CPU. Play only those in view and pause the rest.
- SVG renderer with hundreds of layers gets slow on mobile. Switch to canvas.
- Text layers export as shapes or need fonts embedded. Arabic text should be converted to shapes in AE first.

## Done when
- [ ] Animation file is .lottie or minified JSON under 150 KB.
- [ ] Plays only while visible.
- [ ] Static poster frame shown for reduced motion (`setFrame(last)` without playing).
- [ ] Colors match the active ClaudeMax theme.
