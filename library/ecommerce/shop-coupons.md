---
id: shop-coupons
title: Coupons and Influencer Codes
category: ecommerce
tags: [coupons, discount-codes, influencers, validation, fraud]
summary: Design coupon rules, generate unique codes, validate them safely on the server, and measure influencer codes by real profit.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Coupons and Influencer Codes

**Use when:** creating discount codes for campaigns, influencers (very common in Saudi marketing) or customer recovery, and tracking their return.

## Quick start
Unique single-use codes:
```python
import secrets, string
ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"         # no 0/O or 1/I confusion
def codes(prefix, n, length=6):
    out = set()
    while len(out) < n:
        out.add(prefix + "-" + "".join(secrets.choice(ALPHABET) for _ in range(length)))
    return sorted(out)
print(codes("WB26", 3))   # e.g. ['WB26-7KQ2MX', ...]
```
Server-side validation:
```javascript
function applyCoupon(c, cart, customer, now = new Date()) {
  if (!c || !c.active) return { ok: false, reason: "invalid" };
  if (now < c.startsAt || now > c.endsAt) return { ok: false, reason: "expired" };
  if (c.usedCount >= c.maxUses) return { ok: false, reason: "used_up" };
  if (c.perCustomer && customer.usesOf(c.code) >= c.perCustomer) return { ok: false, reason: "limit" };
  const eligible = cart.lines.filter(l => !l.onSale && (!c.categories || c.categories.includes(l.category)));
  const base = eligible.reduce((s, l) => s + l.priceHalala * l.qty, 0);
  if (base < c.minSubtotalHalala) return { ok: false, reason: "min_subtotal" };
  const off = c.type === "percent" ? Math.floor(base * c.value / 100) : c.valueHalala;
  return { ok: true, discountHalala: Math.min(off, c.maxDiscountHalala ?? off, base) };
}
```

## Core moves
- Every coupon has: type (percent, fixed, free shipping), value, cap (max SAR off), minimum subtotal, start and end, total uses, per-customer uses, eligible categories, stackable or not.
- Default: no stacking with sale prices or other coupons.
- Influencer codes: one code per influencer (`NOURA10`), track orders, revenue, new customers, return rate and net profit per code; pay commission on delivered, non-returned orders only.
- Recovery codes (abandoned cart, apology) are unique, single use, expire in 48 to 72 hours.
- Increment usage in the same database transaction that confirms payment, with a conditional update (`WHERE used_count < max_uses`).
- Report: discount cost as % of revenue per code; flag codes over 15%.

## Pitfalls
- Public codes leak to coupon sites. Use caps and end dates on every public code.
- Validating only in the browser. Always recompute on the server at payment time.
- Percent codes on already discounted items erase margin. Exclude sale items by default.

## Done when
- [ ] Every code has cap, dates, limits and eligibility set.
- [ ] Validation runs server-side and usage increments atomically.
- [ ] Influencer report shows net profit per code.
