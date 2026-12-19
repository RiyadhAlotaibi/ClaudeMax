---
id: shop-cash-on-delivery
title: Cash on Delivery
category: ecommerce
tags: [cod, cash-on-delivery, rto, otp, risk, saudi]
summary: Offer cash on delivery without losing money: fees, order caps, OTP confirmation, risk scoring and return-to-origin tracking.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cash on Delivery

**Use when:** deciding whether to offer COD, or when COD refusals (return to origin) are eating profit.

## Quick start
COD risk score at checkout (custom store or app logic):
```javascript
function codRisk(o, history) {
  let s = 0;
  if (o.totalHalala > 150000) s += 40;                  // over SAR 1,500
  if (!history.deliveredOrders) s += 20;                 // first order
  if (history.refusedOrders >= 1) s += 50;
  if (!o.shortAddress) s += 10;                          // no national address
  if (o.city && REMOTE.has(o.city)) s += 10;
  if (o.createdHour >= 0 && o.createdHour < 6) s += 5;
  return s;   // 0-30 allow, 31-60 allow after OTP + call, 61+ prepaid only
}
```
Profit check per COD order:
```text
COD fee from carrier (example)        SAR 10 to 20 per order, check your contract
Refusal cost = outbound + return ship + repacking   about SAR 40 to 60
Break-even refusal rate = margin per order / refusal cost
Example: margin SAR 60, refusal cost SAR 50  ->  COD pays while refusals stay under about 50% of the margin ratio
```

## Core moves
- Charge a visible COD fee (for example SAR 10 to 15) or give a small prepaid incentive; both shift buyers to Mada, Apple Pay or BNPL.
- Cap COD order value (common caps SAR 1,000 to 2,000) and hide COD for high-risk scores.
- Confirm every COD order by OTP at checkout or WhatsApp "confirm / cancel" message before shipping; unconfirmed orders after 24 hours are cancelled.
- Block COD for phones or addresses with a past refusal; keep a refusal list in the store database.
- Track COD share, refusal (RTO) rate per city and carrier, and remittance delay. Healthy RTO is under 10%.
- Reconcile carrier COD remittances weekly against delivered orders; carriers pay collected cash on a cycle (often weekly).
- Offer Tabby or Tamara as the "pay later" alternative; many COD buyers mainly want to pay after seeing the product.

## Pitfalls
- Counting COD orders as revenue at order time. Recognise on delivery and cash receipt.
- No confirmation step: impulse COD orders get refused at the door.
- Shipping high-value perfume and electronics on COD to first-time buyers.

## Done when
- [ ] COD fee, cap and risk rules configured.
- [ ] OTP or WhatsApp confirmation runs before dispatch.
- [ ] RTO rate and remittances tracked weekly.
