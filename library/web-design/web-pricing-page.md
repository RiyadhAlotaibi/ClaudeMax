---
id: web-pricing-page
title: Pricing page
category: web-design
tags: [pricing, saas, billing-toggle, comparison, plans, faq]
summary: Build a full pricing page with monthly and yearly toggle, plan cards, feature comparison matrix, FAQ and enterprise contact.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pricing page

**Use when:** a product needs a dedicated `/pricing` page. For just the plan card grid inside another page, use `web-pricing-table`.

## Quick start
```html
<section class="pricing-head">
  <h1>Simple pricing, <em>no surprises</em></h1>
  <div class="billing" role="radiogroup" aria-label="Billing period">
    <button role="radio" aria-checked="true" data-period="monthly">Monthly</button>
    <button role="radio" aria-checked="false" data-period="yearly">Yearly <span class="save">-20%</span></button>
  </div>
</section>
<div class="plans">
  <article class="plan"><h2>Starter</h2>
    <p class="amount" data-monthly="29" data-yearly="23">29</p><span class="per">SAR / month</span></article>
</div>
<table class="compare">feature rows (see below)</table>
<section class="faq">pricing FAQ</section>
```

## Snippet
```js
const radios = document.querySelectorAll('.billing [role=radio]');
radios.forEach(btn => btn.addEventListener('click', () => {
  radios.forEach(b => b.setAttribute('aria-checked', b === btn));
  const p = btn.dataset.period;
  document.querySelectorAll('.amount').forEach(el => el.textContent = el.dataset[p]);
  document.querySelectorAll('.per').forEach(el => el.textContent = p === 'yearly' ? 'SAR / month, billed yearly' : 'SAR / month');
}));
```
```css
.billing { display: inline-flex; padding: 4px; border-radius: 999px; background: var(--cm-surface); border: 1px solid var(--cm-line); }
.billing button { border: 0; background: none; height: 40px; padding: 0 18px; border-radius: 999px; }
.billing [aria-checked=true] { background: var(--cm-ink); color: var(--cm-bg); }
.save { color: var(--cm-accent); font-weight: 600; font-size: 12px; }
.compare { width: 100%; border-collapse: collapse; } .compare th, .compare td { padding: 14px 16px; border-bottom: 1px solid var(--cm-line); text-align: start; }
.compare thead th { position: sticky; top: 72px; background: var(--cm-bg); }
```

## Core moves
- 3 plans is the sweet spot; highlight the middle one ("Most popular").
- Yearly toggle shows the monthly equivalent and the saving percent.
- Comparison table: group features (Core, Team, Security), use check icons with `aria-label="Included"`.
- Enterprise row or card with "Talk to sales" instead of a price.
- Pricing FAQ: refunds, plan switching, VAT and invoices, payment methods, cancellation.
- State currency and tax clearly ("Prices exclude 15% VAT").

## Pitfalls
- Toggle that only changes visuals but not the checkout link: update `href` with `?period=yearly`.
- Too many plans (5+): visitors stall. Merge or hide edge plans.
- Comparison table unreadable on mobile: switch to per-plan accordions under 700 px.

## Done when
- [ ] Toggle works by keyboard and screen readers announce the selected period.
- [ ] Each CTA links to signup with the right plan and period.
- [ ] Table headers stay visible while scrolling long feature lists.
- [ ] Taxes and currency are stated on the page.
