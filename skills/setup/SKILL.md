---
name: setup
description: First-run setup of ClaudeMax (رياض الذكي). Use when ClaudeMax was just installed, when the session context says ClaudeMax setup is not done, or when the user says setup, اعداد, تهيئة, or wants to change their ClaudeMax choices, people or fonts.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ClaudeMax setup

Goal: a working, personal ClaudeMax in under two minutes, with at most two questions.

The plugin root is two folders above this skill's base directory. Scripts used here:
`skills/profiles/scripts/profiles.mjs`, `skills/fonts/scripts/fonts.mjs`, `skills/pc-care/scripts/pc-health.ps1`, `skills/device/scripts/device.ps1`.

## 1. Greet

Open with exactly this line, then one sentence on what ClaudeMax does:

> ياهلا والله، معاك رياض الذكي

If the user writes in another language, add the greeting in their language after it ("Welcome, Riyadh AI here.").

## 2. Look around without asking (one batch of parallel calls)

- Operating system and shell.
- `node --version`, `git --version`, `gh auth status`, `ffmpeg -version`, `python --version`, `winget --version` (whichever exist).
- On Windows: `powershell -NoProfile -File <plugin-root>/skills/device/scripts/device.ps1 browsers` for the default browser.
- `node <plugin-root>/skills/profiles/scripts/profiles.mjs status` for earlier choices.

Do not print the raw output. Keep what matters: missing tools, the browser, whether GitHub is signed in.

## 3. Ask one question

Use the question tool if you have one (multi-select), otherwise a short numbered list. Recommended choices first:

1. Build and code: sites, apps, tools, GitHub publishing
2. Design and video: brand, fonts, motion, reels
3. PC care and control: scan, updates, cleanup, browser and device control
4. Shared computer: a separate folder and rules for each person

"All of them" is a valid answer.

## 4. Act on the answer

- Shared computer: ask for the names in one message. Then run `profiles.mjs base "<folder>"` (default `~/ClaudeWork`), `profiles.mjs add "<name>"` for each, show `profiles.mjs rules`, and run `profiles.mjs apply`. It writes a marked block into `~/.claude/CLAUDE.md` and keeps a backup, so it is safe to rerun.
- Design and video: offer to install the font pack (it adds fonts to the user font folder, no admin needed): `node fonts.mjs install riyadhshop luxury-ar tech`. Install only after a yes.
- PC care: run the read-only health check `pc-health.ps1 -Json`, turn it into a report with `claudemax:reports`, and list the fixes you suggest. Change nothing yet.
- Build and code: note missing tools and offer the install command for each (`winget install OpenJS.NodeJS.LTS`, `winget install GitHub.cli`, and so on).

## 5. Save and finish

- `node profiles.mjs setup-done --lang ar` (or `en`).
- End with three to five example requests tailored to the choices, for example "سو لي متجر بتصميم ذهبي وارفعه على GitHub" or "افحص جهازي ونظفه".

## Rules

- Never more than two questions in total, plus the names when a shared computer was chosen.
- Never install, delete or change settings without a yes.
- If something fails, say it in one line and continue with the rest.
