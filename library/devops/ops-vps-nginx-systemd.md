---
id: ops-vps-nginx-systemd
title: VPS deploy with Nginx and systemd
category: devops
tags: [vps, nginx, systemd, ubuntu, linux, deploy, ufw]
summary: Run an app on an Ubuntu VPS as a systemd service behind Nginx, with a deploy user, firewall and restart on failure.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VPS deploy with Nginx and systemd

**Use when:** an API or SSR app must run on your own Ubuntu or Debian server (Hostinger VPS, DigitalOcean, Hetzner, Lightsail).

## Quick start
```bash
# on the server, as root (ask first for every line)
adduser --disabled-password deploy
apt update && apt install -y nginx ufw
ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable
```
```ini
# /etc/systemd/system/app.service
[Unit]
Description=My app
After=network.target

[Service]
User=deploy
WorkingDirectory=/srv/app/current
EnvironmentFile=/srv/app/.env
ExecStart=/usr/bin/node dist/server.js
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=full

[Install]
WantedBy=multi-user.target
```
```nginx
# /etc/nginx/sites-available/app
server {
  listen 80;
  server_name app.example.com;
  client_max_body_size 20m;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
```bash
ln -s /etc/nginx/sites-available/app /etc/nginx/sites-enabled/   # (ask first)
nginx -t && systemctl reload nginx                               # (ask first)
systemctl daemon-reload && systemctl enable --now app            # (ask first)
journalctl -u app -f
```

## Core moves
- App binds to `127.0.0.1`, never `0.0.0.0`; only Nginx is public.
- Deploy layout: `/srv/app/releases/<sha>` plus a `current` symlink; switch with `ln -sfn` then `systemctl restart app`.
- Keep `.env` at `chmod 600`, owned by `deploy`.
- SSH: key-only login, `PasswordAuthentication no`, `PermitRootLogin no` in `/etc/ssh/sshd_config` (ask first).
- Add HTTPS next with certbot (see ops-reverse-proxy-tls).
- Enable unattended security upgrades: `apt install unattended-upgrades` (ask first).

## Pitfalls
- 502 Bad Gateway: the app is down or on another port; check `systemctl status app` and `ss -tlnp`.
- Locked out after `ufw enable` without allowing SSH first. Allow OpenSSH before enabling.
- `nginx -t` skipped before reload: one typo takes every site down.
- Logs fill the disk: set `SystemMaxUse=500M` in `/etc/systemd/journald.conf`.

## Done when
- [ ] App runs as a non-root systemd service and restarts on crash.
- [ ] Nginx proxies the domain and `nginx -t` passes.
- [ ] Firewall allows only SSH, 80 and 443.
- [ ] Password SSH login is disabled.
