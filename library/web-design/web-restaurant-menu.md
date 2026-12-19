---
id: web-restaurant-menu
title: Restaurant menu page
category: web-design
tags: [restaurant, menu, cafe, qr-menu, food, bilingual]
summary: Build a bilingual restaurant or cafe menu with sticky category chips, dotted price leaders, dietary tags and QR-friendly mobile layout.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Restaurant menu page

**Use when:** a restaurant, cafe or bakery needs a web menu, often opened from a table QR code on a phone.

## Quick start
```html
<nav class="chips" aria-label="Menu sections">
  <a href="#coffee">Coffee</a><a href="#breakfast">Breakfast</a><a href="#desserts">Desserts</a>
</nav>
<section id="coffee" class="menu-sec">
  <h2>Coffee <span lang="ar">قهوة</span></h2>
  <ul class="items" role="list">
    <li class="item">
      <div class="line"><h3>Saudi coffee</h3><span class="dots" aria-hidden="true"></span><data value="14">14 SAR</data></div>
      <p>Cardamom, saffron, served with dates.</p>
      <p class="tags"><span>V</span><span>GF</span> <span class="kcal">12 kcal</span></p>
    </li>
  </ul>
</section>
```

## Snippet
```css
.chips { position: sticky; top: 0; z-index: 5; display: flex; gap: 8px; overflow-x: auto; padding: 12px 16px;
  background: color-mix(in srgb, var(--cm-bg) 90%, transparent); backdrop-filter: blur(12px); scrollbar-width: none; }
.chips a { flex: none; height: 38px; padding: 0 16px; display: inline-grid; place-items: center; border-radius: 999px; border: 1px solid var(--cm-line); }
.chips a.active { background: var(--cm-ink); color: var(--cm-bg); }
.menu-sec { scroll-margin-top: 72px; padding: 32px 16px; max-width: 720px; margin-inline: auto; }
.menu-sec h2 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 36px; }
.line { display: flex; align-items: baseline; gap: 8px; }
.line h3 { font-size: 17px; margin: 0; }
.dots { flex: 1; border-bottom: 1px dotted var(--cm-line); transform: translateY(-4px); }
.item p { color: var(--cm-muted); font-size: 14px; margin: 4px 0 0; }
.tags span { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--cm-surface); }
```
```js
const links = [...document.querySelectorAll('.chips a')];
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id))), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('.menu-sec').forEach(s => io.observe(s));
```

## Core moves
- Mobile first: most visits come from a QR code on a phone at the table.
- Language toggle at top (`lang="ar" dir="rtl"` swap) or both languages per item.
- Calories per item (required for food outlets in Saudi Arabia) and allergen tags with a legend.
- Prices with `<data value>` so they are machine readable; add `Menu` / `Restaurant` JSON-LD.
- Photos only for hero dishes, square, lazy loaded, under 80 KB each.
- Opening hours, location link and phone in a footer card.

## Pitfalls
- PDF menus: unreadable on phones and invisible to search. Use HTML.
- Prices in images: cannot be updated or translated.
- Tiny tap targets in the chip bar: keep 38 to 44 px height.

## Done when
- [ ] Menu opens from a QR code in under 2 s on 4G.
- [ ] Active category chip follows scroll.
- [ ] Calories and allergens shown for every item.
- [ ] Arabic and English versions both complete.
