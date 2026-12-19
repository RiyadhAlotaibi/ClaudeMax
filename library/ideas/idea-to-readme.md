---
id: idea-to-readme
title: Turning an idea into a README
category: ideas
tags: [readme, documentation, github, spec, open-source]
summary: Write the README before the code so the idea becomes a clear spec: problem, usage examples, scope and non-goals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Turning an idea into a README

**Use when:** an idea is ready to build and you want to see if it is clear, useful and small enough before writing code.

## Quick start
```markdown
# project-name
One sentence: what it does for whom.

## Why
The problem in 3 lines, with a real example.

## Quick start
    npx project-name input.csv --out report.pdf

## Examples
3 realistic examples with input and output.

## What it does not do (non-goals)
- ...

## Roadmap
- v0.1 ... (smallest useful version)

## License
MIT
```

## Example run
Idea: "store-guard", a passive security header checker for small store owners.
README draft:
- One sentence: "Checks your own store's security headers and SSL in 10 seconds and tells you how to fix them, in Arabic and English."
- Why: "Most small Salla and WordPress stores in our test of 20 (our own and friends' with permission) had no CSP header."
- Quick start: `npx store-guard https://my-store.example`
- Examples: output for a missing HSTS header with the exact Nginx and Cloudflare fix.
- Non-goals: no port scanning, no vulnerability exploitation, no scanning sites you do not own.
Result: writing non-goals cut the scope in half; v0.1 built in 2 days.

## Core moves
- If you cannot write the Quick start command, the idea is still fuzzy.
- Examples should be realistic data from your audience (Arabic store names, SAR prices).
- Non-goals protect scope and set expectations.
- Show the README to 3 potential users before coding; ask what they would type first.
- Keep it updated: the README is the contract.

## Pitfalls
- Marketing fluff instead of usage.
- Huge roadmaps that make v0.1 feel small and unfinished.
- Missing install requirements (Node version, OS).

## Done when
- [ ] README has one-sentence purpose, quick start, examples and non-goals.
- [ ] 3 target users read it and understood it without help.
- [ ] v0.1 scope fits in under 2 weeks.
