---
id: brand-story-design
title: Story design (Instagram, Snapchat, WhatsApp)
category: brand-design
tags: [stories, vertical, 9x16, safe-zone, instagram, snapchat]
summary: Design vertical 1080 x 1920 stories with correct safe zones, large type and tap-friendly sequences that hold attention.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Story design

**Use when:** making Instagram, Snapchat or WhatsApp status stories, or any full-screen vertical frame.

## Quick start
- Canvas 1080 x 1920 (9:16), sRGB.
- Safe zone: keep text and logos out of the top 250 px and bottom 340 px (profile bar, reply field, link sticker).
- Center content area: about 1080 x 1330, with 64 px side margins.

```css
.story { width:1080px; height:1920px; padding:250px 64px 340px; box-sizing:border-box;
  display:grid; align-content:center; gap:48px; }
.story h1 { font: 700 96px/1.2 "IBM Plex Sans Arabic", sans-serif; }
.story p  { font: 400 44px/1.6 "IBM Plex Sans Arabic", sans-serif; }
```

## Core moves
- One message per frame; a sequence of 3 to 5 frames beats one crowded frame.
- Type sizes: headline 80 to 120 px, body at least 40 px.
- Leave a clear empty area where the link or poll sticker will go (usually lower middle).
- Use motion sparingly: one entrance animation per frame, 400 to 700 ms.
- Video stories: 1080 x 1920, H.264, 30 fps; hook in the first 1.5 s.
- Brand consistency: same corner for logo, same accent color for CTA stickers.

## Pitfalls
- Text under the profile bar or reply box. Fix: overlay a safe-zone guide PNG while designing.
- Tiny text designed on a desktop monitor. Fix: preview on a phone at arm's length.
- Reusing 4:5 feed posts letterboxed. Fix: redesign for 9:16 or place the post on a branded background with the safe zone respected.

## Done when
- [ ] All frames are 1080 x 1920 with nothing important in the top 250 or bottom 340 px.
- [ ] Each frame has one message readable in 2 seconds.
- [ ] Sticker area is planned and empty.
