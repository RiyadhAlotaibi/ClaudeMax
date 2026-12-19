---
id: gh-grow-stars-ethically
title: Growing stars ethically
category: github
tags: [stars, growth, community, seo, awesome-lists, open-source]
summary: Grow GitHub stars through real usefulness: discoverability, awesome lists, content, integrations and fast maintainer response.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Growing stars ethically

**Use when:** a useful project is stuck at low star counts and you want steady growth without fake engagement.

## Quick start
Weekly growth loop (about 2 hours):
1. Answer every new issue and discussion within 48 hours.
2. Ship one visible improvement and mention it in the release notes.
3. Publish one piece of content: a short post, a tutorial, a GIF of a new feature.
4. Find one place where people already ask for this tool (Stack Overflow, Reddit, forums) and answer helpfully, disclosing you are the author.
5. Check Insights, Traffic: referrers and popular content tell you what works.

Measure stars over time:
```bash
gh api repos/OWNER/REPO --jq .stargazers_count
gh api "repos/OWNER/REPO/traffic/views" --jq '{views: .count, uniques: .uniques}'
gh api "repos/OWNER/REPO/traffic/popular/referrers" --jq '.[] | "\(.referrer) \(.count)"'
```

## Core moves
- Usefulness first: a clear problem, a 60-second quick start and a demo convert visitors to stars.
- Get into curated lists: open a PR to the relevant `awesome-*` list following its contribution rules.
- Write integrations (a VS Code extension, a GitHub Action, an npm wrapper) that link back to the repo.
- Write tutorials on dev.to, Medium or your blog with real code; Arabic tutorials reach an underserved audience.
- Ask satisfied users (in issues they opened and closed happily) for a star; a polite README line is fine too.
- Contributors bring their networks; label good first issues and credit contributors in releases.
- Consistency beats spikes: monthly releases keep the repo in "recently updated" searches.

## Pitfalls
- Buying stars or joining star-exchange groups violates GitHub's Acceptable Use Policies and can get the account flagged; fake stars are also visible to analysts.
- Spamming issues of other projects with links to yours.
- Chasing stars instead of users; downloads, active issues and dependents matter more.
- Ignoring early issues; an unanswered tracker kills momentum.

## Done when
- [ ] A weekly growth routine exists and is followed.
- [ ] The project is listed in at least one relevant curated list.
- [ ] Traffic referrers are reviewed monthly.
- [ ] No paid, exchanged or automated stars are used.
