---
id: brand-menu-design
title: Menu design (restaurants and cafes)
category: brand-design
tags: [menu, restaurant, cafe, pricing, calories, qr-menu]
summary: Design bilingual restaurant and cafe menus with scannable layout, price psychology, calories and print and QR versions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Menu design

**Use when:** creating a printed menu, a menu board or a QR web menu for a restaurant, cafe or bakery.

## Quick start
- Formats: A4 or A3 folded, DL (99 x 210 mm) for cafes, 1080 x 1920 for screens.
- Sections in order of the meal; 5 to 7 items per section; the eye lands first top-right on Arabic menus (top-left on Latin).
- Each item: name (bold), one-line description, calories, price.

```html
<li class="item">
  <h3>لاتيه بالزعفران <small>Saffron Latte</small></h3>
  <p>إسبريسو، حليب، زعفران إيراني</p>
  <span class="kcal">190 kcal</span><span class="price">18</span>
</li>
```
```css
.item { display:grid; grid-template-columns:1fr auto; gap:4px 16px; }
.price { font-variant-numeric: tabular-nums; font-weight:600; }
```

## Core moves
- Show calories per item; restaurants and cafes in Saudi Arabia are required by SFDA to display them. Mark allergens with small icons and a legend.
- Prices without dot leaders and without currency symbols on each line; state "الأسعار بالريال وتشمل الضريبة" once.
- Highlight 1 or 2 signature items per section with a box or photo; too many highlights cancel out.
- Photos only if they are professional; otherwise use illustrations or none.
- QR menu: a fast single page, 16 px+ body text, sticky section tabs, works offline-ish with cached images.
- Print on coated stock or laminate for durability; keep 3 mm bleed.

## Pitfalls
- Two columns of Arabic and English that misalign. Fix: put both names in the same row block.
- Tiny 7 pt text in a dim restaurant. Fix: body at least 10 pt, item names 12 pt+.
- Outdated prices printed in thousands. Fix: print a price insert or use the QR menu for frequent changes.

## Done when
- [ ] Every item has name, description, calories and price.
- [ ] Print PDF with bleed and a QR web version exist.
- [ ] Readable at arm's length in low light.
