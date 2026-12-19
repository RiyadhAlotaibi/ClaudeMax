---
id: motion-marquee
title: Marquee and infinite tickers
category: animation
tags: [marquee, ticker, logos, infinite-scroll, rtl]
summary: Build seamless infinite marquees for logos, offers and testimonials, with RTL direction, hover pause and no JS.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Marquee and infinite tickers

**Use when:** a strip of partner logos, a free-shipping offer bar or testimonial cards should
scroll endlessly.

## Quick start
```html
<div class="marquee" style="--speed: 40s">
  <ul class="marquee-track">
    <li>شحن مجاني فوق 200 ريال</li><li>Free returns 14 days</li><li>دفع آمن</li>
    <!-- duplicate set for the seamless loop -->
    <li aria-hidden="true">شحن مجاني فوق 200 ريال</li><li aria-hidden="true">Free returns 14 days</li><li aria-hidden="true">دفع آمن</li>
  </ul>
</div>
```
```css
.marquee { overflow: clip; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.marquee-track { display: flex; gap: 3rem; width: max-content; padding: 0; margin: 0; list-style: none;
  animation: marquee var(--speed) linear infinite; }
.marquee:hover .marquee-track, .marquee:focus-within .marquee-track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(calc(-50% - 1.5rem)); } }   /* half the track plus half the gap */
[dir="rtl"] .marquee-track { animation-direction: reverse; }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; flex-wrap: wrap; width: auto; } }
```

## Core moves
- Duplicate the content once and translate by -50 percent. Account for the gap (half of it) or the loop jumps.
- Mark the duplicate set `aria-hidden="true"` so screen readers read each item once.
- Speed by content length: about 40 to 60 px per second feels calm. Compute `--speed` as track width / 50 px.
- Edge fade with `mask-image` gives a premium look on any background.
- In RTL, reverse the direction so items enter from the left and move right, matching reading flow.
- Logo marquee: set `filter: grayscale(1) opacity(.6)` and restore on hover.
- Two rows in opposite directions add energy for testimonial walls.

## Pitfalls
- If one set is narrower than the viewport, a gap appears. Repeat items until one set exceeds 100vw.
- The `<marquee>` element is obsolete and inaccessible. Never use it.
- Images without fixed width shift the track while loading. Set `width` and `height` attributes.
- Moving text that never stops fails WCAG 2.2.2. Provide pause on hover, focus, or a pause button.

## Done when
- [ ] Loop is seamless with no jump.
- [ ] Pauses on hover and focus.
- [ ] Duplicates hidden from assistive tech.
- [ ] Reduced motion shows a static wrapped list.
