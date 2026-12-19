---
id: video-remotion-lambda
title: Remotion Lambda
category: video
tags: [remotion, lambda, aws, serverless, batch-render, scale]
summary: Render Remotion videos in parallel on AWS Lambda, deploy functions and sites, and trigger renders from Node or the CLI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Remotion Lambda

**Use when:** rendering many videos (one per product or customer) or long videos fast, without
tying up a local machine. Costs money on AWS, so confirm budget first.

## Quick start: Setup (all steps create cloud resources, ask first)
```bash
npx remotion add @remotion/lambda                 # (ask first)
# 1. Create an IAM user and role with the policies Remotion prints:
npx remotion lambda policies user                  # policy JSON for the user
npx remotion lambda policies role                  # policy JSON for the role "remotion-lambda-role"
# 2. Put credentials in .env (never commit it)
#    REMOTION_AWS_ACCESS_KEY_ID=...  REMOTION_AWS_SECRET_ACCESS_KEY=...
npx remotion lambda policies validate
# 3. Deploy function and site (ask first)
npx remotion lambda functions deploy --memory=3009 --timeout=240 --region=eu-central-1
npx remotion lambda sites create src/index.ts --site-name=claudemax-promos --region=eu-central-1
```

## Render
```bash
npx remotion lambda render claudemax-promos Promo --props=./props/oud.json --region=eu-central-1
```
```ts
import { renderMediaOnLambda, getRenderProgress } from "@remotion/lambda/client";

const { renderId, bucketName } = await renderMediaOnLambda({
  region: "eu-central-1", functionName: "remotion-render-4-0-xxx-mem3009mb-disk2048mb-240sec",
  serveUrl: "https://remotionlambda-xxxx.s3.eu-central-1.amazonaws.com/sites/claudemax-promos/index.html",
  composition: "Promo", inputProps: { title: "Royal Oud", price: 199 },
  codec: "h264", framesPerLambda: 40, privacy: "private",
});
let p;
do { await new Promise(r => setTimeout(r, 3000));
  p = await getRenderProgress({ renderId, bucketName, functionName: "remotion-render-...", region: "eu-central-1" });
} while (!p.done && !p.fatalErrorEncountered);
console.log(p.outputFile);
```

## Core moves
- Pick the AWS region closest to your users or assets. `me-central-1` (UAE) may be available for Gulf data residency, verify Remotion support first.
- `framesPerLambda` controls parallelism. Lower means more Lambdas and faster renders but more overhead. 20 to 80 is typical.
- Redeploy the site (`sites create` with the same name) after code changes. The function only needs redeploying on Remotion upgrades.
- Use `privacy: "private"` and presigned URLs for customer videos.
- Set AWS budget alerts and Lambda concurrency limits before batch jobs.
- Cost estimate is returned in `getRenderProgress` (`costs.accruedSoFar`). Log it per render.
- Webhooks: pass `webhook: { url, secret }` to get notified instead of polling.

## Pitfalls
- Version mismatch between local `@remotion/lambda` and the deployed function fails renders. Deploy a function per version.
- Lambda concurrency default limits (often 1000, sometimes lower on new accounts) throttle big batches. Request an increase.
- Large assets fetched from slow servers time out. Put assets in S3 in the same region.
- Committing AWS keys. Keep them in `.env`, add it to `.gitignore`, and use least-privilege policies.

## Done when
- [ ] `policies validate` passes.
- [ ] A test render completes and the output URL plays.
- [ ] Budget alert and concurrency limit configured.
- [ ] Credentials stored outside the repo.
