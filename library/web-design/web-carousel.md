---
id: web-carousel
title: Carousel without libraries
category: web-design
tags: [carousel, slider, scroll-snap, vanilla-js, rtl, autoplay]
summary: Build a carousel with CSS scroll-snap and 25 lines of JS: prev and next buttons, dots, RTL support, optional autoplay with pause.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Carousel without libraries

**Use when:** a horizontal rail of products, testimonials or images needs swipe on touch and buttons on desktop, without Swiper or Slick.

## Quick start
```html
<section class="carousel" aria-roledescription="carousel" aria-label="New arrivals">
  <div class="track" tabindex="0">
    <article class="slide" aria-roledescription="slide" aria-label="1 of 6">...</article>
    <article class="slide" aria-roledescription="slide" aria-label="2 of 6">...</article>
  </div>
  <div class="ctrls">
    <button class="cbtn prev" aria-label="Previous">&lsaquo;</button>
    <div class="dots" role="group" aria-label="Choose slide"></div>
    <button class="cbtn next" aria-label="Next">&rsaquo;</button>
  </div>
</section>
```

## Snippet
```css
.track { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 2 * 20px) / 3); gap: 20px;
  overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; overscroll-behavior-x: contain;
  scrollbar-width: none; padding-block: 4px; }
.track::-webkit-scrollbar { display: none; }
.slide { scroll-snap-align: start; border-radius: 22px; background: var(--cm-surface); min-height: 280px; }
@media (max-width: 900px) { .track { grid-auto-columns: 70%; } }
.ctrls { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 20px; }
.cbtn { width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--cm-line); background: var(--cm-bg); font-size: 22px; }
.cbtn:disabled { opacity: .35; }
[dir=rtl] .cbtn { transform: scaleX(-1); }
.dots { display: flex; gap: 8px; }
.dots button { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 999px; background: var(--cm-line); transition: width .3s var(--cm-ease), background .3s; }
.dots button[aria-current=true] { width: 24px; background: var(--cm-ink); }
@media (prefers-reduced-motion: reduce) { .track { scroll-behavior: auto; } }
```
```js
document.querySelectorAll('.carousel').forEach(c => {
  const track = c.querySelector('.track'), slides = [...track.children], dots = c.querySelector('.dots');
  const dir = () => getComputedStyle(c).direction === 'rtl' ? -1 : 1;
  const step = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
  c.querySelector('.prev').onclick = () => track.scrollBy({ left: -step() * dir() });
  c.querySelector('.next').onclick = () => track.scrollBy({ left: step() * dir() });
  slides.forEach((s, i) => dots.append(Object.assign(document.createElement('button'),
    { ariaLabel: `Slide ${i + 1}`, onclick: () => s.scrollIntoView({ block: 'nearest', inline: 'start' }) })));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio > .6) {
    const i = slides.indexOf(e.target); [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === i)); } }),
    { root: track, threshold: .6 });
  slides.forEach(s => io.observe(s));
  const edge = () => { const x = Math.abs(track.scrollLeft), max = track.scrollWidth - track.clientWidth;
    c.querySelector('.prev').disabled = x < 4; c.querySelector('.next').disabled = x > max - 4; };
  track.addEventListener('scroll', edge, { passive: true }); edge();
});
```

## Core moves
- Native scrolling = momentum, swipe, trackpad and keyboard scrolling for free.
- RTL: `scrollLeft` is negative in RTL in modern browsers, so use `Math.abs` and flip `scrollBy` direction.
- Show part of the next slide (70% width on mobile) so users know they can swipe.
- Autoplay only for non-essential content, 5 s+ per slide, with a visible pause button, and stop on hover, focus and reduced motion.
- Use `aria-roledescription` and "n of m" labels on slides.

## Pitfalls
- Libraries adding 40 KB for what scroll-snap does natively.
- `scroll-snap-type: x mandatory` with slides wider than the viewport: content becomes unreachable; keep slides narrower.
- Infinite loops by cloning slides confuse screen readers: prefer a finite track.

## Done when
- [ ] Swipe, buttons, dots and Shift+wheel all move the track.
- [ ] Buttons disable at the ends in LTR and RTL.
- [ ] No horizontal page scroll created by the carousel.
