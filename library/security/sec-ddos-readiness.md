---
id: sec-ddos-readiness
title: DDoS Readiness for Websites
category: security
tags: [ddos, cdn, availability, origin-protection]
summary: Prepare a site to stay up under floods: CDN in front, hidden origin, caching, rate limits, autoscaling limits and an attack runbook.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# DDoS Readiness for Websites

**Use when:** A store or site that would lose money during an outage, ahead of a launch, sale or campaign, or after a first attack.

## Quick start
```bash
# Allow only Cloudflare to reach the origin (ufw example, ask first)
for ip in $(curl -s https://www.cloudflare.com/ips-v4); do sudo ufw allow from $ip to any port 443 proto tcp; done
sudo ufw deny 443/tcp
# Check the origin IP is not exposed in DNS history or mail headers
dig +short A riyadhshop.sa ; dig +short MX riyadhshop.sa
```

## Core moves
- Put the site behind a CDN with DDoS protection (Cloudflare, AWS CloudFront + Shield, Azure Front Door).
- Hide and lock the origin: firewall allows only CDN ranges, or use Cloudflare Tunnel so the origin has no open inbound port.
- Do not send mail from the origin server and do not expose it on other DNS names; both leak its IP.
- Cache aggressively: static assets 1 year with hashed names, HTML for anonymous users 1 to 5 minutes where possible.
- Rate limit expensive endpoints: search, login, cart, checkout (sec-rate-limiting-bots).
- Set autoscaling maximums and budget alerts so an attack does not become a huge bill.
- Prepare an 'under attack' switch: Cloudflare Under Attack Mode or a stricter WAF profile, and who flips it.
- Load test your own site within the provider's rules to know the breaking point (qa-load-testing-k6).

## Pitfalls
- Origin still reachable directly by IP, so attackers skip the CDN.
- Search endpoints with no caching or limits are the cheapest way to take a site down.
- Assuming the hosting provider absorbs everything; read the plan's limits.
- No status page or communication channel during an outage.

## Done when
- [ ] Origin refuses traffic not coming from the CDN.
- [ ] Static and anonymous pages are cached at the edge.
- [ ] Expensive endpoints are rate limited.
- [ ] An attack runbook with owners exists.
