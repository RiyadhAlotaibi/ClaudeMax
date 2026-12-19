---
id: web-performance-cwv
title: Performance budget and Core Web Vitals
category: web-design
tags: [performance, core-web-vitals, lcp, inp, cls, budget]
summary: Hit good Core Web Vitals (LCP under 2.5 s, INP under 200 ms, CLS under 0.1) with a written budget, measurement commands and fixes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Performance budget and Core Web Vitals

**Use when:** before launch, after adding heavy features, or when Search Console flags poor URLs.

## Quick start
```bash
npx lighthouse https://example.com --preset=desktop --view          # (ask first)
npx lighthouse https://example.com --form-factor=mobile --throttling-method=simulate --output=json --output-path=lh.json   # (ask first)
```
```js
// npm i web-vitals (ask first), then in your client entry:
import { onLCP, onINP, onCLS } from 'web-vitals';
const send = m => navigator.sendBeacon('/api/vitals', JSON.stringify({ name: m.name, value: m.value, id: m.id, page: location.pathname }));
onLCP(send); onINP(send); onCLS(send);
```

## Budget (mobile, 4G)
| Metric | Target |
| --- | --- |
| LCP | under 2.5 s (aim 1.8 s) |
| INP | under 200 ms |
| CLS | under 0.1 |
| TTFB | under 800 ms |
| JS per page (gzip) | under 150 KB |
| CSS (gzip) | under 50 KB |
| Fonts | max 3 files, WOFF2, under 120 KB total |
| Hero image | under 200 KB |

## Fixes by metric
- LCP: preload or `fetchpriority="high"` on the hero image; no lazy loading above the fold; server render the hero text; CDN with caching; inline critical CSS.
- INP: break long tasks (`await scheduler.yield?.()` or `setTimeout(0)` chunks); debounce input handlers; avoid layout thrash (read then write); move heavy work to a Web Worker.
- CLS: `width` and `height` (or `aspect-ratio`) on every image, iframe and video; reserve space for banners and ads; `font-display: swap` with metric-matched fallbacks (`size-adjust`).

## Snippet
```css
@font-face { font-family: "Inter Fallback"; src: local("Arial"); size-adjust: 107%; ascent-override: 90%; }
body { font-family: "Inter", "Inter Fallback", system-ui, sans-serif; }
.below-fold { content-visibility: auto; contain-intrinsic-size: auto 800px; }
```
```html
<link rel="preconnect" href="https://cdn.example.com" crossorigin>
<img src="/hero.avif" width="1600" height="900" alt="..." fetchpriority="high" decoding="async">
<script src="/app.js" type="module" defer></script>
```

## Core moves
- Measure field data (CrUX, Search Console, the beacon above) not just lab Lighthouse.
- Every third-party script must justify its cost; load chat widgets and analytics after interaction or idle.
- Ship modern JS only (`type="module"`), code split per route.
- Cache static assets 1 year with hashed filenames: `Cache-Control: public, max-age=31536000, immutable`.
- Add a CI budget check (Lighthouse CI `assertions`) so regressions fail the build.

## Pitfalls
- Lazy loading the LCP image: delays it by seconds.
- Animating `width`, `top` or `box-shadow` on scroll: animate `transform` and `opacity`.
- Huge hydration bundles for static content: use islands (Astro) or server components.

## Done when
- [ ] Mobile Lighthouse Performance 90+ on home, listing, product and checkout.
- [ ] Field p75 LCP, INP and CLS in "good" for 28 days.
- [ ] Budget enforced in CI.
