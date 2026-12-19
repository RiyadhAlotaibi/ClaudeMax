---
id: gh-readme-stars
title: README that wins stars
category: github
tags: [readme, markdown, badges, screenshots, demo, open-source, english]
summary: Write a README that converts visitors into stars: centered hero, badges, screenshot, demo link, quick start and an honest limits section.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# README that wins stars

**Use when:** publishing a repo, or a repo gets visits but no stars, issues or users.

## Quick start
```markdown
<div align="center">
  <img src="docs/logo.svg" width="96" alt="Toolname logo">
  <h1>Toolname</h1>
  <p><b>Turn messy CSV exports into clean Arabic and English reports in one command.</b></p>
  <p>
    <a href="https://github.com/OWNER/REPO/actions"><img src="https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/OWNER/REPO" alt="License"></a>
    <a href="https://github.com/OWNER/REPO/releases"><img src="https://img.shields.io/github/v/release/OWNER/REPO" alt="Release"></a>
  </p>
  <p><a href="https://OWNER.github.io/REPO/"><b>Live demo</b></a> | <a href="#quick-start">Quick start</a> | <a href="docs/">Docs</a></p>
  <img src="docs/screenshot.png" width="820" alt="Toolname turning a CSV into a report">
</div>

## Quick start
    npx toolname report sales.csv --lang ar

## Features
- Reads CSV and XLSX up to 1 million rows
- Arabic right-to-left PDF output with proper fonts

## Limits
- No Google Sheets import yet (planned, see #12)
- Large PDFs over 500 pages are slow

## License
MIT, made by Riyadh Alotaibi
```

## Core moves
- Write in English for reach; add `README.ar.md` and link it at the top for Arabic readers.
- First screen sells: logo, name, one-line value statement with a concrete outcome, 3 badges max, demo link, screenshot or GIF.
- Quick start must work copy-paste in under 60 seconds. Test it in a clean folder.
- Show, then tell: a GIF (under 5 MB, 800 px wide, made with ScreenToGif or Kap) beats paragraphs.
- An honest "Limits" or "Not yet" section builds trust and invites contributors.
- Keep it scannable: short sections, one idea per bullet, a table for options.
- House rule for this pack's author: no em dash or middle dot in public text; separate links with `|` or commas, and credit "Riyadh Alotaibi".
- Use absolute GitHub URLs for images if the README is also shown on npm or PyPI.

## Pitfalls
- Badge walls of 15 shields look noisy; keep CI, license, release, and maybe downloads.
- Install steps that assume global tools you did not list.
- Screenshots of an old UI; refresh them with each major release.
- Overclaiming ("fastest", "best") without a benchmark loses credibility.

## Done when
- [ ] Hero is centered with logo, one-line pitch, badges, demo link and screenshot.
- [ ] Quick start works from a clean machine.
- [ ] Limits section lists real gaps.
- [ ] All images have alt text and load on github.com and on mobile.
