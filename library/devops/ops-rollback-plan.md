---
id: ops-rollback-plan
title: Rollback plan
category: devops
tags: [rollback, incident, release, runbook, feature-flags, recovery]
summary: Prepare and practice a rollback for every release so a bad deploy is undone in under 5 minutes with a written runbook.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rollback plan

**Use when:** before any production release, and immediately when a release raises errors, breaks checkout or corrupts data.

## Quick start
Rollback commands by platform (all are (ask first)):
| Platform | Rollback |
| --- | --- |
| Kubernetes | `kubectl rollout undo deploy/web` |
| Helm | `helm rollback web <revision> -n prod` |
| Vercel | `vercel rollback` or promote previous deployment |
| Cloud Run | `gcloud run services update-traffic api --to-revisions <rev>=100` |
| VPS symlink | `ln -sfn /srv/app/releases/<prev> /srv/app/current && systemctl restart app` |
| PM2 + git | `git checkout <prev-tag> && npm ci && npm run build && pm2 reload api` |
| Azure | `az webapp deployment slot swap` back to the previous slot |

Runbook template:
```markdown
## Rollback: <service>
Trigger: error rate > 2% for 5 min, or checkout failing, or data issue
Owner: <name>, backup: <name>
1. Announce in #incidents: "Rolling back <service> to <version>"
2. Run: <exact command>
3. Verify: curl -fsS https://example.com/health and place a test order
4. Disable feature flag <flag> if the issue is in new code paths
5. Write a short incident note within 24 h
```

## Core moves
- Every release has an immutable artifact (image tag, release folder, git tag) so the previous one can be redeployed exactly.
- Roll back first, debug later. Target: decision in 5 minutes, rollback done in 5 more.
- Feature flags turn off risky code without a deploy; ship big features dark.
- Database migrations must be backward compatible with the previous app version, or the rollback breaks.
- Keep the last 5 releases or images; delete older ones automatically.
- Practice a rollback in staging every quarter and time it.

## Pitfalls
- Rolling back code but not config or env vars that changed with it.
- Destructive migrations (drop column) make rollback impossible; delay drops by one release.
- Caches and CDN still serve the bad version's assets; purge HTML after rollback.
- Nobody knows who can press the button at night; name an owner in the runbook.

## Done when
- [ ] Each service has a rollback command written in its runbook.
- [ ] Previous artifacts are retained and redeployable.
- [ ] A rollback was rehearsed and timed in staging.
- [ ] Migrations in the release are backward compatible.
