---
id: gh-sponsors-funding
title: GitHub Sponsors and FUNDING.yml
category: github
tags: [sponsors, funding, donations, open-source-sustainability, funding-yml]
summary: Add a Sponsor button with FUNDING.yml, set up GitHub Sponsors tiers and thank supporters without paywalling the core.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Sponsors and FUNDING.yml

**Use when:** a project has users and you want to accept support to keep maintaining it.

## Quick start
```yaml
# .github/FUNDING.yml
github: [USERNAME]
ko_fi: USERNAME
buy_me_a_coffee: USERNAME
custom: ["https://example.com/support"]
```
Commit it to the default branch; a Sponsor button appears on the repo. Put it in a `.github` repo of your account to show it on all your repos.

Sponsors profile tiers example:
| Monthly | Tier | Thank you |
| --- | --- | --- |
| 3 USD | Supporter | name in SUPPORTERS.md |
| 10 USD | Backer | name and link in the README sponsors section |
| 50 USD | Company | logo in README and release notes |

## Core moves
- Apply at github.com/sponsors; you need a supported payout country and bank or Stripe Connect details, which the account owner enters personally.
- The profile should say what money funds: hours of maintenance, hosting, a roadmap item.
- Offer recognition, not core features, as rewards; keep the project fully open.
- Add a short "Support" section to the README with the Sponsor link, not a popup on every page.
- Thank new sponsors publicly (if they allow it) and post a monthly update.
- Other channels: Open Collective for transparent team budgets, Ko-fi or Buy Me a Coffee for one-time tips.
- Check local tax rules for donation income in your country.

## Pitfalls
- Asking for money before the project is useful; get users first.
- Promising support SLAs to 3 USD sponsors creates obligations you cannot meet.
- Invalid usernames in FUNDING.yml make the button fail silently; open the repo and click it.

## Done when
- [ ] FUNDING.yml is on the default branch and the Sponsor button works.
- [ ] The Sponsors profile explains what support funds.
- [ ] Tiers offer recognition, not paywalled features.
- [ ] README has a short Support section.
