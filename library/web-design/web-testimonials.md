---
id: web-testimonials
title: Testimonials
category: web-design
tags: [testimonials, reviews, social-proof, marquee, quotes, rating]
summary: Show customer proof as a serif quote spotlight, a masonry wall or an infinite CSS marquee that pauses on hover and respects reduced motion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Testimonials

**Use when:** a page needs social proof: customer quotes, ratings, reviews, or creator endorsements.

## Quick start
```html
<section class="proof">
  <figure class="spot">
    <blockquote><p>We moved our store to RiyadhShop and checkout time <em>halved</em> in a week.</p></blockquote>
    <figcaption><img src="/t/noura.webp" width="48" height="48" alt=""><span><b>Noura A.</b><br>Founder, Ward Studio</span></figcaption>
  </figure>
  <div class="marquee" aria-label="Customer reviews">
    <ul class="track" role="list">
      <li class="tcard"><p class="stars" aria-label="5 out of 5">5.0</p><p>Fast delivery, lovely packaging.</p><b>Sara, Jeddah</b></li>
      <!-- 6 to 10 items -->
    </ul>
  </div>
</section>
```

## Snippet
```css
.spot { max-width: 860px; margin: 0 auto 64px; text-align: center; }
.spot blockquote p { font-family: "Instrument Serif", serif; font-size: clamp(28px, 4vw, 46px); line-height: 1.15; }
.spot em { color: var(--cm-accent); }
.spot figcaption { display: inline-flex; gap: 12px; align-items: center; margin-top: 24px; text-align: start; font-size: 14px; }
.spot img { border-radius: 999px; }
.marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.track { display: flex; gap: 16px; width: max-content; padding: 0; animation: scroll 40s linear infinite; }
.marquee:hover .track, .marquee:focus-within .track { animation-play-state: paused; }
@keyframes scroll { to { transform: translateX(-50%); } }
[dir=rtl] .track { animation-direction: reverse; }
.tcard { width: 320px; padding: 22px; border-radius: 22px; background: var(--cm-surface); border: 1px solid var(--cm-line); display: grid; gap: 10px; }
.stars { color: var(--cm-accent); font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .track { animation: none; flex-wrap: wrap; width: auto; } .marquee { mask-image: none; } }
```
```js
// duplicate items once so the -50% loop is seamless; clones hidden from AT
const track = document.querySelector('.track');
[...track.children].forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });
```

## Variations
- Masonry wall: `columns: 3 280px; column-gap: 16px;` and `.tcard { break-inside: avoid; margin-bottom: 16px; }`.
- Video testimonials: poster image card with a play button that opens a dialog (see `web-modal`).
- Rating summary: big "4.8" in serif, star bar, "from 1,240 reviews", linking to the review platform.

## Core moves
- Real names, role or city, and a photo raise trust; get written permission.
- Short quotes (under 30 words) with one highlighted phrase.
- Add `Review` / `AggregateRating` JSON-LD only for reviews actually shown on the page.
- Marquee duration around 6 s per card; pause on hover and focus.
- Place proof next to the decision point: under pricing, beside the checkout button, after the hero.

## Pitfalls
- Fake or invented testimonials: never. Use real ones or leave the section out.
- Marquee without reduced motion fallback: causes discomfort for some users.
- Clones read twice by screen readers: `aria-hidden="true"` on duplicates.

## Done when
- [ ] Every quote is real and attributed.
- [ ] Marquee pauses on hover and stops with reduced motion.
- [ ] Section readable at 360 px.
