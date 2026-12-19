---
id: web-checkout
title: Checkout flow
category: web-design
tags: [checkout, ecommerce, payment, address, forms, conversion]
summary: Design a short, trustworthy checkout with guest option, address autocomplete hooks, order summary and clear payment step.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Checkout flow

**Use when:** building or reviewing the steps between cart and order confirmation. Every extra field costs conversions.

## Quick start
```html
<div class="checkout">
  <form class="co-form" novalidate>
    <ol class="co-steps"><li aria-current="step">Contact</li><li>Delivery</li><li>Payment</li></ol>
    <section><h2>Contact</h2>
      <label>Mobile<input type="tel" name="phone" autocomplete="tel" inputmode="tel" required placeholder="05x xxx xxxx"></label>
      <label>Email (optional)<input type="email" name="email" autocomplete="email"></label></section>
    <section><h2>Delivery</h2>
      <label>City<input name="city" autocomplete="address-level2" required></label>
      <label>District<input name="district" autocomplete="address-level3" required></label>
      <label>Street and building<input name="street" autocomplete="street-address" required></label></section>
    <section><h2>Payment</h2>
      <div id="payment-element"><!-- provider hosted fields mount here --></div></section>
    <button class="btn block lg">Pay 578 SAR</button>
  </form>
  <aside class="co-summary">line items, subtotal, delivery, VAT 15%, total</aside>
</div>
```

## Snippet
```css
.checkout { display: grid; grid-template-columns: 1fr 400px; gap: 48px; max-width: 1080px; margin-inline: auto; }
.co-form section { padding: 24px; border: 1px solid var(--cm-line); border-radius: 20px; display: grid; gap: 14px; }
.co-form label { display: grid; gap: 6px; font-size: 14px; }
.co-form input { height: 48px; padding: 0 16px; border: 1px solid var(--cm-line); border-radius: 14px; background: var(--cm-bg); }
.co-form input:focus { border-color: var(--cm-ink); outline: 3px solid color-mix(in srgb, var(--cm-accent) 25%, transparent); }
.co-steps { display: flex; gap: 24px; list-style: none; padding: 0; color: var(--cm-muted); font-size: 14px; }
.co-steps [aria-current] { color: var(--cm-ink); font-weight: 600; }
.co-summary { position: sticky; top: 96px; align-self: start; background: var(--cm-surface); border-radius: 22px; padding: 24px; }
@media (max-width: 900px) { .checkout { grid-template-columns: 1fr; } .co-summary { order: -1; position: static; } }
```

## Core moves
- Guest checkout by default; offer account creation after payment.
- Use correct `autocomplete` tokens on every field so browsers fill in one tap.
- Card data never touches your server: mount the provider's hosted fields (Moyasar, Tap, Stripe Elements).
- Show the total on the pay button ("Pay 578 SAR") and VAT line separately (15% in KSA).
- Collapsible order summary on mobile, shown above the form.
- Validate on blur, not on every keystroke; keep entered data after an error.
- Disable the pay button and show a spinner during submission to stop double charges.

## Pitfalls
- Forcing signup before payment: guest checkout lifts completion noticeably.
- Unexpected fees at the last step: show delivery cost in the cart.
- Clearing the form on a server error: re-render with values and an error summary at the top.
- Missing trust cues: add payment logos and "Secure payment" near the button.

## Done when
- [ ] Checkout completes with keyboard only.
- [ ] Autofill fills contact and address in one action on Chrome and Safari.
- [ ] Pay button cannot submit twice.
- [ ] Test payment succeeds in the provider's test mode with its published test card.
