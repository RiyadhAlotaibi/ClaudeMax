---
id: sec-cloud-aws-iam-s3
title: Cloud Security: AWS IAM Least Privilege and S3
category: security
tags: [aws, iam, s3, cloud-security]
summary: Lock down an AWS account with least-privilege IAM, no root use, MFA, S3 Block Public Access, CloudTrail and GuardDuty.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cloud Security: AWS IAM Least Privilege and S3

**Use when:** Setting up or auditing an AWS account, writing IAM policies, or storing files in S3.

## Quick start
```bash
# Read-only checks
aws iam get-account-summary --query 'SummaryMap.AccountMFAEnabled'
aws s3control get-public-access-block --account-id 123456789012
aws iam generate-credential-report && aws iam get-credential-report --query Content --output text | base64 -d
# Account-wide S3 Block Public Access (ask first)
aws s3control put-public-access-block --account-id 123456789012 \
  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
```

## Core moves
- Root account: hardware MFA, no access keys, used only for break-glass tasks.
- People sign in through IAM Identity Center (SSO) with MFA; no long-lived IAM user keys for humans.
- Workloads use roles (EC2 instance profiles, ECS task roles, Lambda roles, GitHub OIDC), never stored keys.
- Write policies for exact actions and resources, e.g. `s3:GetObject` on `arn:aws:s3:::invoices-prod/*`; avoid `*:*`.
- Use IAM Access Analyzer to generate least-privilege policies from CloudTrail activity and to flag external access.
- Turn on CloudTrail (all regions, log file validation), GuardDuty, Security Hub with the AWS Foundational Security Best Practices standard.
- S3: Block Public Access on, default encryption (SSE-S3 or SSE-KMS), versioning plus Object Lock for backups, serve public assets via CloudFront with Origin Access Control.
- Enforce IMDSv2 on EC2 and set budget alerts to catch crypto-mining abuse early.

## Pitfalls
- `"Principal": "*"` in a bucket policy without conditions makes it public.
- Access keys committed to git; scan with gitleaks and rotate immediately.
- Using one admin role for every developer and CI job.
- Logging buckets in the same account with delete rights for everyone; centralize in a separate log account.

## Done when
- [ ] Root has MFA and no keys; humans use SSO.
- [ ] Account-level S3 Block Public Access is enabled.
- [ ] CloudTrail, GuardDuty and Security Hub are on in all used regions.
- [ ] Access Analyzer shows no unintended external access.
