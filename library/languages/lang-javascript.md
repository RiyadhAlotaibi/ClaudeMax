---
id: lang-javascript
title: JavaScript
category: languages
tags: [javascript, es2023, browser, esm, async, dom]
summary: Write modern, bug-free JavaScript (ES2023+) for browsers and tooling with modules, async/await, fetch and safe DOM code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# JavaScript

**Use when:** writing or fixing plain JavaScript in the browser or in build scripts, where the language itself is the focus. For server runtimes see `lang-nodejs`, `lang-deno`, `lang-bun`; for types see `lang-typescript`.

## Quick start
```bash
npm init -y
npm i -D eslint @eslint/js prettier vitest    # (ask first) installs dev tools
npx eslint --init
npx vitest run
npx prettier --write .
```
In HTML, load code as a module so it is strict and deferred by default:
```html
<script type="module" src="/app.js"></script>
```

## Snippet
```js
// app.js - fetch with timeout, safe rendering, no innerHTML from data
export async function getJSON(url, ms = 8000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

const list = document.querySelector("#products");
const items = await getJSON("/api/products");
for (const { name, price } of items.toSorted((a, b) => a.price - b.price)) {
  const li = document.createElement("li");
  li.textContent = `${name}: ${price.toFixed(2)} SAR`;
  list.append(li);
}
```

## Core moves
- Use `const` by default, `let` when reassigning, never `var`.
- Always `===` and `!==`; check `Number.isNaN(x)` instead of `x === NaN`.
- Prefer non-mutating array methods: `toSorted`, `toReversed`, `with`, `structuredClone` for deep copies.
- Optional chaining `a?.b?.c` and nullish coalescing `x ?? fallback` (keeps `0` and `""`).
- Run independent promises together with `Promise.all` or `Promise.allSettled`.
- Format money and dates with `Intl.NumberFormat("ar-SA", { style: "currency", currency: "SAR" })` and `Intl.DateTimeFormat`.
- Event delegation: one listener on a parent plus `event.target.closest("[data-id]")`.

## Pitfalls
- `arr.forEach(async ...)` does not wait; use `for...of` with `await` or `Promise.all(arr.map(...))`.
- `0.1 + 0.2 !== 0.3`; keep money in integer halalas or cents.
- `new Date(2026, 0, 1)` is January; months are zero-based.
- `innerHTML` with user data is an XSS hole; use `textContent` or a sanitizer.
- `this` inside a plain callback is lost; use arrow functions or `.bind`.

## Done when
- [ ] `npx eslint .` reports no errors.
- [ ] Tests pass with `npx vitest run`.
- [ ] No uncaught promise rejections in the browser console.
- [ ] No user-controlled string reaches `innerHTML`, `eval` or `new Function`.
