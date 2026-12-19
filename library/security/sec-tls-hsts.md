---
id: sec-tls-hsts
title: TLS and HSTS Configuration
category: security
tags: [tls, hsts, certificates, nginx]
summary: Serve TLS 1.2 and 1.3 only with modern ciphers, automatic certificate renewal, OCSP and HSTS, and verify an A+ rating.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# TLS and HSTS Configuration

**Use when:** Setting up HTTPS on a server or load balancer, renewing certificates, or failing an SSL scan.

## Quick start
```nginx
server {
  listen 443 ssl; http2 on;
  ssl_certificate     /etc/letsencrypt/live/example.sa/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/example.sa/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
  ssl_prefer_server_ciphers off;
  ssl_session_timeout 1d; ssl_session_cache shared:TLS:10m; ssl_session_tickets off;
  add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
}
server { listen 80; return 301 https://$host$request_uri; }
```

## Core moves
- Generate configs with the Mozilla SSL Configuration Generator, profile 'Intermediate'.
- Certificates: certbot `certbot --nginx -d example.sa -d www.example.sa` (ask first); renewal timer runs twice daily, test with `certbot renew --dry-run`.
- HSTS rollout: start `max-age=300`, then 1 week, then 2 years (`63072000`); add `preload` and submit to hstspreload.org only when every subdomain is HTTPS.
- Redirect all HTTP to HTTPS with 301; set Secure on every cookie.
- Monitor expiry: alert 14 days before (`openssl s_client -connect example.sa:443 -servername example.sa </dev/null | openssl x509 -noout -enddate`).
- Check with `testssl.sh example.sa` or SSL Labs; aim for A+.
- Internal services too: use TLS between load balancer and app when traffic leaves the host.

## Pitfalls
- Serving `cert.pem` instead of `fullchain.pem` breaks Android and API clients (missing intermediate).
- Enabling TLS 1.0/1.1 for 'compatibility' fails PCI DSS.
- HSTS `includeSubDomains` on a domain with an HTTP-only intranet subdomain locks users out.
- Mixed content: HTTP images or scripts on HTTPS pages; add `upgrade-insecure-requests` to CSP.

## Done when
- [ ] SSL Labs grade A+.
- [ ] Only TLS 1.2 and 1.3 are offered.
- [ ] Renewal dry run succeeds and expiry alerts exist.
- [ ] HSTS max-age is at least one year on the production domain.
