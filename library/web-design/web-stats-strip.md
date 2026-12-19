---
id: web-stats-strip
title: Stats strip
category: web-design
tags: [stats, numbers, counters, kpi, social-proof, animation]
summary: Build a stats strip with big serif numbers, count-up animation on view, locale-aware formatting and dividers that adapt to wrap.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Stats strip

**Use when:** a landing, about or product page needs a row of proof numbers: customers, orders, rating, uptime, years.

## Quick start
```html
<section class="stats" aria-label="RiyadhShop in numbers">
  <div class="stat"><b data-count="48000" data-suffix="+">48,000+</b><span>orders delivered</span></div>
  <div class="stat"><b data-count="4.9" data-decimals="1">4.9</b><span>average rating</span></div>
  <div class="stat"><b data-count="98" data-suffix="%">98%</b><span>on-time delivery</span></div>
  <div class="stat"><b data-count="24" data-suffix="h">24h</b><span>Riyadh delivery</span></div>
</section>
```

## Snippet
```css
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); max-width: 1100px; margin-inline: auto;
  border-block: 1px solid var(--cm-line); }
.stat { display: grid; gap: 4px; padding: 32px 24px; text-align: center; position: relative; }
.stat + .stat::before { content: ""; position: absolute; inset-inline-start: 0; inset-block: 28%; width: 1px; background: var(--cm-line); }
.stat b { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(44px, 6vw, 72px); line-height: 1;
  font-variant-numeric: tabular-nums; background: var(--cm-grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.stat span { color: var(--cm-muted); font-size: 14px; }
@media (max-width: 760px) { .stats { grid-template-columns: 1fr 1fr; } .stat:nth-child(odd)::before { display: none; } }
```
```js
const fmt = (n, d) => new Intl.NumberFormat(document.documentElement.lang || 'en', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n);
const run = el => {
  const end = +el.dataset.count, d = +(el.dataset.decimals || 0), suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
  const tick = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(end * e, d) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}
```

## Core moves
- Final values are in the HTML, so no-JS users, crawlers and screen readers get real numbers.
- 3 or 4 stats; each is a number plus a short label in plain words.
- `tabular-nums` stops width jitter while counting.
- Ease-out cubic over 1.2 to 1.6 s; run once per element.
- Use `Intl.NumberFormat` with the page language: `ar-SA` gives Arabic-Indic digits if the brand wants them, `ar` with `numberingSystem: 'latn'` keeps Latin digits.
- Only real, verifiable numbers; add the date if they change ("as of December 2026").

## Pitfalls
- Counting from zero on every scroll: unobserve after first run.
- Gradient text with low contrast on light themes: check the lightest stop against the background.
- Dividers floating at line wraps: hide them on the first column of each row.

## Done when
- [ ] Numbers correct with JS disabled.
- [ ] Animation runs once and respects reduced motion.
- [ ] Layout is 4, 2 and 1 columns at desktop, tablet and narrow phone widths.
