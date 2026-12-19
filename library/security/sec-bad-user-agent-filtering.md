---
id: sec-bad-user-agent-filtering
title: Bad User Agent and Scanner Filtering
category: security
tags: [user-agent, bots, nginx, robots]
summary: Block known vulnerability scanners and abusive crawlers by user agent and behaviour at nginx or Cloudflare, without blocking real users.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Bad User Agent and Scanner Filtering

**Use when:** Logs show scanner traffic (sqlmap, nikto, masscan), aggressive scrapers or empty user agents hitting your own site.

## Quick start
```nginx
map $http_user_agent $bad_ua {
    default 0;
    ""                         1;   # empty UA
    ~*(sqlmap|nikto|nmap|masscan|zgrab|nuclei|wpscan|acunetix|dirbuster|gobuster|ffuf) 1;
    ~*(python-requests|curl|wget|go-http-client|libwww-perl) 2;   # scripts: limit, do not block outright
}
server {
    if ($bad_ua = 1) { return 444; }        # close connection, no response
    location /api/ { if ($bad_ua = 2) { set $limit_key $binary_remote_addr; } }
}
```

## Core moves
- User agents are trivially spoofed: treat UA filtering as noise reduction, not a security boundary.
- Block scanner signatures and empty UAs outright; rate limit generic HTTP libraries instead of blocking them (your own integrations may use them).
- Verify good bots by reverse DNS, not UA: Googlebot resolves to `*.googlebot.com` and forward-confirms (`host 66.249.66.1`).
- Cloudflare: use `cf.client.bot` (verified bots) and Bot Fight Mode; rule `(http.user_agent eq "") -> Block`.
- Return 444 (nginx) or a plain 403 to scanners; do not send detailed error pages.
- Pair with path traps: requests for `/wp-admin` on a non-WordPress site come from scanners, so block that IP for an hour (fail2ban).
- Review the top 50 UAs monthly: `awk -F'"' '{print $6}' access.log | sort | uniq -c | sort -rn | head -50`.

## Pitfalls
- Blocking `curl` breaks your own health checks and partners; allowlist their IPs first.
- robots.txt is a request, not a control; bad bots ignore it and read it to find hidden paths.
- Overly broad regex (`bot`) blocks Googlebot and hurts SEO.
- `if` inside nginx `location` has surprising semantics; prefer `map` plus a single `if` with `return`.

## Done when
- [ ] Scanner UAs and empty UAs get 444 or 403.
- [ ] Googlebot and Bingbot still crawl normally (check Search Console).
- [ ] Generic HTTP libraries are rate limited, not blocked.
- [ ] Monthly UA review is in the ops calendar.
