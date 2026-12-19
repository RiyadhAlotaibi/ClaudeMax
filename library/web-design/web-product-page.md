---
id: web-product-page
title: Product detail page
category: web-design
tags: [ecommerce, pdp, product, variants, add-to-cart, schema]
summary: Build a product detail page with gallery, variant pickers, sticky add-to-cart, delivery info and Product JSON-LD.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Product detail page

**Use when:** a single product needs its own page that answers price, options, delivery and returns, then converts to cart.

## Quick start
```html
<div class="pdp">
  <div class="pdp-gallery">thumbs + main image (see web-gallery-lightbox)</div>
  <form class="pdp-buy" action="/cart" method="post">
    <h1>Linen overshirt</h1>
    <p class="price"><span>289 SAR</span> <s>349 SAR</s></p>
    <fieldset class="swatches"><legend>Colour: <b id="colourName">Sand</b></legend>
      <label><input type="radio" name="colour" value="Sand" checked><span style="--sw:#d8c7a8"></span></label>
      <label><input type="radio" name="colour" value="Olive"><span style="--sw:#6b6b4a"></span></label>
    </fieldset>
    <fieldset class="sizes"><legend>Size</legend>
      <label><input type="radio" name="size" value="M" required>M</label>
      <label><input type="radio" name="size" value="L" disabled>L</label>
    </fieldset>
    <button class="btn block lg">Add to cart</button>
    <p class="muted small">Delivered in 1 to 3 days. Free returns within 14 days.</p>
  </form>
</div>
```

## Snippet
```css
.pdp { display: grid; grid-template-columns: 1.2fr 1fr; gap: 56px; align-items: start; }
.pdp-buy { position: sticky; top: 96px; display: grid; gap: 20px; }
.price span { font-size: 24px; font-weight: 600; } .price s { color: var(--cm-muted); margin-inline-start: 8px; }
.swatches label span { display: block; width: 34px; height: 34px; border-radius: 999px; background: var(--sw);
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); }
.swatches input, .sizes input { position: absolute; opacity: 0; }
.swatches input:checked + span { outline: 2px solid var(--cm-ink); outline-offset: 3px; }
.sizes label { display: inline-grid; place-items: center; min-width: 52px; height: 44px; border-radius: 999px;
  border: 1px solid var(--cm-line); cursor: pointer; }
.sizes label:has(input:checked) { background: var(--cm-ink); color: var(--cm-bg); }
.sizes label:has(input:disabled) { opacity: .4; text-decoration: line-through; }
.sizes label:has(input:focus-visible), .swatches label:has(input:focus-visible) { outline: 2px solid var(--cm-accent); }
@media (max-width: 860px) { .pdp { grid-template-columns: 1fr; } .pdp-buy { position: static; } }
```
```js
document.querySelectorAll('[name=colour]').forEach(r => r.addEventListener('change', e =>
  document.getElementById('colourName').textContent = e.target.value));
```

## Core moves
- Native radio inputs for variants: keyboard and screen reader support for free.
- Show stock state per size; disabled sizes stay visible with strikethrough.
- On mobile add a fixed bottom bar with price + Add to cart once the main button scrolls out (IntersectionObserver).
- Add `Product` JSON-LD with `offers.price`, `priceCurrency: "SAR"`, `availability`.
- Reviews summary (stars + count) right under the title, linking to the reviews section.
- Accordion under the button: Details, Size guide, Delivery and returns.

## Pitfalls
- Swatch colour only, no name: always print the selected name for accessibility.
- Add to cart that reloads the page: post with `fetch`, update the badge, open the cart drawer.
- Gallery images without fixed ratio cause layout jumps: set `aspect-ratio: 4/5`.

## Done when
- [ ] Variant selection works by keyboard and announces the chosen value.
- [ ] Product JSON-LD validates in the Rich Results Test.
- [ ] Add to cart gives feedback within 100 ms (button state, toast or drawer).
- [ ] Delivery and returns info visible without scrolling on desktop.
