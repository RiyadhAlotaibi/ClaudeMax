---
id: web-product-card
title: Product card
category: web-design
tags: [product-card, ecommerce, quick-add, wishlist, price, badge]
summary: Build a store product card with second image on hover, sale and stock badges, wishlist toggle, price with discount and quick add.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Product card

**Use when:** listing products in grids, rails and search results. It must show image, name, price and state at a glance.

## Quick start
```html
<article class="pcard">
  <div class="pcard-media">
    <img src="/p/12-a.avif" width="600" height="750" alt="Linen overshirt, sand" loading="lazy">
    <img class="alt" src="/p/12-b.avif" width="600" height="750" alt="" loading="lazy" aria-hidden="true">
    <span class="badge sale">-20%</span>
    <button class="wish" aria-pressed="false" aria-label="Add Linen overshirt to wishlist">heart svg</button>
    <button class="quick btn sm" data-id="12">Quick add</button>
  </div>
  <h3><a href="/p/linen-overshirt" class="stretched">Linen overshirt</a></h3>
  <p class="pprice"><span>289 SAR</span> <s aria-label="Was 349 SAR">349 SAR</s></p>
  <p class="stock low">Only 3 left</p>
</article>
```

## Snippet
```css
.pcard { position: relative; display: grid; gap: 8px; }
.pcard-media { position: relative; aspect-ratio: 4/5; border-radius: 18px; overflow: hidden; background: var(--cm-surface); }
.pcard-media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity .5s var(--cm-ease), transform .8s var(--cm-ease); }
.pcard-media .alt { opacity: 0; }
.pcard:hover .alt { opacity: 1; } .pcard:hover img { transform: scale(1.03); }
.badge { position: absolute; top: 12px; inset-inline-start: 12px; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; background: var(--cm-bg); }
.badge.sale { background: var(--cm-ink); color: var(--cm-bg); }
.wish, .quick { position: absolute; z-index: 2; }
.wish { top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border-radius: 999px; border: 0; background: var(--cm-bg); }
.wish[aria-pressed=true] { color: #c23b5a; }
.quick { inset-inline: 12px; bottom: 12px; opacity: 0; transform: translateY(8px); transition: .3s var(--cm-ease); }
.pcard:hover .quick, .quick:focus-visible { opacity: 1; transform: none; }
@media (hover: none) { .quick { opacity: 1; transform: none; } }
.pcard h3 { font-size: 15px; font-weight: 500; }
.pprice span { font-weight: 600; } .pprice s { color: var(--cm-muted); font-size: 13px; margin-inline-start: 6px; }
.stock.low { font-size: 12px; color: #9a6b14; }
```
```js
document.addEventListener('click', async e => {
  const w = e.target.closest('.wish');
  if (w) w.setAttribute('aria-pressed', w.getAttribute('aria-pressed') !== 'true');
  const q = e.target.closest('.quick');
  if (q) { q.disabled = true; await fetch('/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: q.dataset.id, qty: 1 }) }); q.textContent = 'Added'; q.disabled = false; }
});
```

## Core moves
- Fixed `aspect-ratio: 4/5` and neutral `--cm-surface` background while images load.
- Price block: current price bold, old price struck through with an accessible label.
- Quick add only for single-variant products; multi-variant opens a size picker drawer.
- Wishlist toggle uses `aria-pressed`, label includes the product name.
- Show "Sold out" badge and keep the card clickable for back-in-stock alerts.

## Pitfalls
- Hover-only quick add on phones: `@media (hover: none)` shows it always.
- Card titles with 3 lines breaking rows: clamp with `-webkit-line-clamp: 2`.
- Discount badge not matching price math: compute it from data, never hardcode.

## Done when
- [ ] Card works with keyboard: link, wishlist, quick add are separate stops.
- [ ] No CLS while images load.
- [ ] Sale, low stock and sold out states all render.
