---
id: motion-number-counter
title: Animated number counters
category: animation
tags: [counter, numbers, stats, intl, tabular-nums]
summary: Count up stats and prices with eased, locale-aware formatting, Arabic-Indic digits and no layout shift.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animated number counters

**Use when:** a stats strip (customers, orders, rating), price or dashboard KPI should count up
when it enters view.

## Quick start
```html
<span class="count" data-to="12500" data-suffix="+" data-locale="ar-SA">0</span>
```
```css
.count { font-variant-numeric: tabular-nums; display: inline-block; min-width: 6ch; }
```
```js
const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

function countUp(el, { duration = 1800 } = {}) {
  const to = parseFloat(el.dataset.to), decimals = (el.dataset.to.split(".")[1] || "").length;
  const fmt = new Intl.NumberFormat(el.dataset.locale || "en-US", { maximumFractionDigits: decimals, minimumFractionDigits: decimals });
  const suffix = el.dataset.suffix || "";
  el.setAttribute("aria-label", fmt.format(to) + suffix);
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min((now - t0) / duration, 1);
    el.textContent = fmt.format(to * easeOutExpo(p)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
}), { threshold: 0.6 });
document.querySelectorAll(".count").forEach(el => io.observe(el));
```

## Core moves
- `font-variant-numeric: tabular-nums` keeps digit widths equal so the layout does not jiggle.
- `Intl.NumberFormat("ar-SA")` outputs Arabic-Indic digits (١٢٬٥٠٠). Use `"ar-SA-u-nu-latn"` for Latin digits in Arabic UI.
- Currency: `{ style: "currency", currency: "SAR" }` handles symbol position per locale.
- Ease out expo makes the count fast then settle, which feels expensive. Linear counting feels mechanical.
- Count only once (`unobserve`) and start when 60 percent visible.
- GSAP alternative: `gsap.to(obj, { val: to, duration: 2, ease: "expo.out", snap: { val: 1 }, onUpdate: render })`.
- React Native or Reanimated: see the useAnimatedProps text pattern in motion-reanimated-basics.

## Pitfalls
- Screen readers announce every frame if the element is a live region. Use `aria-label` with the final value and no `aria-live`.
- Server render the final number, then reset to 0 in JS, so crawlers and no-JS users see real data.
- Counting decimals with `toFixed` breaks Arabic formatting. Always format through Intl.
- Big numbers over 1 million can use `notation: "compact"` (1.2M, ١٫٢ مليون).

## Done when
- [ ] No layout shift during counting.
- [ ] Final value matches the source exactly.
- [ ] Locale and digits match the page language.
- [ ] Reduced motion shows the final value instantly.
