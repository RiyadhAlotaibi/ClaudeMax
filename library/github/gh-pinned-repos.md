---
id: gh-pinned-repos
title: Pinned repositories strategy
category: github
tags: [pinned-repos, profile, portfolio, personal-brand, showcase]
summary: Choose and polish the six pinned repos on your profile so visitors see your best, most current work first.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pinned repositories strategy

**Use when:** setting up a GitHub profile for jobs, clients or an open-source audience, or when pins show old practice projects.

## Quick start
Profile, Customize your pins, choose up to 6. A balanced set:
| Slot | What to pin | Why |
| --- | --- | --- |
| 1 | Flagship project with most stars or users | social proof |
| 2 | A live product or store you built | real-world results |
| 3 | A tool or library others can install | shows API design |
| 4 | Something in your main stack (Next.js, .NET) | matches what you want to be hired for |
| 5 | Design-heavy project with a great screenshot | shows taste |
| 6 | Recent experiment or a contribution fork with merged PRs | shows you are active |

Audit each candidate quickly:
```bash
for r in claudemax riyadhshop tool3; do
  gh repo view USERNAME/$r --json description,homepageUrl,stargazerCount,pushedAt,licenseInfo \
    --jq '"\(.description) | stars \(.stargazerCount) | updated \(.pushedAt) | \(.licenseInfo.name // "no license")"'
done
```

## Core moves
- Every pinned repo needs: description, topics, a README with screenshot, a license and a website link if it has a demo.
- Pin outcomes over tutorials; course projects and forks without changes dilute the set.
- Order matters: the first two pins get most clicks.
- Pin repos from organizations you contribute to; pins can include org repos.
- Refresh pins each quarter or after each big launch.
- Archive (do not delete) old practice repos so they stay but do not distract.
- The pinned cards show the primary language color; make sure linguist detects it correctly (add `.gitattributes` `linguist-vendored` for vendored code).

## Pitfalls
- Pinning repos with empty READMEs; visitors leave in seconds.
- Six repos all in the same small style; show range.
- Pinning a repo whose demo is down; check links before pinning.

## Done when
- [ ] Six repos are pinned in a deliberate order.
- [ ] Each has description, README with image, license and working demo link if applicable.
- [ ] No unchanged forks or tutorial clones are pinned.
- [ ] A quarterly reminder to refresh pins exists.
