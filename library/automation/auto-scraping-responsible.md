---
id: auto-scraping-responsible
title: Scraping responsibly
category: automation
tags: [scraping, robots-txt, rate-limit, requests, beautifulsoup, ethics]
summary: Collect public web data politely, checking robots.txt and terms, rate limiting, caching, and preferring official APIs over HTML scraping.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scraping responsibly

**Use when:** the user needs structured data from public pages (prices, docs, listings) and no API or export exists.

## Quick start (Python)
```python
# pip install requests beautifulsoup4   (ask first)
import time, urllib.robotparser, requests
from bs4 import BeautifulSoup

BASE = "https://example.com"
UA = "ClaudeMaxBot/1.0 (+https://example.com/bot-info)"   # generic, no personal email
rp = urllib.robotparser.RobotFileParser(f"{BASE}/robots.txt"); rp.read()
delay = rp.crawl_delay(UA) or 2.0                         # seconds between requests

s = requests.Session(); s.headers["User-Agent"] = UA
rows = []
for page in range(1, 6):
    url = f"{BASE}/products?page={page}"
    if not rp.can_fetch(UA, url):
        print("robots.txt disallows", url); break
    r = s.get(url, timeout=20)
    if r.status_code == 429:
        time.sleep(int(r.headers.get("Retry-After", 60))); continue
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")
    for card in soup.select(".product-card"):
        rows.append({"name": card.select_one("h3").get_text(strip=True),
                     "price": card.select_one(".price").get_text(strip=True)})
    time.sleep(delay)
print(len(rows), "rows")
```

## Core moves
- Order of preference: official API > downloadable export or RSS > sitemap plus pages > HTML scraping.
- Read the site's terms; if they forbid automated access, stop and tell the user.
- Rate: one request every 1 to 2 seconds per host, single connection, longer at night is not needed. Back off on 429 and 503.
- Cache responses on disk (`requests-cache`, or save HTML by URL hash) so re-runs do not refetch.
- Use conditional requests: send `If-None-Match` with a saved `ETag` to get `304 Not Modified`.
- Dynamic pages: look in DevTools Network for the JSON endpoint the page calls; it is lighter than rendering. Use Playwright only when needed.
- Save raw HTML alongside parsed CSV so parsing bugs can be fixed without refetching.

## Pitfalls
- Collecting personal data (names, phones, emails of individuals) creates legal duties under PDPL and GDPR. Do not compile personal information.
- Bypassing logins, paywalls, CAPTCHAs or bot protection. Out of scope; stop.
- Spoofing a real browser User-Agent to evade blocks. Identify honestly or do not scrape.
- Selectors break when the site redesigns. Validate row counts and alert on zero results.

## Done when
- [ ] robots.txt and terms were checked and respected.
- [ ] Requests are rate limited with backoff and caching.
- [ ] Output is a clean CSV or JSON with a row count report.
- [ ] No personal data or protected content was collected.
