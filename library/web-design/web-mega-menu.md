---
id: web-mega-menu
title: Mega menu
category: web-design
tags: [mega-menu, navigation, dropdown, categories, ecommerce, disclosure]
summary: Build a disclosure-pattern mega menu with columns, featured image, hover intent delay, keyboard support and mobile accordion fallback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mega menu

**Use when:** a store or large site has many categories that need grouped columns under top level items.

## Quick start
```html
<nav class="mega" aria-label="Main">
  <ul role="list" class="mega-top">
    <li class="mega-item">
      <button aria-expanded="false" aria-controls="p-women">Women</button>
      <div class="mega-panel" id="p-women" hidden>
        <div class="cols">
          <div><h3>Clothing</h3><a href="/w/dresses">Dresses</a><a href="/w/abayas">Abayas</a><a href="/w/knit">Knitwear</a></div>
          <div><h3>Accessories</h3><a href="/w/bags">Bags</a><a href="/w/scarves">Scarves</a></div>
          <a class="feature" href="/w/new"><img src="/m/women.avif" width="320" height="400" alt="" loading="lazy"><span>New season</span></a>
        </div>
      </div>
    </li>
  </ul>
</nav>
```

## Snippet
```css
.mega-top { display: flex; gap: 8px; padding: 0; margin: 0; }
.mega-top > li > button { height: 44px; padding: 0 16px; border: 0; background: none; border-radius: 999px; }
.mega-top > li > button[aria-expanded=true] { background: var(--cm-surface); }
.mega-panel { position: absolute; inset-inline: 0; top: 72px; background: var(--cm-bg); border-top: 1px solid var(--cm-line);
  box-shadow: 0 30px 60px -30px rgba(0,0,0,.25); padding: 32px max(24px, calc((100vw - 1240px) / 2)); }
.mega-panel:not([hidden]) { animation: drop .3s var(--cm-ease); }
@keyframes drop { from { opacity: 0; transform: translateY(-6px); } }
.cols { display: grid; grid-template-columns: repeat(3, 1fr) 280px; gap: 32px; }
.cols h3 { font-size: 12px; text-transform: uppercase; letter-spacing: .12em; color: var(--cm-muted); margin-bottom: 12px; }
.cols a { display: block; padding: 6px 0; } .cols a:hover { color: var(--cm-accent); }
.feature { position: relative; border-radius: 20px; overflow: hidden; }
.feature span { position: absolute; bottom: 14px; inset-inline-start: 14px; background: var(--cm-bg); padding: 6px 14px; border-radius: 999px; }
```
```js
document.querySelectorAll('.mega-item').forEach(item => {
  const btn = item.querySelector('button'), panel = item.querySelector('.mega-panel'); let t;
  const set = open => { btn.setAttribute('aria-expanded', open); panel.hidden = !open; };
  const closeOthers = () => document.querySelectorAll('.mega-item').forEach(o => o !== item &&
    (o.querySelector('button').setAttribute('aria-expanded', false), o.querySelector('.mega-panel').hidden = true));
  btn.onclick = () => { closeOthers(); set(panel.hidden); };
  item.onmouseenter = () => { clearTimeout(t); t = setTimeout(() => { closeOthers(); set(true); }, 120); };
  item.onmouseleave = () => { clearTimeout(t); t = setTimeout(() => set(false), 250); };
  item.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) set(false); });
});
```

## Core moves
- Use the disclosure pattern (button + panel), not ARIA `menu` roles; links stay normal links.
- Hover intent: 120 ms open delay, 250 ms close delay to stop flicker on diagonal mouse moves.
- Click also toggles, so touch laptops and keyboards work.
- Max 4 columns plus one featured card; 6 to 8 links per column.
- Under 1024 px render the same data as an accordion inside the mobile drawer.

## Pitfalls
- Opening on hover only: unreachable for keyboard and touch.
- Panel images loaded on page load: `loading="lazy"` and small AVIFs.
- Panels that close when moving the mouse through a gap: keep the panel flush with the header.

## Done when
- [ ] Tab moves into the panel; Esc closes and returns focus to the trigger.
- [ ] No flicker when moving between top items.
- [ ] Mobile shows an accordion with the same links.
