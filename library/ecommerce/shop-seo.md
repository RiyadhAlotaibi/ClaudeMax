---
id: shop-seo
title: Store SEO
category: ecommerce
tags: [seo, structured-data, json-ld, hreflang, arabic-seo, merchant-center]
summary: Rank a Saudi store in Google: Arabic keyword research, product and category pages, Product JSON-LD, hreflang, sitemaps and Merchant Center.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Store SEO

**Use when:** organic traffic is low, launching a new store, or adding a new category.

## Quick start
Product structured data (only real values):
```html
<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "Product",
  "name": "عطر عود رويال 100 مل", "sku": "OUD-100", "brand": { "@type": "Brand", "name": "RiyadhShop" },
  "image": ["https://example-shop.sa/img/oud-royal-1200.webp"],
  "description": "عطر عود يدوم حتى 12 ساعة، مزيج العود والورد الطائفي.",
  "offers": { "@type": "Offer", "price": "240.00", "priceCurrency": "SAR",
    "availability": "https://schema.org/InStock", "url": "https://example-shop.sa/p/oud-royal",
    "shippingDetails": { "@type": "OfferShippingDetails",
      "shippingRate": { "@type": "MonetaryAmount", "value": "25", "currency": "SAR" },
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "SA" } } },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "312" } }
</script>
<link rel="alternate" hreflang="ar-SA" href="https://example-shop.sa/p/oud-royal">
<link rel="alternate" hreflang="en-SA" href="https://example-shop.sa/en/p/oud-royal">
<link rel="alternate" hreflang="x-default" href="https://example-shop.sa/p/oud-royal">
```

## Core moves
- Keyword research in Arabic as people type it, including spelling variants (عبايه / عباية, شنطة / حقيبة). Use Google Search Console queries and Google Trends with region Saudi Arabia.
- Category pages target broad terms ("عبايات سوداء"), product pages target specific ones ("عباية سوداء كريب مطرزة").
- Category pages need 100 to 200 words of unique intro text, filters that do not create indexable duplicate URLs (`noindex` or canonical on filtered views).
- Titles: product name + key attribute + brand, under 60 characters. Meta descriptions 70 to 160 with price and delivery promise.
- URLs: short slugs; Arabic slugs are fine but stay consistent and percent-encoded in sitemaps.
- Out of stock: keep the page live with "notify me" and related products; 301 redirect only when discontinued.
- Submit `sitemap.xml` in Search Console; connect Google Merchant Center for free product listings with SAR prices.
- Internal links: breadcrumbs, related products, category links from blog guides ("كيف تختار عطر العود").

## Pitfalls
- Fake or imported ratings in schema. Google penalises it and it is misleading to buyers.
- Duplicate supplier descriptions across many stores. Rewrite (see shop-product-descriptions).
- Thin product pages with one image and one line of text.

## Done when
- [ ] Product and Breadcrumb JSON-LD pass the Rich Results Test.
- [ ] hreflang pairs valid for Arabic and English.
- [ ] Sitemap submitted and indexed count tracked.
- [ ] Merchant Center feed approved.
