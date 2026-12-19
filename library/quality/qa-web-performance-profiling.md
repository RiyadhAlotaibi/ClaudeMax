---
id: qa-web-performance-profiling
title: Web Performance Profiling
category: quality
tags: [web-performance, core-web-vitals, lighthouse, devtools]
summary: Measure and fix Core Web Vitals (LCP, INP, CLS) with Lighthouse, DevTools Performance and real-user data, with budgets in CI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Web Performance Profiling

**Use when:** A site or store feels slow, Search Console flags Core Web Vitals, or you are preparing a launch.

## Quick start
```bash
npx lighthouse https://riyadhshop.sa --preset=desktop --output html --output-path ./lh.html
npx @lhci/cli autorun --collect.url=http://localhost:3000 --assert.preset=lighthouse:recommended
```
```js
// Real-user monitoring with web-vitals
import { onLCP, onINP, onCLS } from 'web-vitals/attribution';
const send = (m) => navigator.sendBeacon('/rum', JSON.stringify({ name: m.name, value: m.value, id: m.id, attr: m.attribution }));
onLCP(send); onINP(send); onCLS(send);
```

## Core moves
- Targets at p75 of real users: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- Lab tools (Lighthouse, DevTools) find causes; field data (CrUX, PageSpeed Insights, your RUM) proves impact.
- LCP: preload the hero image (`<link rel=preload as=image fetchpriority=high>`), serve AVIF/WebP with correct sizes, avoid client-only rendering of the hero.
- Fonts: `font-display: swap`, preload the main Arabic and Latin WOFF2 files, subset with `unicode-range`.
- CLS: set `width`/`height` or `aspect-ratio` on images and embeds, reserve space for banners.
- INP: break long tasks (over 50 ms) with `scheduler.yield()` or `setTimeout`, defer third-party scripts, avoid heavy work in input handlers.
- DevTools Performance panel with 4x CPU throttling and Slow 4G mimics mid-range phones.
- Budgets in CI with Lighthouse CI assertions, e.g. `largest-contentful-paint` max 2500 and total JS under 200 KB gzipped.

## Pitfalls
- Optimizing a Lighthouse score on a fast desktop while real users are on mid-range Android phones.
- Lazy-loading the LCP image (`loading=lazy` on the hero) makes LCP worse.
- Third-party tags (chat, pixels, A/B tools) added after launch destroy INP; review them quarterly.
- Measuring once; results vary, take the median of 5 runs.

## Done when
- [ ] p75 field LCP, INP and CLS are in the good range.
- [ ] Lighthouse CI budgets run on every PR.
- [ ] RUM data is collected and charted.
- [ ] Hero image and fonts are preloaded and correctly sized.
