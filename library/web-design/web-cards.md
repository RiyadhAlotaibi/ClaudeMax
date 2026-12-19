---
id: web-cards
title: Cards
category: web-design
tags: [cards, components, grid, hover, clickable, container-queries]
summary: Build accessible clickable cards with one link stretched over the card, soft hover lift, and container-query layouts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cards

**Use when:** showing a collection of similar items (articles, features, services, team members) as a grid. For products see `web-product-card`.

## Quick start
```html
<ul class="card-grid" role="list">
  <li class="card">
    <img src="/c/1.avif" width="800" height="500" alt="" loading="lazy">
    <div class="card-body">
      <p class="eyebrow">Guide</p>
      <h3><a href="/guides/fonts" class="stretched">Pairing Arabic and Latin fonts</a></h3>
      <p class="muted">IBM Plex Sans Arabic with Instrument Serif, sizes and rhythm.</p>
    </div>
  </li>
</ul>
```

## Snippet
```css
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 24px; padding: 0; }
.card { position: relative; container-type: inline-size; display: flex; flex-direction: column;
  background: var(--cm-bg); border: 1px solid var(--cm-line); border-radius: 22px; overflow: hidden;
  transition: transform .35s var(--cm-ease), box-shadow .35s var(--cm-ease), border-color .35s; }
.card:hover { transform: translateY(-4px); box-shadow: var(--cm-shadow); border-color: transparent; }
.card img { aspect-ratio: 16/10; object-fit: cover; width: 100%; transition: transform .6s var(--cm-ease); }
.card:hover img { transform: scale(1.04); }
.card-body { padding: 20px 22px 24px; display: grid; gap: 8px; }
.card h3 { font-size: 19px; line-height: 1.3; }
.stretched::after { content: ""; position: absolute; inset: 0; z-index: 1; }   /* whole card clickable */
.stretched:focus-visible { outline: none; } .card:has(.stretched:focus-visible) { outline: 2px solid var(--cm-ink); outline-offset: 3px; }
@container (min-width: 520px) {                                                  /* wide card becomes horizontal */
  .card { flex-direction: row; } .card img { width: 45%; aspect-ratio: auto; }
}
```

## Variations
- Feature card: icon in a 48 px circle `background: var(--cm-surface)`, no image.
- Glass card on night theme: `background: color-mix(in srgb, var(--cm-surface) 60%, transparent); backdrop-filter: blur(14px)`.
- Gradient border: `border: 1px solid transparent; background: linear-gradient(var(--cm-bg), var(--cm-bg)) padding-box, var(--cm-grad) border-box;`.

## Core moves
- One link per card, stretched with `::after`; secondary links need `position: relative; z-index: 2`.
- Use `ul` + `li` for card lists so screen readers announce the count.
- Decorative card images get `alt=""`; the heading carries the meaning.
- Equal heights come free from grid; push footers down with `margin-top: auto`.
- Radius 18 to 24 px, padding 20 to 28 px, gap 20 to 28 px.

## Pitfalls
- Wrapping the whole card in `<a>`: screen readers read everything as one giant link.
- Hover-only information: touch devices never see it.
- Different image ratios breaking the grid: fix `aspect-ratio`.

## Done when
- [ ] Each card has exactly one tab stop (plus explicit secondary actions).
- [ ] Focus ring visible on the card.
- [ ] Grid reflows from 1 to 4 columns without media queries.
