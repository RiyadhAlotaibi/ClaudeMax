---
id: idea-novelty-check
title: Idea novelty check (search before building)
category: ideas
tags: [novelty, prior-art, research, search, validation]
summary: Search GitHub, app stores, patents and communities before building so you know what exists, what failed and what is still open.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Idea novelty check (search before building)

**Use when:** you are excited about an idea and about to spend more than a weekend on it.

## Quick start
```bash
gh search repos "arabic invoice pdf" --sort stars --limit 20
gh search repos "tafqeet OR arabic number to words" --limit 20
```
```text
Also search (30 minutes total):
  - Google with 3 phrasings in Arabic and English, plus "alternative to"
  - App Store and Google Play (Saudi region)
  - Product Hunt, Hacker News (hn.algolia.com), Reddit
  - Google Patents for hardware or novel methods
  - Salla and Zid app markets for store tools
Record: name, link, last update, users or stars, what they miss.
Verdict: NEW | EXISTS BUT WEAK | EXISTS AND STRONG | TRIED AND DIED (why?)
```

## Example run
Idea: an Arabic number-to-words (tafqeet) library for invoices.
Findings: 6 repos; 2 active (one JS, one Python), both lack feminine and masculine currency agreement for halala and riyal; one died in 2019 with an open issue asking for SAR support (48 thumbs up).
Verdict: EXISTS BUT WEAK. Angle: correct grammar for SAR, halalas and VAT invoice phrasing, plus tests from real ZATCA-style invoice examples.
Time spent: 25 minutes. Saved: building a duplicate and finding a real gap (the 48-thumbs-up issue).

## Core moves
- "Nobody has done this" is almost never true. Find who tried.
- Dead projects are gold: read why they died (no users, too hard, legal).
- Existing strong players do not kill an idea; they prove demand. Look for an underserved segment.
- Search in Arabic too; local players are often invisible in English search.
- Save the table; it becomes the competitor section of your README or pitch.

## Pitfalls
- Searching once with one phrase and concluding it is new.
- Ignoring non-software alternatives (a spreadsheet template might be the competitor).
- Copying code from found repos without checking licenses.

## Done when
- [ ] At least 5 sources searched in two languages.
- [ ] Table of existing solutions with gaps.
- [ ] Verdict written with your angle.
