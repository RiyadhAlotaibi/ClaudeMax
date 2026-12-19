---
id: web-search-suggestions
title: Search with suggestions
category: web-design
tags: [search, autocomplete, combobox, debounce, suggestions, a11y]
summary: Build an accessible combobox search with debounced fetch, abortable requests, keyboard navigation, highlighted matches and recent searches.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Search with suggestions

**Use when:** a store, docs site or app needs instant suggestions while typing: products, pages, categories, recent queries.

## Quick start
```html
<form class="search" action="/search" role="search">
  <input id="q" name="q" type="search" autocomplete="off" placeholder="Search products"
    role="combobox" aria-expanded="false" aria-controls="sugg" aria-autocomplete="list" aria-label="Search">
  <ul id="sugg" role="listbox" class="sugg" hidden></ul>
</form>
```

## Snippet
```js
const q = document.getElementById('q'), list = document.getElementById('sugg');
let ctrl, active = -1, timer;
q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(load, 180); });
async function load() {
  const term = q.value.trim();
  if (term.length < 2) return close();
  ctrl?.abort(); ctrl = new AbortController();
  try {
    const res = await fetch(`/api/suggest?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
    render(await res.json(), term);                         // [{ id, title, url }]
  } catch (e) { if (e.name !== 'AbortError') close(); }
}
function render(items, term) {
  active = -1;
  const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i');
  list.replaceChildren(...items.slice(0, 8).map((it, i) => {
    const li = Object.assign(document.createElement('li'), { id: `s-${i}` });
    li.setAttribute('role', 'option'); li.dataset.url = it.url;
    it.title.split(re).forEach(part => li.append(re.test(part) ? Object.assign(document.createElement('mark'), { textContent: part }) : part));
    li.onmousedown = e => { e.preventDefault(); location.href = it.url; };
    return li;
  }));
  list.hidden = !items.length; q.setAttribute('aria-expanded', !!items.length);
}
function close() { list.hidden = true; q.setAttribute('aria-expanded', false); q.removeAttribute('aria-activedescendant'); }
q.addEventListener('keydown', e => {
  const opts = [...list.children]; if (list.hidden || !opts.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault();
    active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute('aria-selected', i === active));
    q.setAttribute('aria-activedescendant', opts[active].id); }
  if (e.key === 'Enter' && active >= 0) { e.preventDefault(); location.href = opts[active].dataset.url; }
  if (e.key === 'Escape') close();
});
q.addEventListener('blur', () => setTimeout(close, 100));
```
```css
.search { position: relative; width: min(560px, 100%); }
.search input { width: 100%; height: 48px; border-radius: 999px; border: 1px solid var(--cm-line); padding-inline: 20px; background: var(--cm-surface); }
.search input:focus { outline: none; background: var(--cm-bg); border-color: var(--cm-ink); }
.sugg { position: absolute; inset-inline: 0; top: calc(100% + 8px); z-index: 30; margin: 0; padding: 6px; list-style: none;
  background: var(--cm-bg); border: 1px solid var(--cm-line); border-radius: 20px; box-shadow: var(--cm-shadow); }
.sugg li { padding: 10px 14px; border-radius: 12px; cursor: pointer; }
.sugg li[aria-selected=true], .sugg li:hover { background: var(--cm-surface); }
.sugg mark { background: none; color: inherit; font-weight: 700; }
```

## Core moves
- ARIA 1.2 combobox: `role="combobox"` on the input, `aria-activedescendant` for the highlighted option; focus stays in the input.
- Debounce 150 to 250 ms and abort stale requests with `AbortController`.
- Build options with DOM nodes and `textContent`; never inject result HTML.
- Escape user input before building the highlight regex (as above).
- Empty state: show recent searches from `localStorage` and popular categories.
- Enter without a highlighted option submits the form to the full results page.
- Arabic search: normalise alef forms and remove tashkeel on the server for better matches.

## Pitfalls
- `blur` closing before click registers: use `mousedown` + `preventDefault` on options.
- Firing a request per keystroke: debounce and cache by term.
- Suggest endpoint without limits: cap results at 8 and rate limit the API per IP.

## Done when
- [ ] Arrow keys, Enter and Esc work and screen readers announce the active option.
- [ ] Old responses never overwrite newer ones.
- [ ] Results under 300 ms on a warm cache.
