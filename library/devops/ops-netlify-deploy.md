---
id: ops-netlify-deploy
title: Deploy to Netlify
category: devops
tags: [netlify, static-site, jamstack, functions, redirects, forms]
summary: Host static and SPA sites on Netlify with netlify.toml, redirects, headers, functions and deploy previews.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Deploy to Netlify

**Use when:** a static site, SPA or Astro or Hugo site needs simple hosting with form handling and branch previews.

## Quick start
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200          # SPA fallback

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```
```bash
npm i -g netlify-cli            # (ask first)
netlify login
netlify init                    # link repo and set up CI
netlify deploy                  # draft URL (ask first)
netlify deploy --prod           # (ask first)
```

## Core moves
- Keep all config in `netlify.toml` so it is versioned, not hidden in the dashboard.
- SPA routing needs the `/* /index.html 200` rule or deep links return 404.
- Functions live in `netlify/functions/name.mjs` and answer at `/.netlify/functions/name`.
- Netlify Forms: add `data-netlify="true"` and a `name` to a `<form>`; submissions show in the dashboard.
- Deploy previews per PR and branch deploys (`staging` branch) are on by default.
- Env vars: `netlify env:set API_URL https://api.example.com` (ask first), scoped by context.
- Rollback: Deploys, pick an older deploy, Publish deploy.

## Pitfalls
- `publish` folder wrong (`build` vs `dist`): the site shows "Page not found".
- Redirect order matters: the first match wins; put specific rules above the SPA catch-all.
- Build minutes are limited on the free tier; cache with `netlify-plugin-cache` or build less often.
- Mixed content warnings when the API is `http://`; use HTTPS endpoints.

## Done when
- [ ] `netlify.toml` defines build, publish, redirects and headers.
- [ ] Deep links on the SPA load without 404.
- [ ] Custom domain has HTTPS and the www redirect works.
- [ ] Previews appear on pull requests.
