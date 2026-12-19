---
id: web-saas-homepage
title: SaaS homepage
category: web-design
tags: [saas, homepage, product, screenshots, signup, b2b]
summary: Structure a SaaS homepage that explains the product in 5 seconds, shows real UI, and routes to signup, demo or pricing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SaaS homepage

**Use when:** the site sells software and must serve both new visitors (what is it?) and returning users (log in, docs, pricing).

## Quick start
```html
<header class="nav">
  <a class="logo" href="/">Acme</a>
  <nav aria-label="Main"><a href="/product">Product</a><a href="/pricing">Pricing</a><a href="/docs">Docs</a></nav>
  <a class="link" href="/login">Log in</a>
  <a class="btn" href="/signup">Start free</a>
</header>
<section class="hero">
  <h1>Invoices that <em>chase</em> themselves</h1>
  <p class="lead">Acme sends, tracks and reminds, so you get paid 11 days sooner.</p>
  <div class="row"><a class="btn" href="/signup">Start free</a><a class="btn ghost" href="/demo">Book a demo</a></div>
  <figure class="shot"><img src="/ui-dashboard.avif" width="1600" height="1000" alt="Acme dashboard showing overdue invoices"></figure>
</section>
```

## Snippet
```css
.shot { margin: 56px auto 0; max-width: 1100px; border-radius: 22px; overflow: hidden;
  border: 1px solid var(--cm-line); box-shadow: 0 40px 80px -30px rgba(20,20,20,.35);
  background: var(--cm-surface); }
.shot img { width: 100%; height: auto; display: block; }
.feature-row { display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px; align-items: center; }
.feature-row:nth-child(even) { direction: rtl; }        /* alternate image side */
.feature-row:nth-child(even) > * { direction: ltr; }
[dir="rtl"] .feature-row:nth-child(even) > * { direction: rtl; }
@media (max-width: 860px) { .feature-row { grid-template-columns: 1fr; gap: 28px; } }
```

## Core moves
- Hero formula: verb-led outcome + concrete number + real screenshot. No abstract 3D blobs.
- Two CTAs max: primary "Start free" (pill, filled) and secondary "Book a demo" (pill, ghost).
- Below the hero: logo strip, then 3 to 5 alternating feature rows, each with one screenshot.
- Add an integrations grid and a security strip (SSO, SOC 2, data region) for B2B buyers.
- Pricing teaser with "from $12/mo" linking to `/pricing`; never hide price entirely.
- Keep `Log in` visible top right for returning users.
- Export screenshots at 2x, AVIF/WebP, with `width` and `height` set to prevent CLS.

## Pitfalls
- Feature lists without context: write "Send reminders automatically" not "Automation engine".
- Fake UI mockups that do not match the product: buyers notice in the trial.
- Autoplay video hero with sound or 8 MB size: use a poster image and a click-to-play dialog.
- Dark screenshot on a white `shop` page: frame it in a `--cm-surface` card so it does not float.

## Done when
- [ ] A stranger can say what the product does after 5 seconds on the hero.
- [ ] Signup, demo, pricing and login are reachable from the top bar on mobile.
- [ ] Every screenshot has alt text and fixed dimensions.
- [ ] CLS under 0.1 and LCP under 2.5 s on 4G throttling.
