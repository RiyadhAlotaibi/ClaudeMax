---
id: web-footer
title: Footer
category: web-design
tags: [footer, sitemap, newsletter, legal, payments, social]
summary: Build a site footer with link columns, newsletter, payment and social icons, legal row, language switch and mobile accordions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Footer

**Use when:** every multi-page site. The footer is where people look for policies, contact, careers and secondary navigation.

## Quick start
```html
<footer class="foot">
  <div class="foot-top">
    <div class="foot-brand">
      <a class="logo" href="/">Riyadh<em>Shop</em></a>
      <p class="muted">Considered pieces, delivered across Saudi Arabia.</p>
      <form class="news" action="/api/newsletter" method="post">
        <input type="email" name="email" required placeholder="Your email" aria-label="Email for newsletter">
        <button class="btn sm">Subscribe</button></form>
    </div>
    <details class="foot-col" open><summary>Shop</summary><a href="/new">New in</a><a href="/sale">Sale</a></details>
    <details class="foot-col" open><summary>Help</summary><a href="/shipping">Shipping</a><a href="/returns">Returns</a><a href="/contact">Contact</a></details>
    <details class="foot-col" open><summary>Company</summary><a href="/about">About</a><a href="/careers">Careers</a></details>
  </div>
  <div class="foot-bottom">
    <p class="small muted">&copy; 2026 RiyadhShop. CR 1010xxxxxx. VAT 3xxxxxxxxxxxxx3</p>
    <ul class="pay" role="list" aria-label="Payment methods"><li>Mada</li><li>Apple Pay</li><li>Visa</li><li>Tabby</li></ul>
    <a href="?lang=ar" hreflang="ar" lang="ar">العربية</a>
  </div>
</footer>
```

## Snippet
```css
.foot { background: var(--cm-surface); border-top: 1px solid var(--cm-line); padding: 64px 24px 28px; margin-top: 120px; }
.foot-top { max-width: 1240px; margin-inline: auto; display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 40px; }
.foot-brand { display: grid; gap: 14px; align-content: start; max-width: 360px; }
.news { display: flex; gap: 6px; padding: 5px; border-radius: 999px; border: 1px solid var(--cm-line); background: var(--cm-bg); }
.news input { flex: 1; border: 0; background: none; padding-inline: 14px; outline: none; min-width: 0; }
.foot-col summary { list-style: none; font-weight: 600; margin-bottom: 12px; pointer-events: none; }
.foot-col summary::-webkit-details-marker { display: none; }
.foot-col a { display: block; padding: 5px 0; color: var(--cm-muted); } .foot-col a:hover { color: var(--cm-ink); }
.foot-bottom { max-width: 1240px; margin: 48px auto 0; padding-top: 24px; border-top: 1px solid var(--cm-line);
  display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; }
.pay { display: flex; gap: 8px; padding: 0; } .pay li { font-size: 11px; padding: 4px 10px; border-radius: 8px; background: var(--cm-bg); border: 1px solid var(--cm-line); }
@media (max-width: 760px) {
  .foot-top { grid-template-columns: 1fr; gap: 0; }
  .foot-col { border-bottom: 1px solid var(--cm-line); }
  .foot-col summary { pointer-events: auto; padding: 16px 0; margin: 0; cursor: pointer; }
}
```
```js
// collapse footer columns on phones only
const mq = matchMedia('(max-width: 760px)');
const sync = () => document.querySelectorAll('.foot-col').forEach(d => d.open = !mq.matches);
mq.addEventListener('change', sync); sync();
```

## Core moves
- Columns: Shop or Product, Help, Company, Legal. 4 to 6 links each.
- Legal row: copyright, commercial registration and VAT numbers (required for Saudi stores), privacy, terms.
- Newsletter with one field and clear value ("Early access to drops, twice a month").
- On mobile, columns become accordions using `details`; brand and newsletter stay open.
- Social icons are links with `aria-label="Instagram"`; SVG inline, 20 px, `currentColor`.

## Pitfalls
- Footer as a dumping ground of 60 links: hurts scanning; group and trim.
- Year hardcoded and stale: render it on the server or at build time.
- Low contrast muted links on `--cm-surface`: check 4.5:1.

## Done when
- [ ] Policies, contact and legal identifiers reachable from every page.
- [ ] Accordions open on mobile and stay expanded on desktop.
- [ ] Newsletter form submits and shows confirmation.
