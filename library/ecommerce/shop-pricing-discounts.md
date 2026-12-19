---
id: shop-pricing-discounts
title: Pricing and Discounts
category: ecommerce
tags: [pricing, discounts, margin, vat, promotions, saudi]
summary: Price products from real unit costs with VAT and fees included, set discount floors that protect margin, and run compliant sales.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pricing and Discounts

**Use when:** setting prices for new products, planning a sale (White Friday, Ramadan, National Day) or checking if discounts lose money.

## Quick start
```python
def price_for_margin(cost, target_margin=0.45, pay_fee=0.025, ship_subsidy=10, vat=0.15):
    """Return VAT-inclusive shelf price in SAR for a target contribution margin."""
    net = (cost + ship_subsidy) / (1 - target_margin - pay_fee)      # price before VAT
    gross = net * (1 + vat)
    return round(gross / 5) * 5 - 1                                   # 239, 249, 299 style endings

def margin_after_discount(gross_price, cost, discount=0.20, pay_fee=0.025, ship_subsidy=10, vat=0.15):
    net = gross_price * (1 - discount) / (1 + vat)
    profit = net - cost - ship_subsidy - net * pay_fee
    return profit, profit / net

print(price_for_margin(95))                    # about 259
print(margin_after_discount(259, 95, 0.20))   # still positive?
```

## Core moves
- Unit cost includes product, inbound shipping, customs, packaging, and payment fee (roughly 1 to 3% for cards and Mada, higher for BNPL; use the contract numbers).
- Saudi prices are shown VAT-inclusive to consumers. Net price = shelf price / 1.15.
- Set a discount floor per product: the deepest discount that keeps contribution margin at least 15%. Never go below it in a campaign.
- Charm endings (99, 49, 249) fit mass-market items; round numbers (250, 400) fit luxury and gifts.
- Bundles beat flat discounts: "2 for 399" raises AOV and protects per-unit margin.
- Free shipping threshold about 20 to 30% above current AOV nudges bigger baskets (AOV 180, threshold 229).
- Price anchoring: show the compare-at price only if the product really sold at that price recently.
- Track price changes in a log (date, old, new, reason) for analysis and compliance.

## Pitfalls
- Advertising discounts in KSA may require a Ministry of Commerce discount permit for the sale period. Check current MoC rules and get the permit before the campaign.
- Fake "was" prices are a consumer-protection violation and damage trust.
- Stacking site sale plus coupon plus BNPL fee can turn orders loss-making. Model the worst case.
- Discounting best sellers that sell anyway. Discount slow movers and bundles instead.

## Done when
- [ ] Every product has cost, target margin and discount floor recorded.
- [ ] Campaign discounts checked against the floor.
- [ ] Compare-at prices are real and documented.
- [ ] Discount permit status confirmed for public sales.
