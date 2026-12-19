---
id: ops-pulumi-iac
title: Infrastructure as code with Pulumi
category: devops
tags: [pulumi, iac, typescript, python, stacks, secrets, policy-as-code]
summary: Define cloud infrastructure in TypeScript or Python with Pulumi stacks, encrypted config, remote state, PR previews, policies and imports.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Infrastructure as code with Pulumi

**Use when:** infrastructure should be written in a real language (loops, functions, tests, npm or pip packages) rather than HCL, with separate dev and prod stacks.

## Quick start
```bash
pulumi login s3://acme-pulumi-state       # or: pulumi login (Pulumi Cloud), pulumi login --local
pulumi new aws-typescript --dir infra      # (ask first) scaffolds and runs npm install
cd infra && pulumi stack init dev
pulumi config set aws:region me-central-1
pulumi config set --secret dbPassword      # prompts, stored encrypted in Pulumi.dev.yaml
pulumi preview --diff
pulumi up                                  # (ask first) creates cloud resources
```
```ts
// index.ts
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const cfg = new pulumi.Config();
const env = pulumi.getStack();
const bucket = new aws.s3.Bucket("assets", {
  tags: { env, owner: cfg.require("owner") },
}, { protect: env === "prod" });

export const bucketName = bucket.id;
```
Python is the same model: `pulumi new aws-python`, `pulumi.Config().require_secret("dbPassword")`.

## Core moves
- One project, one stack per environment (`dev`, `staging`, `prod`); per-stack values live in `Pulumi.<stack>.yaml`, which is safe to commit.
- Secrets: `config set --secret` and read with `cfg.requireSecret()`; outputs stay marked secret. For self-managed state pick a KMS key: `pulumi stack init prod --secrets-provider="awskms://alias/pulumi"`.
- State backends: Pulumi Cloud (locking, history, free tier), or S3, Azure Blob, GCS. Self-managed backends need `PULUMI_CONFIG_PASSPHRASE` or a KMS secrets provider in CI.
- Share outputs across projects with `new pulumi.StackReference("acme/network/prod").getOutput("vpcId")`.
- PR previews: GitHub Action `pulumi/actions@v6` with `command: preview`, `stack-name: acme/app/dev`, `comment-on-pr: true`; run `command: up` only on merge to main.
- Policy as code: `pulumi policy new aws-typescript`, then `pulumi preview --policy-pack ./policy` to block public buckets or untagged resources before they exist.
- Import existing resources: `pulumi import aws:s3/bucket:Bucket assets my-existing-bucket` (ask first) writes them into state and prints the code to paste in.
- `pulumi refresh` reconciles state with real drift; `pulumi stack export > state-backup.json` before risky changes.

## Pitfalls
- Using `.apply()` results as plain strings; outputs are async, build strings with `pulumi.interpolate` or `pulumi.concat`.
- Renaming a resource's logical name replaces it; add `aliases: [{ name: "oldName" }]` to keep it.
- `pulumi destroy` (ask first) on the wrong stack; check `pulumi stack ls` and protect prod resources.
- Committing the passphrase or using an empty one; the config secrets are then readable by anyone.
- Creating resources inside `apply()` callbacks hides them from preview; create them at top level.

## Done when
- [ ] `pulumi preview` on a clean checkout shows no changes for every stack.
- [ ] Secrets appear only as `secure:` values in `Pulumi.<stack>.yaml`.
- [ ] Pull requests get a preview comment and only main runs `pulumi up`.
- [ ] Prod resources are protected and a policy pack runs in CI.
