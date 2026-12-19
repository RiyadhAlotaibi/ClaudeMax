---
id: ops-cloud-cost-control
title: Cloud cost control
category: devops
tags: [cost, finops, budgets, billing, aws, gcp, azure, rightsizing]
summary: Keep cloud bills predictable with budget alerts, tagging, rightsizing, auto shutdown of idle resources and egress awareness.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cloud cost control

**Use when:** setting up a new cloud account, or a bill came in higher than expected.

## Quick start
```bash
# AWS budget with email alert at 80 percent of 50 USD (ask first)
aws budgets create-budget --account-id 123456789012 \
  --budget '{"BudgetName":"monthly","BudgetLimit":{"Amount":"50","Unit":"USD"},"TimeUnit":"MONTHLY","BudgetType":"COST"}' \
  --notifications-with-subscribers '[{"Notification":{"NotificationType":"ACTUAL","ComparisonOperator":"GREATER_THAN","Threshold":80},"Subscribers":[{"SubscriptionType":"EMAIL","Address":"owner@example.com"}]}]'
# GCP
gcloud billing budgets create --billing-account=XXXX --display-name=monthly --budget-amount=50USD --threshold-rule=percent=0.8   # (ask first)
# Azure
az consumption budget create --budget-name monthly --amount 50 --time-grain Monthly --category Cost --start-date 2027-01-01 --end-date 2028-01-01   # (ask first)
```

## Core moves
- Set a budget alert on day one at 50, 80 and 100 percent of the expected spend.
- Tag every resource with `project`, `env`, `owner`; group the bill by tag.
- Find the top 3 cost lines each month; they are usually compute, database and data egress.
- Rightsize: if CPU stays under 20 percent for two weeks, go one size down. ARM instances (Graviton, Ampere, Axion) are about 20 percent cheaper.
- Stop non-production at night: scheduled scale to zero or instance scheduler saves around 65 percent.
- Delete orphans: unattached disks, old snapshots, idle load balancers, unused static IPs, old container images.
- Egress is expensive (around 0.09 USD per GB on big clouds); put a CDN in front and keep traffic in one region.
- Commit (savings plans, reserved instances) only for steady baseline load after 2 to 3 months of data.

## Pitfalls
- NAT gateways, managed databases left at default sizes and log ingestion are the classic silent costs.
- Free tier ends after 12 months on AWS; budgets catch the surprise.
- Autoscaling with no max limit plus a traffic spike or a bug equals a huge bill. Always set a max.
- Leaked keys used for crypto mining; keep MFA and budget alerts on.

## Done when
- [ ] Budget alerts exist and were tested to reach the owner.
- [ ] All resources carry cost tags.
- [ ] Orphaned resources were reviewed and removed with approval.
- [ ] Autoscaling groups and serverless services have max limits.
