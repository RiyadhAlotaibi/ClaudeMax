---
id: video-captions-subtitles
title: Animated captions and SRT subtitles
category: video
tags: [captions, subtitles, srt, whisper, remotion, tiktok-style]
summary: Generate SRT captions with Whisper, parse them in Remotion and animate word-highlight captions in TikTok style.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animated captions and SRT subtitles

**Use when:** a talking-head, reel or ad needs captions, either as an SRT sidecar file for
YouTube or as animated, word-highlighted captions burned into the video.

## Quick start: Transcribe to SRT
```bash
pip install -U openai-whisper          # (ask first) needs ffmpeg on PATH
whisper talk.mp4 --model medium --language ar --output_format srt --word_timestamps True
# or faster: pip install faster-whisper (ask first), or Remotion: npx remotion add @remotion/install-whisper-cpp
```

## SRT format
```text
1
00:00:00,400 --> 00:00:02,100
هلا والله، معك رياض الذكي

2
00:00:02,200 --> 00:00:04,600
اليوم نبني متجر كامل في دقائق
```

## Animated captions in Remotion
```tsx
import { parseSrt, createTikTokStyleCaptions } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";

const { captions } = parseSrt({ input: srtText });
const { pages } = createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 1200 });

export const Captions = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const page = pages.find(p => ms >= p.startMs && ms < p.startMs + p.durationMs);
  if (!page) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 420 }}>
      <div dir="auto" style={{ fontFamily: "IBM Plex Sans Arabic", fontWeight: 700, fontSize: 72,
        textAlign: "center", color: "white", WebkitTextStroke: "10px black", paintOrder: "stroke" }}>
        {page.tokens.map(t => (
          <span key={t.fromMs} style={{ color: ms >= t.fromMs && ms < t.toMs ? "#F3D27A" : "white" }}>{t.text}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
```

## Core moves
- Max 2 lines, about 32 to 42 characters per line, 1 to 7 seconds per subtitle (Netflix-style guidance).
- Reels: 2 to 4 words per page, highlighted word in the accent color, placed in the lower-middle safe zone.
- `paintOrder: "stroke"` with `WebkitTextStroke` gives a clean outline without eating the letters.
- Always proofread Arabic Whisper output: it confuses dialect words, hamza forms and numbers.
- Upload SRT separately to YouTube for searchable, toggleable captions, even if you also burn them in.
- For burning SRT with ffmpeg, see video-arabic-burned-subtitles.

## Pitfalls
- Whisper `small` or lower models are weak on Gulf dialect. Use `medium` or `large-v3`.
- Timings that start exactly on speech feel late. Shift captions 100 to 150 ms earlier.
- Captions under the platform UI (bottom 20 percent on TikTok) get hidden.
- Mixed Arabic and English lines need `dir="auto"` or explicit `dir="rtl"`, else punctuation jumps to the wrong side.

## Done when
- [ ] SRT validated (sequential numbers, comma milliseconds, no overlaps).
- [ ] Arabic text proofread by a human.
- [ ] Captions sit inside the safe zone on every target platform.
- [ ] Highlighted word matches the spoken word within 100 ms.
