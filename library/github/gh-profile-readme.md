---
id: gh-profile-readme
title: Profile README design
category: github
tags: [profile-readme, github-profile, portfolio, markdown, html-table, personal-brand]
summary: Design a GitHub profile README with a centered intro and two-column project cards that link to your best repos.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Profile README design

**Use when:** building or refreshing the README shown on `github.com/<username>`.

## Quick start
Create a public repo named exactly like your username, then edit its `README.md`:
```markdown
<div align="center">
  <img src="https://github.com/USERNAME.png" width="110" style="border-radius:50%" alt="avatar">
  <h1>Riyadh Alotaibi</h1>
  <p>I build fast Arabic-first web tools, stores and Claude skills.</p>
  <p><a href="https://example.com">Website</a> | <a href="https://x.com/HANDLE">X</a> | <a href="mailto:hi@example.com">Email</a></p>
</div>

<table align="center">
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/USERNAME/claudemax"><b>ClaudeMax</b></a><br>
      Skill pack for Claude with hundreds of playbooks.<br>
      <sub>Markdown, Node.js</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/USERNAME/riyadhshop"><b>RiyadhShop</b></a><br>
      Clean RTL storefront with a warm bronze theme.<br>
      <sub>Next.js, Tailwind</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top"><a href="https://github.com/USERNAME/repo3"><b>Project three</b></a><br>One line on the result it gives.<br><sub>Stack</sub></td>
    <td width="50%" valign="top"><a href="https://github.com/USERNAME/repo4"><b>Project four</b></a><br>One line on the result it gives.<br><sub>Stack</sub></td>
  </tr>
</table>
```

## Core moves
- Centered header: avatar, name, one-sentence focus, 3 contact links. Nothing else above the fold.
- Two-column table cards for 4 to 6 projects; each card has name, one-line outcome, stack in `<sub>`.
- Image cards option: `https://github-readme-stats.vercel.app/api/pin/?username=USER&repo=REPO` (third party, may rate limit; self-host it for reliability).
- Keep it under one scroll on desktop; link to a portfolio for more.
- GitHub strips most CSS (`style` on img is ignored in many cases); rely on `align`, `width` and tables.
- Light and dark aware images: `<picture><source media="(prefers-color-scheme: dark)" srcset="dark.svg"><img src="light.svg"></picture>`.
- Update it when you ship something; stale profiles signal inactivity.

## Pitfalls
- Dozens of stat widgets and trophies slow the page and say little.
- Broken third-party widgets show as empty boxes; check after their outages or remove them.
- Personal phone numbers or home city details are public forever; share only what you would put on a business card.
- Repo name must match the username exactly, including case, and must be public.

## Done when
- [ ] Profile shows the centered intro and two-column project cards.
- [ ] Every card links to a repo with a good README.
- [ ] Looks right in light and dark mode and on mobile.
- [ ] No private contact data is exposed.
