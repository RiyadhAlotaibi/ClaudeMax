---
id: sec-waf-rules
title: Web Application Firewall Rules
category: security
tags: [waf, modsecurity, cloudflare, owasp-crs]
summary: Put a WAF in front of a site with OWASP CRS or Cloudflare rules, tune false positives, and add custom blocks for your own paths.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Web Application Firewall Rules

**Use when:** A public site or API needs an extra filtering layer against common attacks, scanners and abuse in front of secure code.

## Quick start
```nginx
# nginx + ModSecurity v3 + OWASP Core Rule Set (install packages first, ask first)
modsecurity on;
modsecurity_rules_file /etc/nginx/modsec/main.conf;   # includes crs-setup.conf and rules/*.conf
```
```text
# Cloudflare custom rule expressions (Security, WAF, Custom rules)
(http.request.uri.path contains "/wp-login.php" and not ip.src in $office_ips)        -> Block
(http.request.uri.path matches "^/(\.env|\.git|phpmyadmin)")                         -> Block
(http.request.uri.path eq "/api/login" and cf.threat_score gt 20)                      -> Managed Challenge
```

## Core moves
- A WAF is defence in depth, not a fix: keep parameterized queries and output encoding in the code.
- Start CRS at paranoia level 1 in `DetectionOnly` (`SecRuleEngine DetectionOnly`) for a week, then switch to `On`.
- Tune false positives with targeted exclusions: `SecRuleUpdateTargetById 942100 "!ARGS:comment"`, not by disabling whole rules.
- Block paths that should never be hit: dotfiles, backup extensions, admin tools you do not run.
- Restrict admin areas by IP or require login at the edge (Cloudflare Access).
- Enable managed rulesets (Cloudflare Managed, AWS `AWSManagedRulesCommonRuleSet`, `KnownBadInputs`).
- Log every block with rule id and request id, and review the top 20 weekly.

## Pitfalls
- Leaving the origin IP reachable lets attackers bypass the WAF; allow only the CDN IP ranges at the origin firewall.
- Rules on URL path only miss payloads in JSON bodies; make sure body inspection is on and sized (`SecRequestBodyLimit`).
- Paranoia level 3 or 4 on a shop blocks real customers; raise slowly.
- Arabic text in forms can trigger encoding rules; test with real Arabic input.

## Done when
- [ ] WAF runs in blocking mode with a tuned exclusion list.
- [ ] Origin accepts traffic only from the CDN or WAF.
- [ ] Test payloads (`' OR 1=1--`, `<script>`) against your own site are blocked and logged.
- [ ] Weekly review of top blocked rules is scheduled.
