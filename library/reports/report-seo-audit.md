---
id: report-seo-audit
title: SEO Audit Report
category: reports
tags: [seo, lighthouse, audit, core-web-vitals, arabic-seo]
summary: Run a technical and on-page SEO audit with Lighthouse and simple crawls, then report issues by impact with Arabic SEO checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SEO Audit Report

**Use when:** the user wants to know why a site or store is not ranking, or before and after a redesign.

## Quick start
Run against the user's own site (network, ask first):
```bash
npx lighthouse https://example-shop.sa --only-categories=seo,performance,accessibility \
  --output=json --output=html --output-path=./lh --chrome-flags="--headless=new"
curl -s https://example-shop.sa/robots.txt
curl -s https://example-shop.sa/sitemap.xml | grep -c "<loc>"
```
Check on-page basics for a list of URLs:
```python
import requests, re
from html import unescape
for url in open("urls.txt").read().split():
    h = requests.get(url, timeout=15, headers={"User-Agent": "ClaudeMax-SEO-Audit"}).text
    title = unescape(re.search(r"<title>(.*?)</title>", h, re.S).group(1).strip()) if "<title>" in h else ""
    desc = re.search(r'name="description" content="([^"]*)"', h)
    h1 = len(re.findall(r"<h1[\s>]", h))
    canon = bool(re.search(r'rel="canonical"', h))
    print(url, len(title), len(desc.group(1)) if desc else 0, h1, canon)
```

## Core moves
- Thresholds: title 30 to 60 characters, meta description 70 to 160, exactly one H1, canonical on every indexable page.
- Core Web Vitals "good": LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1 (75th percentile, field data from Search Console or CrUX).
- Indexing: robots.txt does not block `/products`, sitemap lists only 200-status canonical URLs, no `noindex` on money pages.
- Arabic SEO: `lang="ar"`, `hreflang` pairs `ar-SA` and `en-SA` plus `x-default`, Arabic keywords in titles as people search them (Saudi dialect terms like "عبايات سوداء" vs formal), readable Arabic slugs or consistent transliteration.
- Structured data: Product, Offer (priceCurrency SAR), AggregateRating only from real reviews, BreadcrumbList, Organization. Validate with Google Rich Results Test.
- Score each issue: impact (High, Medium, Low) x effort (S, M, L). Report quick wins first: High impact, Small effort.
- Include a before and after table when re-auditing.

## Pitfalls
- Treating the Lighthouse SEO score (lab, basic checks) as ranking. It only checks technical basics.
- Lab vs field: Lighthouse runs one simulated device. Report field CWV when available.
- Auditing staging that is `noindex` and reporting it as a problem. Note the environment.

## Done when
- [ ] Lighthouse HTML and JSON saved with date.
- [ ] Every issue has URL examples, impact, effort and fix.
- [ ] Arabic and hreflang checks included.
- [ ] Quick wins list of 5 or fewer at the top.
