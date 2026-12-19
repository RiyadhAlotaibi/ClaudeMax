---
id: gh-social-preview
title: Social preview image
category: github
tags: [social-preview, open-graph, og-image, sharing, branding, 1280x640]
summary: Design a 1280x640 social preview image so repo links look strong when shared on X, LinkedIn, Slack and Discord.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Social preview image

**Use when:** a repo is about to be shared or launched, or links to it show a plain auto-generated card.

## Quick start
Build the card as HTML, screenshot it at exact size:
```html
<!-- og.html -->
<body style="margin:0;width:1280px;height:640px;display:grid;place-items:center;
  background:linear-gradient(135deg,#0F1311,#16221C);color:#F4F7F5;font-family:Inter,sans-serif">
  <div style="text-align:center;padding:80px">
    <img src="logo.svg" width="120" alt="">
    <h1 style="font:600 84px/1.05 'Instrument Serif',serif;margin:24px 0 12px">ClaudeMax</h1>
    <p style="font-size:34px;color:#C8F58A;margin:0">Hundreds of playbooks for Claude</p>
    <p style="font-size:22px;opacity:.7;margin-top:28px">github.com/OWNER/REPO</p>
  </div>
</body>
```
```bash
npx playwright screenshot --viewport-size=1280,640 og.html docs/social-preview.png   # may download Playwright (ask first)
```
Upload: repo Settings, General, Social preview, Edit, Upload an image.

## Core moves
- Size 1280 x 640 px (2:1), PNG or JPG, under 1 MB.
- Keep text inside the middle 80 percent; some platforms crop edges.
- Three elements only: logo, name, one-line promise. Readable at 400 px wide.
- High contrast; test on light and dark timelines.
- Use the project brand colors and fonts so the card matches the README hero.
- Also set Open Graph tags on the demo site: `<meta property="og:image" content="https://.../social-preview.png">`.
- Commit the source (`og.html`) so the card can be regenerated for new versions.

## Pitfalls
- Small text that becomes unreadable in feeds.
- The image is cached by X and LinkedIn; use their card validator or post inspector after changes.
- Uploading through the API is not supported; it is a manual settings step.

## Done when
- [ ] A 1280 x 640 image is uploaded in repo settings.
- [ ] Sharing the repo URL shows the new card.
- [ ] Text is readable at small size.
- [ ] Source file for the card is in the repo.
