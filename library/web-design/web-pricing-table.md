---
id: web-pricing-table
title: Pricing table component
category: web-design
tags: [pricing, plans, cards, highlight, component, saas]
summary: Build a 3 tier pricing card grid with a highlighted plan, gradient border, feature checklists and equal-height aligned CTAs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pricing table component

**Use when:** dropping plan cards into a landing page, event tickets or a pricing page. Page-level structure (toggle, comparison, FAQ) lives in `web-pricing-page`.

## Quick start
```html
<div class="tiers">
  <article class="tier">
    <h3>Starter</h3><p class="muted">For solo makers</p>
    <p class="amt"><b>29</b> SAR/mo</p>
    <ul class="checks" role="list"><li>1 store</li><li>100 products</li><li>Email support</li></ul>
    <a class="btn ghost block" href="/signup?plan=starter">Choose Starter</a>
  </article>
  <article class="tier featured" aria-label="Pro, most popular">
    <span class="ribbon">Most popular</span>
    <h3>Pro</h3><p class="muted">For growing brands</p>
    <p class="amt"><b>79</b> SAR/mo</p>
    <ul class="checks" role="list"><li>3 stores</li><li>Unlimited products</li><li>Priority support</li></ul>
    <a class="btn block" href="/signup?plan=pro">Choose Pro</a>
  </article>
  <article class="tier">Business ...</article>
</div>
```

## Snippet
```css
.tiers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px; align-items: stretch; max-width: 1080px; margin-inline: auto; }
.tier { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 32px 28px;
  border: 1px solid var(--cm-line); border-radius: 26px; background: var(--cm-bg); }
.tier .btn { margin-top: auto; }                       /* CTAs align at the bottom */
.tier.featured { border: 1.5px solid transparent; box-shadow: var(--cm-shadow);
  background: linear-gradient(var(--cm-bg), var(--cm-bg)) padding-box, var(--cm-grad) border-box; transform: translateY(-8px); }
.ribbon { position: absolute; top: -13px; inset-inline-start: 50%; translate: -50% 0; background: var(--cm-ink); color: var(--cm-bg);
  font-size: 12px; font-weight: 600; padding: 5px 14px; border-radius: 999px; white-space: nowrap; }
[dir=rtl] .ribbon { translate: 50% 0; }
.amt b { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 56px; line-height: 1; font-variant-numeric: tabular-nums; }
.checks { padding: 0; display: grid; gap: 10px; font-size: 14.5px; }
.checks li { display: flex; gap: 10px; }
.checks li::before { content: ""; flex: none; width: 18px; height: 18px; margin-top: 2px; border-radius: 999px;
  background: var(--cm-accent) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M5 12l5 5 9-10'/%3E%3C/svg%3E") center/12px no-repeat; }
@media (max-width: 700px) { .tier.featured { transform: none; order: -1; } }
```

## Core moves
- 3 tiers, middle one featured with gradient border, ribbon and filled CTA; others ghost CTAs.
- Feature lists start with what is different from the previous tier ("Everything in Starter, plus").
- CTA text names the plan ("Choose Pro") and the link carries `?plan=`.
- On mobile put the featured plan first with `order: -1`.
- Price uses the serif display face at 48 to 64 px; currency and period small beside it.

## Pitfalls
- Translate trick on the ribbon breaking in RTL: flip the translate as shown.
- Different list lengths making buttons misalign: `margin-top: auto` on the CTA.
- Checkmarks drawn with an emoji or bullet glyph: use the CSS icon so it scales and themes.

## Done when
- [ ] Buttons align on one line at desktop widths.
- [ ] Featured plan stands out in all themes (`shop`, `night`, `noir`).
- [ ] Every CTA routes to the right plan.
