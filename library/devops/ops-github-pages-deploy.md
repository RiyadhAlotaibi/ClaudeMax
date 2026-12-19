---
id: ops-github-pages-deploy
title: Deploy a built site to GitHub Pages with Actions
category: devops
tags: [github-pages, github-actions, vite, static-site, custom-domain, cname]
summary: Build a Vite, Astro or Next export site in Actions and publish it to GitHub Pages with a custom domain and HTTPS.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Deploy a built site to GitHub Pages with Actions

**Use when:** a site needs a build step (npm run build) and should be hosted free on GitHub Pages, optionally on your own domain.

## Quick start
Settings, Pages, Source: **GitHub Actions**. Then:
```yaml
# .github/workflows/pages.yml
name: Pages
on: { push: { branches: [main] }, workflow_dispatch: {} }
permissions: { contents: read, pages: write, id-token: write }
concurrency: { group: pages, cancel-in-progress: false }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci && npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: "${{ steps.d.outputs.page_url }}" }
    steps:
      - id: d
        uses: actions/deploy-pages@v4
```

## Core moves
- Project sites live at `https://user.github.io/repo/`: set Vite `base: "/repo/"` or Astro `base: "/repo"`.
- Next.js: `output: "export"` and `basePath: "/repo"` in `next.config.js`, publish `out`.
- Custom domain: add it in Settings, Pages, then DNS `CNAME www -> user.github.io` and apex `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
- Tick "Enforce HTTPS" once the certificate is issued (can take up to 24 hours).
- Verify the domain in account Settings, Pages to block domain takeovers.
- Pages has a soft limit of 1 GB site size and 100 GB bandwidth per month.

## Pitfalls
- Blank page with 404 for assets: the `base` path is missing.
- SPA deep links 404: copy `index.html` to `404.html` in the build (`cp dist/index.html dist/404.html`).
- Files starting with `_` are skipped by Jekyll on branch deploys; the Actions artifact flow avoids that.
- Pages is public even for private repos on free plans; never deploy secrets in the bundle.

## Done when
- [ ] Workflow deploys on every push to main.
- [ ] Assets load with the correct base path.
- [ ] Custom domain resolves and HTTPS is enforced.
- [ ] Domain is verified on the account.
