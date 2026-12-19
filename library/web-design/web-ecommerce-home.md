---
id: web-ecommerce-home
title: E-commerce homepage
category: web-design
tags: [ecommerce, store, homepage, collections, merchandising, riyadhshop]
summary: Lay out a store homepage like RiyadhShop: announcement bar, sticky header, editorial hero, category tiles, product rails and trust strip.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# E-commerce homepage

**Use when:** building the front page of an online store (custom, Salla theme, Shopify section set) that must sell and feel premium.

## Quick start
```html
<div class="announce">Free delivery in Riyadh over 200 SAR</div>
<header class="header">logo, search, account, cart with badge</header>
<section class="hero-editorial">
  <div><p class="eyebrow">Autumn 2026</p><h1>Pieces made to <em>last</em></h1>
    <a class="btn" href="/shop/new">Shop new arrivals</a></div>
  <img src="/hero.avif" width="1400" height="1600" alt="Linen jacket on a model" fetchpriority="high">
</section>
<section class="tiles">category tiles</section>
<section class="rail" aria-label="Best sellers">product cards</section>
<section class="trust">Free returns 14 days, secure payment, Mada and Apple Pay</section>
```

## Snippet
```css
.announce { background: var(--cm-ink); color: var(--cm-bg); font-size: 12.5px; letter-spacing: .04em;
  text-align: center; padding: 9px 16px; }
.hero-editorial { display: grid; grid-template-columns: 1fr 1fr; min-height: 78svh; align-items: center; gap: 48px; }
.hero-editorial img { height: 100%; object-fit: cover; border-radius: 28px; }
.tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.tiles a { position: relative; aspect-ratio: 3/4; border-radius: 20px; overflow: hidden; }
.tiles span { position: absolute; inset-inline-start: 16px; bottom: 16px; background: var(--cm-bg);
  padding: 8px 16px; border-radius: 999px; font-size: 14px; }
.rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(240px, 1fr);
  gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; }
.rail > * { scroll-snap-align: start; }
@media (max-width: 860px) { .hero-editorial { grid-template-columns: 1fr; } .tiles { grid-template-columns: repeat(2, 1fr); } }
```

## Core moves
- Above the fold: announcement, header, hero with one CTA to new arrivals or the hero collection.
- 4 to 8 category tiles with real product photography, label in a white pill.
- Rails: Best sellers, New in, Back in stock. 8 to 12 products each, horizontal scroll on mobile.
- Trust strip with payment logos (Mada, Apple Pay, Visa, STC Pay, Tabby) and return policy.
- Sticky header gets `border-bottom: 1px solid var(--cm-line)` only after scroll (toggle `.scrolled`).
- Cart badge updates without reload; announce with `aria-live="polite"`.
- Prices formatted with `Intl.NumberFormat('ar-SA', {style:'currency', currency:'SAR'})`.

## Pitfalls
- Hero slider with 5 promos: one strong hero beats a carousel.
- Product images of mixed aspect ratios: force `aspect-ratio: 4/5` and `object-fit: cover`.
- Popups on first visit before the user scrolls: delay or drop them.
- Hiding shipping costs until checkout: show the free delivery threshold up front.

## Done when
- [ ] Hero image has `fetchpriority="high"` and LCP under 2.5 s.
- [ ] All tiles and rails work on touch and keyboard.
- [ ] Prices and currency render correctly in Arabic and English.
- [ ] Trust strip and policies linked from the footer.
