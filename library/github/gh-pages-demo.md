---
id: gh-pages-demo
title: GitHub Pages for a project demo
category: github
tags: [github-pages, demo, docs-folder, spa, project-site, showcase]
summary: Publish a live demo or docs page for a repo from the docs folder or a branch, and link it from the README and About box.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Pages for a project demo

**Use when:** a repo needs a clickable demo or a simple landing page with no build step, published from the repo itself.

## Quick start
```bash
mkdir -p docs && cp -r demo/* docs/           # plain HTML, CSS, JS
touch docs/.nojekyll                          # serve files and folders starting with _
git add docs && git commit -m "docs: add live demo"
git push                                      # (ask first)
gh api -X POST repos/OWNER/REPO/pages \
  -f "source[branch]=main" -f "source[path]=/docs"     # enable Pages (ask first)
gh api repos/OWNER/REPO/pages --jq .html_url
gh repo edit --homepage "https://OWNER.github.io/REPO/"   # (ask first)
```

## Core moves
- Use relative paths (`./style.css`, not `/style.css`); project sites live under `/REPO/`.
- `docs/` on `main` keeps demo and code in one branch; a separate `gh-pages` branch suits generated output.
- Add `.nojekyll` so folders like `_assets` are served.
- For SPA routing copy `index.html` to `404.html`.
- Put the demo link in three places: README hero, About website field, and the release notes.
- Use sample data only in demos; never real customer data or API keys (the page is public).
- If the demo needs a build, switch to the Actions flow in ops-github-pages-deploy.

## Pitfalls
- Absolute paths break under `/REPO/` and show an unstyled page.
- Changes take 1 to 3 minutes to appear; check the Pages deployment in the Actions tab.
- Client-side API keys in a demo get scraped; use a public read-only key or mock data.
- Large videos in the repo slow every clone; host them on a release asset or a video host.

## Done when
- [ ] Demo loads at `https://OWNER.github.io/REPO/` with styles and scripts.
- [ ] Demo link is in the README and About box.
- [ ] No secrets or personal data are in the published files.
- [ ] Deep links or refreshes do not 404.
