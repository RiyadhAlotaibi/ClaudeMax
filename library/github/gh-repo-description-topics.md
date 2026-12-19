---
id: gh-repo-description-topics
title: Repo description, website and topics
category: github
tags: [description, topics, seo, discoverability, about, gh-cli]
summary: Fill the repo About box with a sharp description, website link and up to 20 topics so people find the project in search.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Repo description, website and topics

**Use when:** creating a public repo or when a repo is hard to find in GitHub search and Google.

## Quick start
```bash
gh repo edit OWNER/REPO \
  --description "Arabic-first invoice generator: CSV in, branded PDF out. CLI and web." \
  --homepage "https://OWNER.github.io/REPO/" \
  --add-topic invoice --add-topic pdf --add-topic arabic --add-topic rtl \
  --add-topic cli --add-topic nodejs --add-topic typescript        # (ask first)
gh repo view OWNER/REPO --json description,homepageUrl,repositoryTopics
```

## Core moves
- Description formula: what it is + for whom or what input + the result. Keep it under 120 characters.
- Lead with the keyword people search ("Invoice generator", "Discord bot", "Shopify theme").
- Topics: up to 20, lowercase, hyphenated. Mix category (`cli`), tech (`typescript`), domain (`ecommerce`) and audience (`arabic`).
- Use the popular spelling: check `github.com/topics/<name>` to see which topic has more repos.
- Set the website field to the live demo or docs; it shows next to the description.
- Tick "Releases" and "Packages" in About only if they have content.
- Repo name: short, lowercase, hyphenated, searchable (`arabic-invoice`, not `MyProject2`).

## Pitfalls
- Emoji or decorative symbols in the description clutter search results.
- Generic descriptions ("My cool project") rank for nothing.
- Topic spam (20 unrelated popular topics) looks like gaming search; keep topics honest.
- Changing the repo name breaks clone URLs for others (GitHub redirects, but forks and docs drift).

## Done when
- [ ] Description states what, for whom and the result in one line.
- [ ] Website link points to a working demo or docs.
- [ ] 6 to 15 accurate topics are set.
- [ ] Repo name is short and searchable.
