---
id: lang-markdown
title: Markdown
category: languages
tags: [markdown, commonmark, gfm, docs, readme, markdownlint]
summary: Write clean CommonMark and GitHub Flavored Markdown for READMEs, docs and reports, with tables, Mermaid, lint and RTL tips.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Markdown

**Use when:** writing READMEs, docs, changelogs, issue templates, ClaudeMax playbooks or reports that render on GitHub, docs sites or chat.

## Quick start
```bash
npm i -D markdownlint-cli2 prettier          # (ask first)
npx markdownlint-cli2 "**/*.md" "#node_modules"
npx prettier --write "**/*.md"
npx lychee README.md                         # link checker (or: cargo install lychee)
```

## Snippet
````markdown
---
title: ClaudeMax
description: All-in-one skill pack for Claude
---

# ClaudeMax

> [!NOTE]
> Requires Node 22 or newer.

## Install

```bash
git clone https://github.com/example/claudemax
```

| Command | What it does |
| --- | :---: |
| `setup` | First-run wizard |
| `search` | Find a playbook |

- [x] Fonts pack
- [ ] Video templates

```mermaid
flowchart LR
  A[Request] --> B{Router} --> C[Playbook]
```

<details>
<summary>Arabic section</summary>

<div dir="rtl">

## التثبيت
شغّل أمر الإعداد ثم اختر المهارة.

</div>
</details>

See the [contributing guide][contrib] and footnote[^1].

[contrib]: ./CONTRIBUTING.md
[^1]: Footnotes work on GitHub.
````

## Core moves
- One `#` H1 per file, then `##` and `###` in order; leave a blank line around headings, lists and code blocks.
- Fenced code blocks always get a language (`bash`, `json`, `ts`) for highlighting.
- GFM adds tables, task lists, strikethrough `~~x~~`, autolinks, footnotes and alerts (`> [!NOTE]`).
- Relative links (`./docs/setup.md`) work on GitHub and in most site generators.
- Mermaid code blocks render diagrams on GitHub, GitLab and many docs tools.
- For Arabic sections wrap content in `<div dir="rtl">` with blank lines inside so Markdown still parses.
- Use four backticks to show a block that contains triple-backtick fences, as above.

## Pitfalls
- Two trailing spaces for a line break are invisible and get stripped by editors; use a blank line or `<br>`.
- Mixed list markers or wrong indentation (less than 2 to 4 spaces) break nested lists.
- Rendering user-supplied Markdown to HTML without sanitizing allows XSS; use a sanitizer like DOMPurify or rehype-sanitize.
- Raw HTML is stripped or restricted by some renderers (GitHub drops `style` and scripts).
- Tables cannot hold multi-line block content; switch to lists or HTML.

## Done when
- [ ] `markdownlint-cli2` passes.
- [ ] All links resolve (link checker run).
- [ ] Code blocks have languages and examples are runnable.
- [ ] Preview checked on the target renderer (GitHub, docs site).
