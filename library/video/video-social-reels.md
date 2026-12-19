---
id: video-social-reels
title: Social reels 9:16
category: video
tags: [reels, tiktok, shorts, vertical, 9x16, retention]
summary: Plan, edit and export vertical 9:16 reels for TikTok, Instagram, Snapchat and Shorts that hold attention past 3 seconds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Social reels 9:16

**Use when:** producing short vertical videos (7 to 60 s) for TikTok, Instagram Reels, Snapchat
Spotlight or YouTube Shorts.

## Quick start: Spec
```text
Resolution   1080 x 1920 (9:16), 30 fps (60 for gameplay or fast UI)
Codec        H.264 High, yuv420p, AAC 48 kHz, -14 LUFS
Length       7 to 15 s for ads and loops, 20 to 45 s for tutorials, up to 90 s for stories
Text         inside the safe box (video-vertical-safe-zones)
```

## Edit blueprint
```text
0 to 1s    Pattern interrupt: movement, face, bold text, or the result first
1 to 3s    Promise: "3 أدوات تخلي متجرك يبيع أكثر"
3 to N     Payoff: one idea per 2 to 4 s, cut on action, captions always on
Last 2s    Loop back or CTA ("احفظ المقطع", "الرابط في البايو")
```

## ffmpeg: landscape to vertical with blurred fill
```bash
ffmpeg -i wide.mp4 -filter_complex \
 "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:3,eq=brightness=-0.08[bg];\
  [0:v]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" \
 -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart reel.mp4
```

## Core moves
- Hook within the first second. Retention graphs drop hardest between seconds 1 and 3.
- Cut every 1.5 to 3 s: jump cuts, zoom punch-ins (100 to 115 percent), B-roll. Static shots over 4 s lose viewers.
- Captions always on (most viewers start muted). 2 to 4 words per page, high contrast.
- Faces and hands outperform logos. Show the person or the product in use.
- Make loops seamless: the last frame should flow into the first, so replays count.
- Post natively per platform. Remove other platform watermarks, they are penalized.
- Make a Remotion composition at 1080x1920 and reuse it for every reel with new props.

## Pitfalls
- Exporting 1080x1080 or 16:9 and letting the app crop loses text at the edges.
- Text in the bottom 20 percent is covered by captions and buttons.
- Copyrighted music in business accounts gets muted. Use the platform commercial library or licensed tracks.
- Long intros ("Hi everyone, today...") kill retention. Start with the payoff.

## Done when
- [ ] 1080x1920, H.264, faststart, -14 LUFS.
- [ ] Hook lands before 1 s, promise by 3 s.
- [ ] Captions on, inside safe zones.
- [ ] Music cleared for commercial use.
