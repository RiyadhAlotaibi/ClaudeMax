---
id: video-vertical-safe-zones
title: Vertical video safe zones
category: video
tags: [safe-zone, vertical, tiktok, reels, snapchat, shorts, layout]
summary: Keep text, faces and CTAs clear of TikTok, Reels, Snapchat and Shorts interface overlays with pixel-exact safe boxes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vertical video safe zones

**Use when:** placing captions, prices, logos or CTAs in 1080x1920 video so the app UI (buttons,
captions, username, progress bar) never covers them.

## Quick start: Conservative cross-platform safe box (1080x1920)
```text
Top margin       250 px   (status bar, search, "Following/For You" tabs, Stories progress)
Bottom margin    450 px   (caption text, username, music ticker, CTA button on ads)
Right margin     150 px   (like, comment, share, profile icons)
Left margin       60 px
Safe box         x 60 to 930, y 250 to 1470  (870 x 1220 px)
Captions zone    y 1100 to 1450 inside the safe box
Grid crop (IG)   center 1080x1350 shows on the profile grid, keep the cover title there
```
Platforms move their UI often. Re-check with a current screenshot overlay before big campaigns.

## Remotion guide overlay (dev only)
```tsx
export const SafeZone = ({ show }: { show: boolean }) => show ? (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 60, right: 150, top: 250, bottom: 450,
      outline: "4px dashed rgba(200,245,138,.9)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 285, height: 1350, outline: "3px dashed rgba(243,210,122,.7)" }} />
  </AbsoluteFill>
) : null;
// <SafeZone show={process.env.NODE_ENV !== "production"} /> or pass a prop and keep it false for renders
```

## ffmpeg: preview the safe box on a draft
```bash
ffmpeg -i reel.mp4 -vf "drawbox=x=60:y=250:w=870:h=1220:color=0xC8F58A@0.9:t=4" -t 10 safe_check.mp4
```

## Core moves
- Everything that must be read goes inside the safe box. Backgrounds and B-roll can fill the full frame.
- Faces: eyes around one third from the top (y about 550 to 700) so they sit above captions and below the top UI.
- RTL captions and text: right margin is the danger side (icons), so right-aligned Arabic text needs at least 150 px of right padding. Center alignment is safer.
- Ads add a CTA button and sponsor label at the bottom. Keep the bottom 450 px free of important content in ads.
- YouTube Shorts and Snapchat have similar bottom overlays. The conservative box works for all four.
- Make the safe-zone overlay a toggle in every vertical template.

## Pitfalls
- Designing on a desktop canvas without overlays, then text hides under icons on the phone.
- Centered logos at the very top collide with the For You tabs.
- Long Arabic captions wrapping to 3 lines push into the bottom UI. Max 2 lines.
- Platform overlays differ for ads vs organic posts. Test both if you run ads.

## Done when
- [ ] All text and CTAs inside x 60 to 930, y 250 to 1470.
- [ ] Checked with a current screenshot of each target app overlaid.
- [ ] Safe-zone overlay disabled in final renders.
- [ ] Cover title inside the 1080x1350 grid crop for Instagram.
