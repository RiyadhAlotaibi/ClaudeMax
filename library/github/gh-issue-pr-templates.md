---
id: gh-issue-pr-templates
title: Issue forms and pull request templates
category: github
tags: [issue-templates, issue-forms, pull-request-template, triage, yaml]
summary: Get complete bug reports and reviewable PRs with YAML issue forms, a config.yml chooser and a PR checklist template.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Issue forms and pull request templates

**Use when:** issues arrive without versions or steps to reproduce, or PRs arrive without context.

## Quick start
```yaml
# .github/ISSUE_TEMPLATE/bug.yml
name: Bug report
description: Something does not work as documented
labels: [bug, needs-triage]
body:
  - type: textarea
    id: what
    attributes: { label: What happened, placeholder: "Steps to reproduce, expected and actual result" }
    validations: { required: true }
  - type: input
    id: version
    attributes: { label: Version, placeholder: "2.3.1" }
    validations: { required: true }
  - type: dropdown
    id: os
    attributes: { label: OS, options: [Windows, macOS, Linux] }
  - type: textarea
    id: logs
    attributes: { label: Logs, render: shell }
```
```yaml
# .github/ISSUE_TEMPLATE/config.yml
blank_issues_enabled: false
contact_links:
  - name: Questions
    url: https://github.com/OWNER/REPO/discussions
    about: Ask and answer questions here
```
```markdown
<!-- .github/pull_request_template.md -->
## What and why

Closes #

## How to test

## Checklist
- [ ] Tests added or updated
- [ ] Docs or README updated
- [ ] `npm run lint && npm test` pass locally
```

## Core moves
- Issue forms (YAML) beat Markdown templates: required fields cannot be skipped.
- Add a `feature.yml` with "Problem", "Proposed solution", "Alternatives".
- Auto-label with `labels:` so triage starts sorted.
- `blank_issues_enabled: false` plus a Discussions link keeps questions out of the issue tracker.
- `render: shell` turns a logs field into a code block automatically.
- Keep forms short: 3 to 5 fields. Long forms reduce reports.
- `Closes #123` in the PR body auto-closes the issue on merge.

## Pitfalls
- Wrong folder or file extension: forms must be `.yml` inside `.github/ISSUE_TEMPLATE/`.
- YAML indentation errors hide the form silently; preview it on a branch.
- Asking for secrets or full config files in logs fields; add "remove tokens before pasting".

## Done when
- [ ] Bug and feature forms appear on New issue.
- [ ] Questions are routed to Discussions.
- [ ] PR template shows on new pull requests.
- [ ] New issues get labels automatically.
