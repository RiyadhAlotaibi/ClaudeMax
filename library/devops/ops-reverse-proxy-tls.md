---
id: ops-reverse-proxy-tls
title: TLS certificates and reverse proxy hardening
category: devops
tags: [tls, https, certbot, lets-encrypt, nginx, hsts, websocket]
summary: Add Let's Encrypt TLS to Nginx with certbot, auto renewal, HSTS, HTTP to HTTPS redirect and websocket proxying.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# TLS certificates and reverse proxy hardening

**Use when:** an Nginx reverse proxy already serves an app over HTTP and needs a real certificate, strong TLS and correct proxy headers.

## Quick start
```bash
sudo apt install -y certbot python3-certbot-nginx                 # (ask first)
sudo certbot --nginx -d example.com -d www.example.com --redirect  # (ask first)
sudo certbot renew --dry-run
systemctl list-timers | grep certbot
```
```nginx
server {
  listen 443 ssl;
  http2 on;
  server_name example.com;
  ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_session_cache shared:SSL:10m;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  server_tokens off;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;      # websockets
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto https;
    proxy_read_timeout 60s;
  }
}
```

## Core moves
- Certbot installs a systemd timer that renews certificates 30 days before the 90-day expiry.
- Wildcard certificates need DNS validation: `certbot certonly --dns-cloudflare -d '*.example.com'` (ask first).
- Allow only TLS 1.2 and 1.3; test the result at ssllabs.com/ssltest and aim for grade A.
- Start HSTS with `max-age=300`, then raise to one year once HTTPS is stable everywhere.
- Trust proxy headers in the app (`app.set("trust proxy", 1)` in Express) so it sees HTTPS and real IPs.
- Rate limit abusive paths: `limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;`.

## Pitfalls
- HSTS `preload` is hard to undo; add it only when every subdomain is HTTPS.
- Port 80 blocked by the firewall makes HTTP-01 validation fail.
- Certificates expire silently when the timer is disabled; add an expiry check in uptime monitoring.
- Missing `Upgrade` headers make websockets fall back or fail with 400.

## Done when
- [ ] Site serves a valid certificate and HTTP redirects to HTTPS.
- [ ] `certbot renew --dry-run` succeeds.
- [ ] SSL Labs grade is A or better.
- [ ] App logs show real client IPs and `https` scheme.
