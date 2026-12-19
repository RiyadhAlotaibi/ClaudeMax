---
name: github
description: Publish to GitHub the Riyadh AI way - create the repository, write a beautiful centered English README with images, license and copyright headers, push clean commits as the user, add topics, CI and GitHub Pages, and verify everything is green. Use when the user says upload, ارفعه, publish, release, GitHub, repo, Pages, or "make it open source".
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub publishing

## 0. Signed in?

Check `gh auth status`. If the CLI is missing or signed out, follow the sign-in check in `claudemax:browser`: the user signs in, never you. To install the CLI: `winget install GitHub.cli` (ask first), then the user runs `gh auth login`.

## 1. Prepare the project

- `.gitignore` for the stack; nothing secret, nothing huge, no `node_modules`, no `.env`, no local databases, no build output unless Pages needs it.
- Scan for secrets before the first commit: search for `api_key`, `secret`, `token`, `password`, private keys and `.env` files. Stop if any are real.
- `LICENSE` (MIT unless the user says otherwise) with the year and the owner's real name.
- A short copyright header at the top of each source file when the owner wants it:
  `<Project> - <tagline> / Copyright (c) <year> <Owner> (<profile URL>) / Licensed under the MIT License.`
- `SECURITY.md` for anything that runs on a server.

## 2. README in the house style

- English, centered header: logo or banner image, project name, one line tagline, badges (license, CI, version), a row of links (Live demo, Docs, Install).
- A hero screenshot or GIF of the real thing. Take it yourself from the running app.
- Sections: Features (short, concrete), Quick start (copy and paste commands), Configuration, How it works (a small diagram if useful), Project structure, Roadmap, Honest limits, Contributing, License and credits.
- Plain hyphens and commas, no emoji clutter, no marketing fluff. Every command in the README must work.

## 3. Commit and push

- Commit as the user with their name and email. Respect the user's choice about AI attribution trailers: if their CLAUDE.md, memory or profile says none, add none.
- Meaningful messages: "Add checkout with Stripe", not "update".
- Create the repo: `gh repo create <owner>/<name> --public --source . --description "<one line>" --push`. Without the CLI, use the REST API `POST /user/repos` with a token from the system credential store; never print or save the token.
- Topics: `gh repo edit --add-topic <a>,<b>,<c>` (5 to 10 accurate topics).

## 4. CI and Pages

- A workflow that installs, lints, tests and builds on push and pull requests, with current major versions of the official actions.
- Static sites and demos: deploy with GitHub Pages through Actions (`actions/upload-pages-artifact` and `actions/deploy-pages`), enable it with `gh api -X POST repos/<owner>/<name>/pages -f build_type=workflow`.
- Wait for the runs: `gh run watch` or `gh run list`. Fix failures until green. Open the live Pages URL and check it renders.

## 5. Report

Give the repo URL, the Pages URL, the CI state and anything left to do. Offer to add the project to the user's profile README if they keep one.

Library: `node <plugin-root>/scripts/library.mjs list github` for releases, tags, Actions recipes, issue templates, branch protection, profile READMEs and more.
