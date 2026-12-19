---
id: gh-discussions
title: GitHub Discussions for community
category: github
tags: [discussions, community, q-and-a, announcements, support]
summary: Use Discussions for questions, ideas and announcements so the issue tracker stays focused on actionable bugs and tasks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Discussions for community

**Use when:** issues fill up with questions, feature brainstorming or "show and tell" posts that are not tasks.

## Quick start
```bash
gh repo edit OWNER/REPO --enable-discussions          # (ask first)
```
Then in the Discussions tab, edit categories:
| Category | Format | Purpose |
| --- | --- | --- |
| Announcements | Announcement (maintainers post) | releases, roadmap |
| Q&A | Question and answer | how-to questions, mark accepted answers |
| Ideas | Open discussion | feature ideas before they become issues |
| Show and tell | Open discussion | what people built with the project |

Route questions there from the issue chooser:
```yaml
# .github/ISSUE_TEMPLATE/config.yml
blank_issues_enabled: false
contact_links:
  - name: Ask a question
    url: https://github.com/OWNER/REPO/discussions/categories/q-a
    about: Questions go to Discussions, bugs go to issues
```

## Core moves
- Pin a "Start here" welcome post with links to docs, rules and how to report bugs.
- Convert issues that are really questions with "Convert to discussion"; convert solid ideas to issues when ready.
- Mark accepted answers in Q&A; they show first and help future searchers.
- Discussion forms (`.github/DISCUSSION_TEMPLATE/ideas.yml`) structure idea posts like issue forms.
- Announce each release in Announcements and link the release notes.
- Answer the first questions fast; early responsiveness sets the culture.
- Moderate with the code of conduct; lock heated threads instead of deleting them.

## Pitfalls
- Enabling Discussions and never replying signals an abandoned project; turn it off if you cannot answer.
- Too many categories split a small community; start with four.
- Bug reports in Discussions get lost; convert them to issues.

## Done when
- [ ] Discussions is enabled with 3 to 5 categories.
- [ ] Questions from the issue chooser go to Q&A.
- [ ] A pinned welcome post exists.
- [ ] Releases are announced there.
