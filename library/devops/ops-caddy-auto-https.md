---
id: ops-caddy-auto-https
title: Caddy with automatic HTTPS
category: devops
tags: [caddy, https, lets-encrypt, reverse-proxy, tls, web-server]
summary: Serve sites and proxy apps with Caddy, which gets and renews TLS certificates automatically from a three-line Caddyfile.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Caddy with automatic HTTPS

**Use when:** you want HTTPS on a VPS with the least config possible, or several apps behind one server.

## Quick start
```bash
sudo apt install -y caddy          # official repo, see caddyserver.com/docs/install (ask first)
```
```caddyfile
# /etc/caddy/Caddyfile
{
  email admin@example.com
}

www.example.com {
  redir https://example.com{uri} permanent
}

app.example.com {
  encode zstd gzip
  reverse_proxy 127.0.0.1:3000
  header {
    Strict-Transport-Security "max-age=31536000; includeSubDomains"
    X-Content-Type-Options nosniff
    Referrer-Policy strict-origin-when-cross-origin
    -Server
  }
  log {
    output file /var/log/caddy/app.log
  }
}

static.example.com {
  root * /srv/static
  file_server
  try_files {path} /index.html
}
```
```bash
caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy        # (ask first)
journalctl -u caddy -f
```

## Core moves
- DNS must point to the server and ports 80 and 443 must be open before Caddy can get a certificate.
- `reverse_proxy` sets `X-Forwarded-For` and `X-Forwarded-Proto` for you.
- Load balance: `reverse_proxy 127.0.0.1:3001 127.0.0.1:3002 { lb_policy round_robin health_uri /health }`.
- `try_files {path} /index.html` gives SPA fallback.
- Use `caddy fmt --overwrite` to keep the file tidy.
- Docker image `caddy:2-alpine` with a volume for `/data` keeps certificates across restarts.

## Pitfalls
- Hitting Let's Encrypt rate limits (5 failed validations per hour) while DNS is still wrong. Use `acme_ca https://acme-staging-v02.api.letsencrypt.org/directory` while testing.
- Cloudflare proxy (orange cloud) in front: set SSL mode to Full (strict).
- Losing `/data` in containers means re-issuing certificates on every start.
- Running Nginx and Caddy together: both want port 80.

## Done when
- [ ] Every domain loads over HTTPS with a valid certificate.
- [ ] HTTP redirects to HTTPS automatically.
- [ ] `caddy validate` passes.
- [ ] Certificate storage is persistent.
