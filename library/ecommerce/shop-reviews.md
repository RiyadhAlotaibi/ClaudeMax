---
id: shop-reviews
title: Customer Reviews Strategy
category: ecommerce
tags: [reviews, ratings, ugc, trust, moderation, schema]
summary: Collect more genuine reviews with timed requests and photo incentives, moderate fairly, reply well and display them for trust and SEO.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Customer Reviews Strategy

**Use when:** products have few reviews, ratings feel low, or the store needs more social proof on product pages.

## Quick start
Request timing after delivery:
```text
Perfume, cosmetics      +5 days after delivery   (time to try it)
Fashion, abayas         +3 days                  (fit is known quickly)
Electronics             +10 days
Reminder                once, 4 days after the first request, then stop
```
WhatsApp or email request:
```text
هلا {{name}}، وصلك {{product}}؟ رأيك يهمنا ويساعد غيرك يختار.
قيّم المنتج بضغطة: {{link}}
شارك صورة مع تقييمك واحصل على 10% على طلبك القادم.
```
Reply templates:
```text
Positive:  شكراً {{name}} على كلامك الجميل، سعداء إن {{product}} عجبك.
Negative:  نعتذر يا {{name}}، تواصلنا معك على الواتساب لنحل الموضوع اليوم.
```

## Core moves
- Only verified buyers can review: link each review to a delivered order.
- Make it one tap: star rating first, text optional, photo optional.
- Incentivise the act of reviewing (points or a small code), never a positive rating. The reward is the same for 1 star or 5 stars.
- Reply to every negative review within 24 hours, publicly and briefly, then solve privately. Fix the cause (size guide, packaging, carrier).
- Publish negative reviews too. A 4.6 to 4.8 average with some criticism converts better than a perfect 5.0.
- Show on product pages: average, count, distribution bars, photo reviews first, filter by star.
- Add AggregateRating schema only from these real reviews (see shop-seo).
- Monthly: mine reviews for recurring words (size, smell, delivery) and feed product and ops fixes.

## Pitfalls
- Fake, bought or copied reviews. They mislead consumers, can breach Saudi e-commerce and consumer-protection rules, and get stores penalised by Google and marketplaces.
- Deleting critical reviews. Remove only abuse, spam or personal data.
- Asking for reviews before delivery, which produces complaints about delivery not the product.

## Done when
- [ ] Automated, timed review requests after delivery.
- [ ] Only verified buyer reviews published, including critical ones.
- [ ] Negative reviews answered within 24 hours.
- [ ] Monthly review themes report shared with the team.
