---
id: web-filters-sidebar
title: Filters sidebar
category: web-design
tags: [filters, facets, sidebar, url-state, ecommerce, price-range]
summary: Build faceted filters synced to the URL, with checkbox groups, dual price range, active filter chips and a mobile drawer.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Filters sidebar

**Use when:** a listing (products, properties, jobs) has enough items that people need to narrow by category, price, size, brand or rating.

## Quick start
```html
<div class="listing">
  <form class="filters" id="filters" aria-label="Filters">
    <fieldset><legend>Category</legend>
      <label><input type="checkbox" name="cat" value="shirts"> Shirts <span class="n">24</span></label>
      <label><input type="checkbox" name="cat" value="abayas"> Abayas <span class="n">18</span></label></fieldset>
    <fieldset><legend>Price (SAR)</legend>
      <div class="range"><input type="number" name="min" min="0" placeholder="0" aria-label="Minimum price">
        <input type="number" name="max" min="0" placeholder="2000" aria-label="Maximum price"></div></fieldset>
    <fieldset><legend>Size</legend><div class="size-pills">
      <label><input type="checkbox" name="size" value="S"><span>S</span></label>
      <label><input type="checkbox" name="size" value="M"><span>M</span></label></div></fieldset>
    <button type="reset" class="btn ghost sm">Clear all</button>
  </form>
  <section><div class="chips" id="chips" aria-live="polite"></div><div class="results" id="results"></div></section>
</div>
```

## Snippet
```js
const form = document.getElementById('filters');
// restore from URL
new URLSearchParams(location.search).forEach((v, k) => {
  const el = form.querySelector(`[name="${k}"][value="${CSS.escape(v)}"]`) || form.querySelector(`[name="${k}"]:not([type=checkbox])`);
  if (el) el.type === 'checkbox' ? (el.checked = true) : (el.value = v);
});
let t;
form.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 250); });
form.addEventListener('reset', () => setTimeout(apply));
async function apply() {
  const params = new URLSearchParams([...new FormData(form)].filter(([, v]) => v !== ''));
  history.replaceState(null, '', '?' + params);
  renderChips(params);
  const html = await (await fetch('/products/partial?' + params)).text();   // server-rendered, escaped HTML
  document.getElementById('results').innerHTML = html;
}
function renderChips(params) {
  document.getElementById('chips').replaceChildren(...[...params].map(([k, v]) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'chip', textContent: `${v} x` });
    b.setAttribute('aria-label', `Remove filter ${v}`);
    b.onclick = () => { const el = form.querySelector(`[name="${k}"][value="${CSS.escape(v)}"]`) || form.querySelector(`[name="${k}"]`);
      el.type === 'checkbox' ? (el.checked = false) : (el.value = ''); apply(); };
    return b;
  }));
}
```
```css
.listing { display: grid; grid-template-columns: 260px 1fr; gap: 40px; }
.filters { position: sticky; top: 96px; align-self: start; display: grid; gap: 8px; }
.filters fieldset { border: 0; border-bottom: 1px solid var(--cm-line); padding: 16px 0; margin: 0; display: grid; gap: 8px; }
.filters legend { font-weight: 600; margin-bottom: 8px; }
.filters label { display: flex; gap: 10px; align-items: center; font-size: 14.5px; }
.n { margin-inline-start: auto; color: var(--cm-muted); font-size: 12px; }
input[type=checkbox] { accent-color: var(--cm-ink); width: 18px; height: 18px; }
.range { display: flex; gap: 8px; } .range input { width: 100%; height: 40px; border-radius: 12px; border: 1px solid var(--cm-line); padding-inline: 12px; }
.chip { height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--cm-line); background: var(--cm-surface); margin: 0 6px 6px 0; }
@media (max-width: 900px) { .listing { grid-template-columns: 1fr; } .filters { display: none; } /* move into web-drawer */ }
```

## Core moves
- URL is the source of truth: shareable, back button works, server can render the same state.
- Show counts per option; hide or disable options with 0 results.
- Active filters as removable chips above results, plus "Clear all".
- Desktop applies instantly (debounced); mobile drawer has an "Show 42 results" button.
- Results region announces the new count via a live region.

## Pitfalls
- Building selectors from URL values without `CSS.escape`: breaks on quotes and can be abused.
- Inserting result HTML from the server is fine only if the server escapes product data.
- Price inputs allowing min > max: swap or show an inline error.

## Done when
- [ ] Reloading the page restores every filter.
- [ ] Back button steps through filter changes if using `pushState`, or returns to the previous page with `replaceState`.
- [ ] Mobile users can filter without losing scroll position.
