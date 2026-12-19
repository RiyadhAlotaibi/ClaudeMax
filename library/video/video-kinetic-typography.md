---
id: video-kinetic-typography
title: Kinetic typography (Arabic and English)
category: video
tags: [kinetic-type, typography, arabic, remotion, text-animation]
summary: Animate Arabic and English words to voice and music in Remotion with per-word timing, scale punches and RTL-safe layout.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kinetic typography (Arabic and English)

**Use when:** a quote, ad script, lyric-free promo or voiceover should be visualized as moving,
emphasized words.

## Quick start (Remotion)
```tsx
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/google-fonts/IBMPlexSansArabic";
const { fontFamily } = loadFont("normal", { weights: ["700"], subsets: ["arabic"] });

type Word = { text: string; at: number; accent?: boolean };   // at = frame the word lands
const WORDS: Word[] = [
  { text: "متجرك", at: 0 }, { text: "صار", at: 8 }, { text: "أذكى", at: 16, accent: true },
  { text: "مع", at: 30 }, { text: "رياض", at: 36 }, { text: "الذكي", at: 42, accent: true },
];

export const Kinetic = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#0F1311", justifyContent: "center", alignItems: "center" }}>
      <div dir="rtl" style={{ fontFamily, fontSize: 130, fontWeight: 700, display: "flex", flexWrap: "wrap",
        gap: "0 .3em", justifyContent: "center", maxWidth: "80%", lineHeight: 1.5 }}>
        {WORDS.map((w, i) => {
          const s = spring({ frame: frame - w.at, fps, config: { damping: 14, stiffness: 160 } });
          return (
            <span key={i} style={{
              display: "inline-block", opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
              transform: `translateY(${(1 - s) * 50}px) scale(${w.accent ? 0.8 + s * 0.2 : 1})`,
              color: w.accent ? "#F3D27A" : "#F5F1E8" }}>{w.text}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

## Core moves
- Animate whole words only for Arabic. Splitting into letters breaks the cursive joining.
- Drive `at` frames from voiceover timestamps (ElevenLabs with-timestamps or Whisper word times) so words land on speech.
- One or two accent words per line, in gold or the theme accent, slightly larger with a scale punch.
- Words appear 2 to 4 frames before they are spoken. Viewers read slightly ahead of audio.
- Layout styles: stacked center (reels), left or right aligned blocks (YouTube), full-screen single word (hooks).
- English pairs: Instrument Serif italic for accent words with Inter for the rest, matching the house style.
- Keep at most 3 to 5 words on screen in vertical video, 8 to 10 in landscape.

## Pitfalls
- `flex-direction: row` without `dir="rtl"` lays Arabic words left to right in the wrong order.
- Tight `lineHeight` clips Arabic dots and diacritics. Use 1.4 to 1.6.
- Too many simultaneous effects (rotate plus blur plus scale) blur meaning. Pick one entrance style per video.
- Words changing every 3 frames are unreadable. Hold each phrase at least 0.6 s.

## Done when
- [ ] Every Arabic word renders connected and in RTL order.
- [ ] Words sync to audio within 2 to 3 frames.
- [ ] Accent words are consistent in color and motion.
- [ ] Text stays inside platform safe zones (video-vertical-safe-zones).
