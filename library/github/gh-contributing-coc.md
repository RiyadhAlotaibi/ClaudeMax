---
id: gh-contributing-coc
title: CONTRIBUTING and CODE_OF_CONDUCT
category: github
tags: [contributing, code-of-conduct, community, open-source, onboarding]
summary: Add CONTRIBUTING.md and CODE_OF_CONDUCT.md so new contributors know how to set up, propose changes and behave.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CONTRIBUTING and CODE_OF_CONDUCT

**Use when:** a public repo starts getting issues or pull requests, or before launching it.

## Quick start
```markdown
<!-- CONTRIBUTING.md -->
# Contributing

Thanks for helping! Small fixes are welcome without an issue. For features, open an issue first.

## Setup
    git clone https://github.com/OWNER/REPO && cd REPO
    npm ci
    npm test

## Workflow
1. Fork, then create a branch: `git switch -c fix/short-name`
2. Keep the change focused; add or update tests.
3. Run `npm run lint && npm test` before pushing.
4. Use Conventional Commits: `fix: handle empty CSV`.
5. Open a PR and fill in the template. CI must pass.

## Good first issues
See the [good first issue](https://github.com/OWNER/REPO/labels/good%20first%20issue) label.

## License
By contributing you agree your work is released under the MIT License.
```
For the code of conduct, use Contributor Covenant 2.1: in the repo click Add file, Create new file, name it `CODE_OF_CONDUCT.md`, and choose the template GitHub offers, then set the contact email.

## Core moves
- Put both files in the root, `docs/` or `.github/`; GitHub links them in the community profile.
- Make setup copy-paste and tested on Windows, macOS and Linux.
- Say what you will not accept (large refactors without discussion, new dependencies without reason).
- State expected response time honestly ("I review PRs on weekends").
- Use an email you actually read for conduct reports; it is the enforcement path.
- Org-wide defaults: put the files in a `.github` repo of your account or org to apply to all repos.
- Check progress at `Insights, Community standards`.

## Pitfalls
- A CONTRIBUTING file that describes a setup that no longer works drives people away.
- A code of conduct with no contact person cannot be enforced.
- Asking for a CLA on tiny projects adds friction; the inbound=outbound license line is usually enough.

## Done when
- [ ] CONTRIBUTING.md covers setup, workflow, commit style and tests.
- [ ] CODE_OF_CONDUCT.md exists with a working contact.
- [ ] Community standards checklist shows both as complete.
- [ ] Setup steps were tested on a fresh clone.
