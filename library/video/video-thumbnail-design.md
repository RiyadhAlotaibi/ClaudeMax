---
id: video-thumbnail-design
title: Thumbnail design
category: video
tags: [thumbnail, youtube, ctr, design, arabic-text]
summary: Design high click-through YouTube and reel thumbnails with 1280x720 specs, 3-word Arabic or English text and contrast tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Thumbnail design

**Use when:** publishing YouTube videos, reels covers or course lessons where the thumbnail decides
whether people click.

## Quick start: Specs
```text
YouTube         1280x720 (16:9), JPG or PNG, under 2 MB, minimum width 640
Shorts/Reels    1080x1920 cover, keep key content in the center 1080x1350 (grid crop)
Test sizes      168x94 (sidebar), 360x202 (mobile feed), full size
```

## Extract candidate frames
```bash
ffmpeg -i video.mp4 -vf "thumbnail=300,scale=1280:-2" -frames:v 1 best_auto.jpg    # most representative frame
ffmpeg -i video.mp4 -vf "fps=1/5,scale=640:-2" frames/f_%03d.jpg                     # one frame every 5 s to choose from
```

## Render a thumbnail with Remotion
```tsx
export const Thumb = ({ face, line1, accent }: { face: string; line1: string; accent: string }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 50%, #2A2113, #0B0B0B 70%)" }}>
    <Img src={staticFile(face)} style={{ position: "absolute", left: 0, bottom: 0, height: "100%" }} />
    <div dir="rtl" style={{ position: "absolute", right: 60, top: 140, width: 640, fontFamily: "IBM Plex Sans Arabic",
      fontWeight: 800, fontSize: 120, lineHeight: 1.25, color: "white", WebkitTextStroke: "12px #000", paintOrder: "stroke" }}>
      {line1} <span style={{ color: accent }}>!</span>
    </div>
  </AbsoluteFill>
);
// npx remotion still Thumb thumb.png --props='{"face":"riyadh.png","line1":"متجر بدون موظفين","accent":"#F3D27A"}'
```

## Core moves
- 3 to 5 words maximum, and different from the title. The thumbnail adds curiosity, the title adds context.
- One focal point: a face with a clear emotion, the product, or a before and after split.
- Faces looking toward the text pull the eye to it.
- High contrast: bright subject on dark background, or the reverse. Test in grayscale, it should still read.
- Arabic text: heavy weight (700 to 900), short words, thick outline or shadow, and enough line height for dots.
- Avoid the bottom-right corner on YouTube, the duration badge covers it.
- Keep a consistent series style (color, font, layout) so returning viewers recognize the channel.
- A/B test with YouTube "Test and compare" (up to 3 thumbnails) and keep the winner by watch time share.

## Pitfalls
- Tiny text that looks fine at 1280 px is unreadable at 168 px. Always check the small size.
- Misleading thumbnails raise CTR but tank retention, and YouTube then promotes the video less.
- Too many elements (arrows, emojis, circles, 3 faces) look cluttered at small sizes.
- Using copyrighted photos or other creators' faces without permission.

## Done when
- [ ] Readable at 168x94.
- [ ] 5 words or fewer, not repeating the title.
- [ ] Nothing important in the bottom-right corner.
- [ ] Two or three variants prepared for A/B testing.
