---
id: ops-shared-hosting-deploy
title: Hostinger and shared hosting deploy
category: devops
tags: [hostinger, shared-hosting, cpanel, hpanel, ftp, htaccess, php]
summary: Put static, PHP or Node sites on Hostinger or cPanel shared hosting with Git deploy, SFTP, .htaccess and SSL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hostinger and shared hosting deploy

**Use when:** the site lives on a shared plan (Hostinger hPanel, cPanel, Plesk) with no root access, usually static HTML, PHP, WordPress or a small Node app.

## Quick start
```bash
npm run build
# SFTP upload of the build output (ask first)
sftp -P 65002 u123456789@123.45.67.89
sftp> cd domains/example.com/public_html
sftp> put -r dist/*
```
Or rsync over SSH (Hostinger Premium and above):
```bash
rsync -avz --delete -e "ssh -p 65002" dist/ u123456789@123.45.67.89:domains/example.com/public_html/   # (ask first)
```
```apache
# public_html/.htaccess
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
Options -Indexes
<FilesMatch "\.(env|log|sql|bak)$">
  Require all denied
</FilesMatch>
```

## Core moves
- Web root is `public_html` (Hostinger: `domains/<domain>/public_html`); upload the build output, not the source.
- hPanel, Advanced, Git: connect a repo and enable auto deployment with the webhook URL on push.
- SSL: hPanel, Security, SSL, install the free Lets Encrypt certificate, then force HTTPS with the rule above.
- PHP version per domain in hPanel, Advanced, PHP Configuration; use 8.2 or newer.
- Node apps on Hostinger Business and Cloud plans: use the Node.js app section, set the start file and env vars there.
- Keep secrets above the web root (`/home/user/config/.env`), never inside `public_html`.
- Databases: create in hPanel, connect with host `localhost` from the same account.

## Pitfalls
- Uploading `.git` or `.env` into `public_html` exposes source and keys. Deny them in `.htaccess` and do not upload them.
- 500 errors after editing `.htaccess` usually mean a syntax error; check the error log in hPanel.
- File permissions: folders 755, files 644. Never 777.
- `rsync --delete` with the wrong path deletes the live site; dry run with `-n` first.

## Done when
- [ ] Site loads on the domain with HTTPS forced.
- [ ] Deploy is repeatable (Git deploy or one rsync command in the README).
- [ ] No `.env`, `.git` or backups are reachable by URL.
- [ ] SPA routes or pretty URLs work on refresh.
