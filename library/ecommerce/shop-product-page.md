---
id: shop-product-page
title: Product Page That Converts
category: ecommerce
tags: [product-page, conversion, cro, ux, mobile, bnpl]
summary: Design a high-converting product page for Saudi mobile shoppers: gallery, price with VAT and BNPL, delivery promise, reviews and sticky buy bar.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Product Page That Converts

**Use when:** building or reviewing a product page on any platform, or when view-to-cart rate is under about 6%.

## Quick start
Mobile order, top to bottom:
```text
1. Gallery: 5 to 8 square images, swipe, pinch zoom, 1 short video (10 to 20 s)
2. Name (under 60 chars) + rating stars with count ("4.7 (312)")
3. Price VAT-inclusive, compare-at price only if real, "السعر شامل الضريبة"
4. BNPL line: "أو 4 دفعات بقيمة 60 ريال مع تابي / تمارا"
5. Options: size and colour as buttons, size guide link, stock hint if under 5
6. Add to cart (pill button, full width) + Buy now / Apple Pay express
7. Delivery promise: "يصلك خلال 2 إلى 4 أيام عمل" + free shipping threshold
8. Trust row: secure payment, easy returns 7 days, authentic product
9. Short benefits (3 to 5 bullets), then full description, specs, care
10. Reviews with photos, Q&A, related products
```

## Snippet
```html
<div class="buybar" role="region" aria-label="Purchase">
  <div><strong>240 ر.س</strong><small>شامل الضريبة</small></div>
  <button class="pill pill--accent" data-add-to-cart>أضف للسلة</button>
</div>
<style>
.buybar{position:fixed;inset-inline:0;bottom:0;display:flex;justify-content:space-between;align-items:center;
  gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;
  box-shadow:0 -6px 24px rgba(26,23,20,.08);transform:translateY(100%);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.buybar.show{transform:none}
.pill{border-radius:999px;padding:14px 28px;font-weight:600;border:0}
.pill--accent{background:#B07A45;color:#fff}
</style>
<script>
const main = document.querySelector("[data-add-to-cart]:not(.buybar *)");
new IntersectionObserver(([e]) => document.querySelector(".buybar").classList.toggle("show", !e.isIntersecting))
  .observe(main);
</script>
```

## Core moves
- The first screen on a 390 px phone must show image, name, price and the add-to-cart button.
- Show the sticky buy bar only after the main button scrolls out of view.
- Express pay buttons (Apple Pay) on the product page cut checkout steps for iPhone users, a large share in KSA.
- Delivery estimate by city if possible; vagueness kills conversion.
- Real urgency only: actual stock counts, real sale end dates. Fake timers break trust and consumer rules.
- Size guide in cm with a "how to measure" image; it reduces returns in fashion.
- Page weight: LCP image under 200 KB, total JS under 200 KB gzip, LCP under 2.5 s on 4G.

## Pitfalls
- Hiding shipping cost until checkout. State it on the page.
- Options as dropdowns on mobile. Use tappable buttons at least 44 px.
- Autoplay video with sound or carousels that move by themselves.

## Done when
- [ ] Above-the-fold check passes on a 390 x 844 viewport.
- [ ] Price shows VAT-inclusive label and BNPL instalment.
- [ ] Delivery promise and return policy visible before add to cart.
- [ ] Mobile LCP under 2.5 s.
