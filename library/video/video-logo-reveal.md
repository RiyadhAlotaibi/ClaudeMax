---
id: video-logo-reveal
title: Logo reveal animation
category: video
tags: [logo, reveal, sting, remotion, gold, brand]
summary: Animate a premium logo reveal with mask wipes, stroke draw, gold light sweep and a sound logo in Remotion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Logo reveal animation

**Use when:** a brand needs a 2 to 4 second logo sting for video openers, ad endings, app splash or
social profile videos.

## Quick start: Remotion: draw, fill, sweep (90 frames at 30 fps)
```tsx
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
const ease = Easing.bezier(.65, 0, .35, 1);

export const LogoReveal = ({ d }: { d: string }) => {     // d = logo path data, single path with stroke version
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 40], [1, 0], { easing: ease, extrapolateRight: "clamp" });
  const fill = interpolate(f, [32, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sweep = interpolate(f, [50, 75], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(f, [0, 90], [0.94, 1], { easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0B0B0B", justifyContent: "center", alignItems: "center" }}>
      <svg viewBox="0 0 400 400" width={520} style={{ transform: `scale(${scale})` }}>
        <defs>
          <linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#8C6A2B"/><stop offset=".5" stopColor="#F3D27A"/><stop offset="1" stopColor="#B8892F"/></linearGradient>
          <linearGradient id="shine" x1="0" x2="1">
            <stop offset={`${(sweep - 15) / 100}`} stopColor="#fff" stopOpacity="0"/>
            <stop offset={`${sweep / 100}`} stopColor="#FFF6D5" stopOpacity=".9"/>
            <stop offset={`${(sweep + 15) / 100}`} stopColor="#fff" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d={d} pathLength={1} fill="url(#g)" fillOpacity={fill} stroke="url(#g)" strokeWidth={3}
          strokeDasharray={1} strokeDashoffset={draw} />
        <path d={d} fill="url(#shine)" style={{ mixBlendMode: "screen" }} />
      </svg>
    </AbsoluteFill>
  );
};
```

## Core moves
- Classic reveal types: stroke draw then fill, mask wipe (clip-path inset), particles assembling, light sweep, 3D flip, liquid gold fill.
- Timing: 0.6 to 1.2 s build, a 0.3 s light sweep, 0.8 s hold. Total 2 to 4 s.
- Sound logo: a soft whoosh into a single chime or bass hit at the moment the logo completes. Sync within 1 frame.
- Vector source: get the logo as SVG with a stroke version for drawing. Outline Arabic calligraphy logos are filled shapes, so use mask wipes for them instead of stroke draw.
- Make light and dark variants (gold on noir, bronze on shop white).
- Export: MP4 for social, ProRes 4444 or WebM with alpha for overlays, Lottie (via AE Bodymovin) for app splash.

## Pitfalls
- Distorting or recoloring the logo outside brand rules. Check the brand guide for clear space and colors.
- A reveal longer than 4 s in ads wastes paid seconds. Keep ad endings to 2 s.
- Glow effects that bloom past the frame edge look cheap. Keep highlights subtle.
- Thin strokes alias at 1080p. Use stroke widths of 3 px or more at render size.

## Done when
- [ ] Reveal is 2 to 4 s with a clean hold on the final logo.
- [ ] Sound logo synced to the completion frame.
- [ ] Light, dark and alpha versions exported.
- [ ] Logo geometry and colors match the brand guide.
