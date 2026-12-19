---
name: library
description: Search and open the ClaudeMax library of 840+ playbooks (programming languages, databases, web design, motion, video, brand, typography, backend, apps, security, quality, AI agents, ideas, DevOps, GitHub, PC care, automation, productivity, reports, e-commerce). Use whenever a task is niche or you want a proven step-by-step recipe.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ClaudeMax library

The library is plain Markdown in `<plugin-root>/library/<category>/<id>.md` with an index at `library/index.json`. The plugin root is two folders above this skill's base directory.

```bash
node <plugin-root>/scripts/library.mjs search "stripe checkout webhooks"   # best matches with summaries
node <plugin-root>/scripts/library.mjs search "تصميم شعار فاخر"              # Arabic works
node <plugin-root>/scripts/library.mjs show <id>                           # print one playbook
node <plugin-root>/scripts/library.mjs list [category]                     # browse
node <plugin-root>/scripts/library.mjs stats                               # counts per category
```

`CLAUDEMAX_LIMIT=20` changes how many search results you get (default 8).

## How to use a playbook

Each playbook has: Use when, Quick start, Core moves, Pitfalls, Done when. Follow the core moves, avoid the pitfalls, and do not stop until every "done when" item is true. Commands marked "(ask first)" change the system: ask the user before running them.

Combine playbooks freely, for example `web-hero` with `motion-scroll-driven-css` and `sec-security-headers`.

## Adding your own

Drop a new `.md` file with the same frontmatter into a category folder and run `node scripts/library.mjs build`. See CONTRIBUTING.md in the plugin root.
