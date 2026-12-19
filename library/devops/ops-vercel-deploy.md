---
id: ops-vercel-deploy
title: Deploy to Vercel
category: devops
tags: [vercel, nextjs, preview-deployments, serverless, edge, hosting]
summary: Ship Next.js or static frontends to Vercel with preview URLs per PR, env vars per environment and custom domains.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Deploy to Vercel

**Use when:** a Next.js, Vite, Astro or SvelteKit app needs zero-config hosting with a preview link for every pull request.

## Quick start
```bash
npm i -g vercel                 # (ask first)
vercel login                    # user signs in in the browser
vercel link                     # connect folder to a project
vercel env pull .env.local      # download development env vars
vercel                          # preview deploy (ask first)
vercel --prod                   # production deploy (ask first)
```
```json
// vercel.json (optional)
{
  "headers": [
    { "source": "/(.*)", "headers": [
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
    ]},
    { "source": "/assets/(.*)", "headers": [
      { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
    ]}
  ],
  "redirects": [{ "source": "/old", "destination": "/new", "permanent": true }]
}
```

## Core moves
- Best flow: connect the GitHub repo in the dashboard. Every PR gets a preview URL, main goes to production.
- Env vars per scope: `vercel env add STRIPE_KEY production` (ask first). Preview and Production should use different keys.
- Only `NEXT_PUBLIC_` vars reach the browser; everything else stays server side.
- Custom domain: add it in Project, Domains, then set `A 76.76.21.21` for apex or `CNAME cname.vercel-dns.com` for `www`.
- Serverless function limits matter: default 10 s on Hobby, set `maxDuration` in route config on Pro.
- Use `vercel logs <deployment-url>` to debug runtime errors.
- Instant rollback: Deployments, pick the previous one, Promote to Production.

## Pitfalls
- Build passes locally, fails on Vercel: Node version mismatch. Set `"engines": {"node": "22.x"}`.
- Case-sensitive imports: `./Button` vs `./button` works on Windows, fails on Linux builds.
- Long-running jobs or websockets do not fit serverless; use a VPS or Cloud Run for those.
- Hobby plan is for non-commercial use; check the plan before launching a store.

## Done when
- [ ] Repo is linked and PRs get preview URLs.
- [ ] Production env vars are set and differ from preview.
- [ ] Custom domain resolves with HTTPS.
- [ ] Rollback path (promote previous deployment) is known.
