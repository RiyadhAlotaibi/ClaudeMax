---
id: web-real-estate-listing
title: Real estate listing
category: web-design
tags: [real-estate, property, listing, map, filters, gallery]
summary: Build property search results and a listing detail page with facts grid, gallery, map embed, agent contact and price formatting.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Real estate listing

**Use when:** showing properties for sale or rent: results grid with filters, and a detail page that leads to a viewing request.

## Quick start
```html
<article class="prop-card">
  <a href="/listing/villa-alnarjis-221">
    <img src="/p/221-1.avif" width="800" height="600" alt="Villa front with palm trees" loading="lazy">
    <span class="tag">For sale</span>
  </a>
  <div class="prop-body">
    <p class="price">2,450,000 SAR</p>
    <h3>Villa in Al Narjis, Riyadh</h3>
    <ul class="facts" role="list"><li>5 beds</li><li>6 baths</li><li>420 m2</li></ul>
  </div>
</article>
```

## Snippet
```css
.results { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 24px; }
.prop-card { border: 1px solid var(--cm-line); border-radius: 22px; overflow: hidden; background: var(--cm-bg);
  transition: box-shadow .3s var(--cm-ease), transform .3s var(--cm-ease); }
.prop-card:hover { box-shadow: var(--cm-shadow); transform: translateY(-3px); }
.prop-card a { position: relative; display: block; }
.prop-card img { aspect-ratio: 4/3; object-fit: cover; width: 100%; }
.tag { position: absolute; top: 14px; inset-inline-start: 14px; background: var(--cm-bg); padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.prop-body { padding: 18px; }
.price { font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; }
.facts { display: flex; gap: 14px; padding: 0; color: var(--cm-muted); font-size: 14px; }
.split { display: grid; grid-template-columns: 1fr 1fr; height: calc(100svh - 72px); }
.split .results { overflow: auto; padding: 24px; }
@media (max-width: 960px) { .split { grid-template-columns: 1fr; height: auto; } .split .map { height: 320px; } }
```
```js
const sar = new Intl.NumberFormat('en-SA', { style: 'currency', currency: 'SAR', maximumFractionDigits: 0 });
document.querySelectorAll('[data-price]').forEach(el => el.textContent = sar.format(+el.dataset.price));
```

## Core moves
- Results: split view (list + map) on desktop, list with a "Map" toggle button on mobile.
- Filters: type, price range, bedrooms, area, district; reflect them in the URL.
- Detail page: gallery (see `web-gallery-lightbox`), price, facts grid, description, floor plan, location map, agent card.
- Agent card is sticky on desktop with WhatsApp, call and "Request a viewing" form.
- Map: Leaflet + OpenStreetMap tiles or a static map image to save weight; lazy load on scroll.
- Add `RealEstateListing` or `Offer` JSON-LD and show the license number required by local regulators (REGA in KSA).

## Pitfalls
- Loading a map library on the results page before it is needed: init on first toggle.
- Square metres written in many styles: pick `m2` or `m²` and stay consistent.
- Images without order: first image must be the best exterior shot.

## Done when
- [ ] Filters update results and URL without a full reload.
- [ ] Detail page contact actions work on mobile (tel:, WhatsApp link).
- [ ] Map loads only when visible.
- [ ] Prices and areas formatted the same everywhere.
