---
id: ops-aws-essentials
title: AWS essentials, EC2, S3, CloudFront and Lambda
category: devops
tags: [aws, ec2, s3, cloudfront, lambda, iam, aws-cli]
summary: Use the core AWS services safely: IAM least privilege, S3 plus CloudFront for static sites, EC2 for servers, Lambda for functions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AWS essentials, EC2, S3, CloudFront and Lambda

**Use when:** a project must run on AWS and you need the smallest safe setup for hosting, files or serverless functions.

## Quick start
```bash
aws configure sso                    # prefer SSO over long-lived access keys
aws sts get-caller-identity          # confirm which account you are in
# static site: private bucket + CloudFront with Origin Access Control
aws s3 sync dist/ s3://my-site-bucket --delete                 # (ask first)
aws cloudfront create-invalidation --distribution-id E123 --paths "/index.html"   # (ask first)
# Lambda
zip -r fn.zip index.mjs
aws lambda update-function-code --function-name api --zip-file fileb://fn.zip     # (ask first)
aws logs tail /aws/lambda/api --follow
```

## Core moves
- Root account: enable MFA, then never use it. Work through IAM Identity Center users with roles.
- Least privilege: start from AWS managed read-only policies, add only the actions a job needs.
- S3: keep Block Public Access on; serve through CloudFront with Origin Access Control, not a public bucket.
- CloudFront: long cache for hashed assets, short for `index.html`, invalidate only changed paths.
- EC2: `t4g.small` (ARM) is cheap for small apps; open only 443 and 22 (from your IP) in the security group; use SSM Session Manager instead of SSH where possible.
- Lambda: keep packages small, set memory to 512 MB to 1024 MB (more memory means more CPU), and set a timeout under 30 s for APIs.
- CI deploys use GitHub OIDC with `aws-actions/configure-aws-credentials@v4` and `role-to-assume`, no stored keys.
- Tag every resource with `project` and `env` so cost reports group cleanly.

## Pitfalls
- Access keys committed to git get abused within minutes. Rotate immediately and check CloudTrail.
- Region mismatch: resources "disappear" because the CLI points to another region; set `AWS_REGION`.
- NAT Gateway costs about 32 USD per month plus data; avoid it for hobby projects.
- `aws s3 sync --delete` against the wrong bucket wipes files; enable versioning first.

## Done when
- [ ] Root has MFA and no access keys.
- [ ] CI uses OIDC roles, not stored keys.
- [ ] S3 buckets are private and served through CloudFront.
- [ ] A billing budget alert is set (see ops-cloud-cost-control).
