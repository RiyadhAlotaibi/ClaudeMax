---
id: ops-firebase-hosting
title: Firebase Hosting deploy
category: devops
tags: [firebase, hosting, preview-channels, spa, cdn, google]
summary: Host SPAs and static sites on Firebase Hosting with rewrites, cache headers, preview channels and GitHub Actions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Firebase Hosting deploy

**Use when:** a frontend uses Firebase (Auth, Firestore) or needs a fast global CDN with easy preview links.

## Quick start
```bash
npm i -g firebase-tools                     # (ask first)
firebase login
firebase init hosting                       # choose dist, SPA: yes, GitHub Actions: yes
npm run build
firebase hosting:channel:deploy pr-42 --expires 7d   # preview URL (ask first)
firebase deploy --only hosting              # (ask first)
```
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "cleanUrls": true,
    "rewrites": [{ "source": "**", "destination": "/index.html" }],
    "headers": [
      { "source": "**/*.@(js|css|woff2)", "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" } ] },
      { "source": "/index.html", "headers": [
        { "key": "Cache-Control", "value": "no-cache" } ] }
    ]
  }
}
```

## Core moves
- `firebase init hosting:github` writes workflows that post preview URLs on PRs and deploy main.
- Preview channels expire automatically; default 7 days, max 30.
- Rewrites can point to Cloud Run (`"run": {"serviceId": "api"}`) for an API under the same domain.
- Multiple sites in one project: `firebase target:apply hosting blog my-blog-site`.
- Custom domain: Hosting, Add custom domain, then add the TXT and A records it shows.
- Rollback from the console: Hosting, Release history, pick a version, Rollback.

## Pitfalls
- Firebase web config (apiKey) is public by design; protect data with Security Rules, not by hiding the key.
- Wrong `public` folder deploys an empty site; check that `dist/index.html` exists before deploy.
- Firestore rules left in test mode (`allow read, write: if true`) expose all data. Lock them before launch.

## Done when
- [ ] `firebase.json` has rewrites and cache headers.
- [ ] PRs get preview channel URLs.
- [ ] Custom domain is connected with HTTPS.
- [ ] Security Rules are not in test mode.
