---
id: api-feature-flags
title: Feature flags
category: backend
tags: [feature-flags, openfeature, rollout, unleash, growthbook]
summary: Ship code dark and roll features out by percentage, tenant or country with OpenFeature, a kill switch and scheduled flag cleanup.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Feature flags

**Use when:** you want to merge unfinished work, roll out gradually (5, 25, 100 percent), beta test with chosen stores, or switch off a broken feature without a deploy.

## Quick start: OpenFeature with a provider
```bash
npm i @openfeature/server-sdk @openfeature/flagd-provider   # (ask first)
```
```ts
import { OpenFeature } from '@openfeature/server-sdk';
import { FlagdProvider } from '@openfeature/flagd-provider';
await OpenFeature.setProviderAndWait(new FlagdProvider({ host: 'flagd', port: 8013 }));
const flags = OpenFeature.getClient('shop-api');

app.get('/checkout', async (req, res) => {
  const ctx = { targetingKey: req.user.id, tenantId: req.tenant.id, country: req.geo.country, plan: req.tenant.plan };
  const newCheckout = await flags.getBooleanValue('new-checkout', false, ctx);
  res.json(newCheckout ? await checkoutV2(req) : await checkoutV1(req));
});
```
```json
{
  "flags": {
    "new-checkout": {
      "state": "ENABLED",
      "variants": { "on": true, "off": false },
      "defaultVariant": "off",
      "targeting": {
        "if": [
          { "in": [{ "var": "tenantId" }, ["t_beta1", "t_beta2"]] }, "on",
          { "fractional": [{ "cat": [{ "var": "$flagd.flagKey" }, { "var": "targetingKey" }] }, ["on", 10], ["off", 90]] }
        ]
      }
    }
  }
}
```

## Minimal home-grown version
```ts
import { createHash } from 'node:crypto';
const bucket = (flag: string, id: string) => parseInt(createHash('sha1').update(flag + id).digest('hex').slice(0, 8), 16) % 100;
const isOn = (flag: Flag, userId: string) => flag.enabled && (flag.allow.includes(userId) || bucket(flag.key, userId) < flag.percent);
```

## Core moves
- Flag types: release (temporary), ops kill switch (permanent), experiment (temporary), permission/plan (long-lived, better as entitlements).
- Hash the user or tenant id for sticky percentage rollouts; the same user always sees the same variant.
- Evaluate on the server and send resolved values to clients; do not ship targeting rules to the browser.
- Default value must be the safe, old behaviour when the flag service is down.
- Every release flag gets an owner and an expiry date; delete it within 2 sprints of 100 percent.
- Hosted options: Unleash, GrowthBook, LaunchDarkly, PostHog, ConfigCat; OpenFeature keeps you vendor neutral.

## Pitfalls
- Flags that never die create untested code paths. Track with a lint rule or a flag registry.
- Nesting flags inside flags makes behaviour impossible to reason about.
- Using flags to hide security fixes; ship those directly.

## Done when
- [ ] Turning the flag off reverts behaviour within a minute with no deploy.
- [ ] Rollout percentage changes are logged with who changed them.
- [ ] Both code paths have tests.
- [ ] A cleanup ticket exists for every release flag.
