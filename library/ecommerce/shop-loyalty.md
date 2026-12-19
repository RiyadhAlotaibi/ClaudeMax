---
id: shop-loyalty
title: Loyalty Programs
category: ecommerce
tags: [loyalty, points, tiers, retention, rewards, referral]
summary: Design a profitable points, tiers and referral program, with earn and burn maths, expiry, liability tracking and retention measurement.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Loyalty Programs

**Use when:** repeat purchase rate is low, or the store wants to reward its best customers without blanket discounts.

## Quick start
Earn and burn rules (example):
```text
Earn     1 point per SAR 1 spent (on delivered, non-returned orders, excluding VAT and shipping)
Burn     100 points = SAR 5 off   ->  5% back in value
Minimum  redeem from 200 points, max 30% of an order
Expiry   12 months after earning
Bonus    +100 signup, +50 photo review, +200 birthday, referral: SAR 30 for friend and SAR 30 for referrer after first delivered order
Tiers    Silver 0+, Gold SAR 1,500/yr (1.25x points, free shipping), Platinum SAR 4,000/yr (1.5x, early access, gift)
```
Cost check:
```python
def program_cost(revenue, redemption_rate=0.6, back=0.05, gross_margin=0.45):
    cost = revenue * back * redemption_rate          # only redeemed points cost money
    return cost, cost / (revenue * gross_margin)     # share of gross profit
print(program_cost(400_000))                          # (12000.0, 0.067)
```

## Core moves
- Value back of 3 to 7% is typical; keep the cost under about 10% of gross profit.
- Award points only after the return window closes (delivery + 7 days) to avoid reversals.
- Track liability: outstanding points x value per point x expected redemption rate; report it monthly to the owner.
- Tiers reward behaviour that matters: annual spend, not number of logins.
- Non-discount perks cost little and feel premium: early access to drops, free gift wrap, priority WhatsApp support, free exchange shipping.
- Show the balance everywhere: header, cart ("You have 640 points = SAR 32"), order confirmation.
- Salla and Zid have loyalty features and apps; use them before building custom.
- Measure: repeat rate and purchase frequency of members vs non-members, with the same cohort months (see report-cohort-analysis).

## Pitfalls
- Points so slow to earn that nobody redeems. First reward should be reachable within 2 orders.
- Unlimited stacking with coupons and sales. Set a max redemption share per order.
- Changing rules without notice. Give 30 days notice and honour earned points.

## Done when
- [ ] Earn, burn, expiry and tier rules published on a loyalty page.
- [ ] Program cost modelled as a share of gross profit.
- [ ] Points liability reported monthly.
- [ ] Member vs non-member repeat rate measured.
