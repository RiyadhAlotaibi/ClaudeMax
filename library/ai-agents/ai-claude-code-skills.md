---
id: ai-claude-code-skills
title: Authoring Claude Code skills
category: ai-agents
tags: [claude-code, skills, skill-md, progressive-disclosure, automation]
summary: Write SKILL.md files that trigger at the right time, load little context, and bundle scripts Claude can run fast.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Authoring Claude Code skills

**Use when:** you keep pasting the same instructions (house design style, release steps, Arabic report format) and want Claude to load them only when relevant.

## Quick start
```
.claude/skills/arabic-report/
  SKILL.md
  scripts/build_report.py
  assets/report.css
```
```markdown
---
name: arabic-report
description: Build a clean RTL Arabic PDF or HTML report from CSV or JSON data. Use when the user asks for a report, تقرير, summary of sales, or exported figures.
---
# Arabic report
1. Run `python scripts/build_report.py <input> --out report.html`.
2. Fonts: IBM Plex Sans Arabic for body, Instrument Serif for Latin headings.
3. Numbers: Western digits, SAR after the amount (1,250 SAR).
4. Check the HTML renders RTL before converting to PDF.
```

## Core moves
- The `description` decides triggering. Say what it does AND when to use it, with the user's real words (Arabic too).
- Keep SKILL.md under about 300 lines; move detail into `references/*.md` and tell Claude when to read each.
- Put deterministic work in scripts. A 40-line Python script beats 400 lines of prose instructions.
- Use relative paths from the skill folder; Claude runs scripts from there.
- Project skills live in `.claude/skills/`, personal ones in `~/.claude/skills/`, shareable ones in a plugin.
- Test triggering: ask five natural prompts that should trigger and three that should not.
- Version and changelog skills like code.

## Pitfalls
- Vague descriptions like "helps with reports". It will not trigger or will trigger everywhere.
- Duplicating CLAUDE.md content in every skill. Link instead.
- Scripts that install packages silently. Mark installs "(ask first)".
- One giant skill for everything. Split by task.

## Done when
- [ ] Skill triggers on 5 of 5 positive prompts and 0 of 3 negatives.
- [ ] Scripts run on Windows and macOS paths.
- [ ] SKILL.md is short; references load on demand.
- [ ] Example output is checked into `assets/` or the README.
