---
id: web-data-table
title: Data table
category: web-design
tags: [table, sorting, pagination, sticky-header, responsive, admin]
summary: Build a sortable, paginated data table with sticky header, aria-sort, tabular numbers, row selection and a mobile card fallback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Data table

**Use when:** showing records with several columns that users compare, sort and act on: orders, users, invoices, logs.

## Quick start
```html
<div class="table-wrap" tabindex="0" role="region" aria-label="Orders">
  <table class="dt" id="orders">
    <caption class="sr-only">Orders, sortable by column</caption>
    <thead><tr>
      <th scope="col"><input type="checkbox" id="selectAll" aria-label="Select all"></th>
      <th scope="col" aria-sort="none"><button data-key="id">Order</button></th>
      <th scope="col" aria-sort="none"><button data-key="customer">Customer</button></th>
      <th scope="col" aria-sort="descending" class="num"><button data-key="total" data-type="num">Total</button></th>
      <th scope="col">Status</th>
    </tr></thead>
    <tbody><tr><td><input type="checkbox" aria-label="Select order 1042"></td><td>#1042</td><td>Faisal</td><td class="num" data-v="578">578 SAR</td><td><span class="status active">Paid</span></td></tr></tbody>
  </table>
</div>
```

## Snippet
```js
const table = document.getElementById('orders'), tbody = table.tBodies[0];
table.tHead.addEventListener('click', e => {
  const btn = e.target.closest('button[data-key]'); if (!btn) return;
  const th = btn.closest('th'), idx = th.cellIndex, num = btn.dataset.type === 'num';
  const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
  table.querySelectorAll('th[aria-sort]').forEach(h => h.setAttribute('aria-sort', 'none'));
  th.setAttribute('aria-sort', dir);
  const val = r => { const c = r.cells[idx]; return num ? +(c.dataset.v ?? c.textContent.replace(/[^\d.-]/g, '')) : c.textContent.trim(); };
  const coll = new Intl.Collator(document.documentElement.lang || 'en', { numeric: true });
  const rows = [...tbody.rows].sort((a, b) => (num ? val(a) - val(b) : coll.compare(val(a), val(b))) * (dir === 'ascending' ? 1 : -1));
  tbody.append(...rows);
});
```
```css
.table-wrap { overflow: auto; max-height: 70vh; border: 1px solid var(--cm-line); border-radius: 20px; background: var(--cm-bg); }
.dt { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 14px; }
.dt th, .dt td { padding: 14px 16px; text-align: start; border-bottom: 1px solid var(--cm-line); white-space: nowrap; }
.dt thead th { position: sticky; top: 0; z-index: 1; background: var(--cm-surface); font-weight: 600; font-size: 12.5px; color: var(--cm-muted); }
.dt th button { all: unset; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; }
.dt th[aria-sort=ascending] button::after { content: "\2191"; } .dt th[aria-sort=descending] button::after { content: "\2193"; }
.dt th button:focus-visible { outline: 2px solid var(--cm-accent); border-radius: 6px; }
.dt .num { text-align: end; font-variant-numeric: tabular-nums; }
.dt tbody tr:hover { background: color-mix(in srgb, var(--cm-surface) 70%, transparent); }
.dt tbody tr:has(input:checked) { background: color-mix(in srgb, var(--cm-accent) 10%, transparent); }
```

## Core moves
- Sortable headers are `<button>`s inside `th`, with `aria-sort` on the `th`.
- Numbers right aligned (end aligned) with `tabular-nums`; text start aligned.
- Use `Intl.Collator` with `numeric: true` so "Order 10" sorts after "Order 9" and Arabic sorts correctly.
- Over 200 rows: sort and paginate on the server, keep `?page=2&sort=-total` in the URL.
- Scrollable wrapper gets `tabindex="0"` and a label so keyboard users can scroll it.
- Under 640 px either keep horizontal scroll with the first column sticky, or render rows as cards.

## Pitfalls
- `border-collapse: collapse` breaks sticky header borders: use `separate` + `border-spacing: 0`.
- Sorting formatted strings like "1,200 SAR" as text: sort on `data-v` raw values.
- Div-based "tables": lose row/column semantics for screen readers.

## Done when
- [ ] Every sortable column sorts both ways and announces the direction.
- [ ] Header stays visible while scrolling 100+ rows.
- [ ] Works at 360 px without breaking the page width.
