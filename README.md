<div align="center">

<img src=".claude-plugin/icon.png" width="96" alt="ClaudeMax icon">

# ClaudeMax

**The all-in-one skill pack for Claude, by Riyadh AI**

ياهلا والله، معاك رياض الذكي

[![CI](https://github.com/RiyadhAlotaibi/ClaudeMax/actions/workflows/ci.yml/badge.svg)](https://github.com/RiyadhAlotaibi/ClaudeMax/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-c8f58a.svg)](LICENSE)
[![Playbooks](https://img.shields.io/badge/playbooks-841-22c9a0.svg)](library)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-0f1311.svg)](#install)

[Website](https://riyadhalotaibi.github.io/ClaudeMax/) - [Install](#install) - [Skills](#core-skills) - [Library](#the-library) - [Contributing](CONTRIBUTING.md)

<img src="assets/site.jpg" width="900" alt="The ClaudeMax website">

</div>

---

## What it is

ClaudeMax turns Claude Code into a full team: a senior programmer for 116 languages, a luxury web and brand designer, a motion and video maker, a PC care technician, a browser and device operator, a report writer and a GitHub publisher. You install it once and simply say what you want; the `max` router works out the rest, picks the right expert skills and pulls a step-by-step playbook from a library of 841.

- **20 core skills** that load only when needed, so Claude stays fast.
- **841 playbooks** in 20 categories, searchable in English and Arabic.
- **A complete design system** born from [RiyadhShop](https://github.com/RiyadhAlotaibi/RiyadhShop): 10 themes, gradients, waves and luxury motion.
- **49 free fonts**, 34 of them Arabic (Ruqaa, Maghribi style, Naskh, Kufi, Nastaliq and more), installable with one command.
- **Real tools, not just advice**: PowerShell scripts for antivirus, updates and cleanup, a device control script, a report generator, a font installer, a Remotion video starter and a landing page template.
- **Shared computer support**: one Claude account, a separate folder and rules for each person.

## Install

In Claude Code:

```
/plugin marketplace add RiyadhAlotaibi/ClaudeMax
/plugin install claudemax@riyadh-ai
```

Start a new session. ClaudeMax greets you with "ياهلا والله، معاك رياض الذكي", looks at your setup without asking, and asks one question: what should it take care of first. That is the whole setup.

**Requirements:** Claude Code, Node.js 18 or newer for the scripts. Windows 10 or 11 for the PC care scripts. Optional: FFmpeg and npm for video, the GitHub CLI for publishing.

## Just ask

```text
سو لي متجر عطور بتصميم ذهبي فاخر وارفعه على GitHub
افحص جهازي ونظفه، وطلع لي تقرير
Build a CLI in Rust that renames photos by date, with tests
Make a 15 second promo video for my brand in story format
Give me 30 name ideas for a coffee brand in Riyadh
```

ClaudeMax decides which skills to use. For "upload it to GitHub" it checks that you are signed in first; if you are not, it asks you to sign in in your browser and waits. It never types a password.

## Core skills

| Skill | What it does |
| --- | --- |
| `max` | The router: reads intent, picks skills and playbooks, ten thinking methods, squad mode, quality bar |
| `setup` | First run greeting, silent environment check, one question, saves your choices |
| `profiles` | One computer, several people: a folder, rules and sessions per person |
| `code` | Understand any codebase fast, build in tight loops, debug, run parallel subagents for big jobs |
| `languages` | 116 programming languages and 8 spoken languages (Arabic, English, Turkish, Persian, Urdu, French, Spanish, Indonesian) |
| `ideas` | Twenty or more distinct ideas from structured creative methods, scored, best one developed |
| `web` | Websites, stores and dashboards in the RiyadhShop style, tested and published |
| `design-system` | Tokens, 10 themes, gradients, waves, glass, motion helpers, theme switcher |
| `animation` | Luxury motion: reveals, gold shimmer, scroll scenes, view transitions, 60 fps rules |
| `video` | Remotion promos in 16:9, 1:1 and 9:16, FFmpeg recipes, captions |
| `brand` | Identities, SVG logos, palettes, social kits, ads, brand guides |
| `fonts` | 49 free fonts with CSS output and one-command install on Windows, macOS and Linux |
| `reports` | Markdown or JSON to a self-contained HTML report and PDF, with Arabic RTL |
| `pc-care` | Antivirus scan, Windows Update, app updates, storage cleanup, file scanning, health score |
| `device` | Open apps and URLs, windows, screenshots, clipboard, notifications from one script |
| `browser` | Drive the browser, test pages, check sign-ins before online work |
| `github` | Repository, README, license, CI, Pages and topics, verified green |
| `security` | Defensive hardening: headers, CSP, rate limits, injection and XSS defense, uploads |
| `edit` | Precise changes to exactly the requested parts of any file type |
| `library` | Search and open the 841 playbooks |

## The library

| Category | Playbooks | Category | Playbooks |
| --- | ---: | --- | ---: |
| Languages | 116 | DevOps | 40 |
| Security | 60 | Ideas | 40 |
| Web design | 60 | Video | 40 |
| AI agents | 50 | Reports | 35 |
| Backend | 50 | Automation | 30 |
| Databases | 50 | GitHub | 30 |
| Animation | 40 | PC care | 30 |
| Brand design | 40 | Quality | 30 |
| Typography | 30 | Apps | 25 |
| Productivity | 20 | E-commerce | 25 |

Every playbook has the same shape: when to use it, a quick start, the core moves, the pitfalls and a "done when" checklist. Commands that change your system are marked "(ask first)".

```bash
node scripts/library.mjs search "stripe checkout"
node scripts/library.mjs search "متجر ذهبي"
node scripts/library.mjs show web-hero
```

Browse them all on the [website](https://riyadhalotaibi.github.io/ClaudeMax/#library).

## Made with ClaudeMax

<div align="center">

<img src="assets/store-template.jpg" width="880" alt="Luxury store landing template in the royal gold theme">

*The landing page template in the royal gold theme, Arabic right to left*

<img src="assets/video.jpg" width="880" alt="Stills from the Remotion promo template">

*The Remotion promo template: wide, feature cards and story format*

<img src="assets/report.jpg" width="560" alt="An Arabic report generated by report.mjs">

*A report from Markdown, gold theme*

</div>

## Themes and fonts

Ten themes, each with its own gradients and waves: `shop` (RiyadhShop ivory and bronze), `night` (Riyadh green on near black), `gold`, `royal-gold`, `rose`, `emerald`, `mint`, `grape`, `soft-dark` and `noir`.

```bash
node skills/fonts/scripts/fonts.mjs css riyadhshop     # web CSS for a preset
node skills/fonts/scripts/fonts.mjs install luxury-ar  # install for your user
```

## PC care, safely

| Script | Reads | Changes only with |
| --- | --- | --- |
| `pc-health.ps1` | Disks, memory, antivirus, firewall, updates, startup, score | nothing |
| `av-scan.ps1` | Defender status and history | `-Scan Quick, Full or Custom` |
| `win-update.ps1` | Pending Windows updates | `-Install` |
| `app-update.ps1` | Apps with updates (winget) | `-Id` or `-All` |
| `storage-clean.ps1` | Reclaimable space by category | `-Apply -Targets ...` |
| `scan-files.ps1` | Hash, signature, Defender, VirusTotal lookup | `-Upload` |

Claude shows you the findings first and asks before it applies anything.

## Shared computer

```bash
node skills/profiles/scripts/profiles.mjs add "Riyadh"
node skills/profiles/scripts/profiles.mjs add "Tamim"
node skills/profiles/scripts/profiles.mjs apply
```

Each person gets a folder and Claude gets rules in a marked block of `~/.claude/CLAUDE.md`: ask who is speaking when it matters, work only in that person's folder, name sessions after their owner.

## Project structure

```text
.claude-plugin/   plugin.json, marketplace.json, icon
hooks/            the SessionStart greeting
skills/           the 20 core skills with their scripts, assets and templates
library/          841 playbooks in 20 folders, plus index.json
scripts/          library search, validator, site builder
site/             the GitHub Pages website
```

## Honest limits

- ClaudeMax is a set of skills, scripts and playbooks for Claude. It makes Claude faster and more consistent; it is still Claude.
- Squad mode plans for many parallel workers, but your Claude host decides how many run at the same time.
- Claude's own font and Arial are commercial and are not included. Free look-alikes are, and they are labeled as such. Alkalami is Maghribi in spirit, not a strict Maghribi script.
- The PC care scripts target Windows. On macOS and Linux the skills use native commands with the same safety rules.
- Tools change quickly. Playbooks name the versions they target; contributions keep them fresh.

## Contributing

New playbooks are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), add your file, run `node scripts/library.mjs build` and `node scripts/validate.mjs`, and open a pull request.

## Security

See [SECURITY.md](SECURITY.md) for the safety rules and how to report a vulnerability.

## License and credits

[MIT](LICENSE). Copyright (c) 2026 [Riyadh Alotaibi](https://github.com/RiyadhAlotaibi), IT Expert, Brand and Ad Designer, Web and Software Developer.

Fonts are from Google Fonts under the SIL Open Font License or Apache 2.0. Video rendering uses [Remotion](https://www.remotion.dev), which has its own license terms for companies.
