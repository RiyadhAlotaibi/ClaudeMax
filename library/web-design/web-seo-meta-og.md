---
id: web-seo-meta-og
title: SEO meta and Open Graph
category: web-design
tags: [seo, meta, open-graph, twitter-card, json-ld, sitemap]
summary: Set titles, descriptions, canonical, hreflang, Open Graph and X cards, JSON-LD, robots.txt and sitemap for every page type.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SEO meta and Open Graph

**Use when:** any public page before launch, and whenever shared links look wrong on WhatsApp, X, LinkedIn or iMessage.

## Quick start
```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Linen Overshirt | RiyadhShop</title>
  <meta name="description" content="Breathable linen overshirt in sand and olive. Free delivery in Riyadh over 200 SAR, 14 day returns.">
  <link rel="canonical" href="https://riyadhshop.example/p/linen-overshirt">
  <link rel="alternate" hreflang="ar" href="https://riyadhshop.example/ar/p/linen-overshirt">
  <link rel="alternate" hreflang="en" href="https://riyadhshop.example/p/linen-overshirt">
  <link rel="alternate" hreflang="x-default" href="https://riyadhshop.example/p/linen-overshirt">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="RiyadhShop">
  <meta property="og:title" content="Linen Overshirt">
  <meta property="og:description" content="Breathable linen in sand and olive.">
  <meta property="og:url" content="https://riyadhshop.example/p/linen-overshirt">
  <meta property="og:image" content="https://riyadhshop.example/og/linen-overshirt.jpg">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="ar_SA">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
</head>
```

## Snippet
```text
# public/robots.txt
User-agent: *
Disallow: /cart
Disallow: /checkout
Disallow: /account
Disallow: /admin
Sitemap: https://riyadhshop.example/sitemap.xml
```
```xml
<!-- public/sitemap.xml -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://riyadhshop.example/</loc><lastmod>2026-12-18</lastmod></url>
  <url><loc>https://riyadhshop.example/p/linen-overshirt</loc><lastmod>2026-12-15</lastmod></url>
</urlset>
```

## Core moves
- Title 50 to 60 characters, unique per page, format "Page | Brand". Description 140 to 160 characters with a reason to click.
- One canonical per page, absolute URL, no query parameters for filters unless they are real landing pages.
- OG image 1200 x 630 JPG or PNG under 300 KB, text large and centred (WhatsApp crops edges). Generate per product with the house template.
- JSON-LD per page type: `Organization` + `WebSite` (home), `Product` (PDP), `Article` (blog), `FAQPage`, `Event`, `BreadcrumbList`.
- `hreflang` pairs for Arabic and English, each page listing all versions including itself.
- `robots.txt` blocks private paths; `noindex` meta for thin pages (search results, filtered combos).
- Submit the sitemap in Google Search Console and Bing Webmaster Tools.

## Pitfalls
- Relative `og:image` URLs: most scrapers need absolute HTTPS URLs.
- Blocking CSS/JS in robots.txt: Google cannot render the page.
- Same title on every page from a template: set it per route.
- Using `robots.txt` to hide private data: it is public and not access control; protect with auth.

## Done when
- [ ] Every indexable page has a unique title, description and canonical.
- [ ] Shared links preview correctly (check with the platform's card validator or a WhatsApp test message).
- [ ] JSON-LD passes the Rich Results Test.
- [ ] `robots.txt` and `sitemap.xml` reachable and listed in Search Console.
