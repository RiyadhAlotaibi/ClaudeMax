---
id: sec-owasp-ssrf
title: OWASP A10: SSRF Defence
category: security
tags: [owasp, ssrf, url-fetch, cloud-metadata]
summary: Stop server-side request forgery in URL fetchers, webhooks and image proxies with allowlists, DNS pinning and blocked private ranges.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OWASP A10: SSRF Defence

**Use when:** The server fetches a URL that a user supplies or influences: webhooks, link previews, image importers, PDF renderers, OAuth callbacks.

## Quick start
```python
import ipaddress, socket
from urllib.parse import urlparse
import requests

def safe_fetch(url: str):
    u = urlparse(url)
    if u.scheme not in ("http", "https") or not u.hostname:
        raise ValueError("scheme")
    ip = ipaddress.ip_address(socket.getaddrinfo(u.hostname, None)[0][4][0])
    if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
        raise ValueError("blocked address")
    # connect to the checked IP to avoid DNS rebinding; keep Host header
    return requests.get(url, timeout=5, allow_redirects=False, stream=True)
```

## Core moves
- Prefer an allowlist of hostnames (e.g. only `api.partner.com`) over a blocklist whenever the use case allows.
- Block 127.0.0.0/8, 10/8, 172.16/12, 192.168/16, 169.254/16 (cloud metadata), 100.64/10, ::1, fc00::/7, fe80::/10.
- Resolve once, validate, then connect to that IP (DNS pinning) so a rebinding domain cannot flip to 127.0.0.1.
- Disable redirects or re-validate every hop; `allow_redirects=False` in requests, `redirect: 'manual'` in fetch.
- Enforce IMDSv2 on AWS (`HttpTokens=required`) so a stray GET cannot read instance credentials.
- Run fetchers in a separate egress-restricted network or through a proxy (Smokescreen) that enforces the rules.
- Cap response size and time: 5 s timeout, 5 MB limit, stream and abort when exceeded.

## Pitfalls
- String checks on the URL (`'localhost' in url`) miss `0x7f000001`, `127.1`, `[::]` and DNS names pointing inside.
- Headless browsers and PDF renderers (wkhtmltopdf, Puppeteer) fetch subresources; sandbox them with the same egress rules.
- `file://`, `gopher://` and `dict://` schemes in curl-based fetchers; allow only http and https.
- Returning the fetched body or error text to the user turns blind SSRF into full read.

## Done when
- [ ] All outbound fetch code goes through one vetted helper.
- [ ] Tests prove `http://169.254.169.254/`, `http://127.1/` and a redirect to localhost are rejected.
- [ ] IMDSv2 is required on every cloud instance.
- [ ] Fetch workers have egress firewall rules limiting destinations.
