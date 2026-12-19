---
id: motion-gsap-timelines
title: GSAP core timelines
category: animation
tags: [gsap, timeline, sequencing, labels, stagger]
summary: Sequence luxury entrance choreography with GSAP timelines, defaults, labels, position parameters and staggers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GSAP core timelines

**Use when:** several elements must animate in a precise, editable order (hero entrance, modal
open, product reveal) and CSS delays become unmanageable.

## Quick start
```bash
npm i gsap   # (ask first) GSAP 3.13+, all plugins included and free
```
```js
import { gsap } from "gsap";

const tl = gsap.timeline({ defaults: { duration: 0.9, ease: "expo.out" }, paused: true });
tl.from(".nav", { y: -20, autoAlpha: 0 })
  .from(".hero-title .line", { yPercent: 110, stagger: 0.08 }, "-=0.5")
  .addLabel("content")
  .from(".hero-sub", { y: 16, autoAlpha: 0 }, "content-=0.3")
  .from(".hero-cta", { scale: 0.92, autoAlpha: 0, ease: "back.out(1.6)" }, "content")
  .from(".hero-media", { clipPath: "inset(12% 12% 12% 12% round 28px)", duration: 1.4 }, 0.2);

document.fonts.ready.then(() => tl.play());
```

## Core moves
- Position parameter: `"<"` start with previous, `"<0.2"` 0.2 s after previous start, `"-=0.4"` overlap, `"label+=0.1"`, or an absolute number.
- Set `defaults` once on the timeline so every tween shares duration and ease.
- `autoAlpha` animates opacity and toggles `visibility`, so hidden elements stop catching clicks.
- Stagger objects: `stagger: { each: 0.06, from: "center", ease: "power2.in" }`.
- Control: `tl.play()`, `tl.reverse()`, `tl.timeScale(1.5)`, `tl.progress(0.5)`, `tl.seek("content")`.
- Nest timelines: build each section as a function returning a timeline, then `master.add(heroTl()).add(gridTl(), "-=0.3")`.
- Prevent flash before JS runs: hide with `.js .hero-title { visibility: hidden }` and reveal via `autoAlpha`.
- Debug with GSDevTools during development only.

## Pitfalls
- `from()` tweens on elements that re-render (React) jump back. Use `useGSAP()` from `@gsap/react` with a scope for cleanup.
- Starting before fonts load shifts line breaks mid-animation. Wait for `document.fonts.ready`.
- Animating `x` on elements that also have CSS transforms overwrites them. Let GSAP own the transform.
- Huge staggers (over 0.12 s each) on 20 items make the last one arrive late. Cap total stagger near 0.6 s.

## Done when
- [ ] One master timeline per page section, built from small functions.
- [ ] No content flash before the timeline plays.
- [ ] Timeline is killed or reverted on route change (`tl.kill()` or `ctx.revert()`).
- [ ] Reduced motion sets `tl.progress(1)` instead of playing.
