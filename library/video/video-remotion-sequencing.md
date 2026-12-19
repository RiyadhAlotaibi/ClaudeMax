---
id: video-remotion-sequencing
title: Remotion compositions and sequencing
category: video
tags: [remotion, sequence, series, timing, interpolate, spring]
summary: Structure Remotion videos with Sequence, Series, interpolate and spring so scenes are reusable and retimable.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Remotion compositions and sequencing

**Use when:** a Remotion video has several scenes and you need clean timing, overlaps and
animations that can be retimed without rewriting everything.

## Quick start
```tsx
import { AbsoluteFill, Sequence, Series, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";

const Title = ({ text }: { text: string }) => {
  const frame = useCurrentFrame();                // local to the parent Sequence
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 25 });
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(enter, [0, 1], [60, 0]);
  return <h1 style={{ opacity, transform: `translateY(${y}px)`, fontSize: 120 }}>{text}</h1>;
};

export const Promo = () => (
  <AbsoluteFill style={{ background: "#0F1311", color: "#F3D27A" }}>
    <Series>
      <Series.Sequence durationInFrames={60}><Title text="Meet ClaudeMax" /></Series.Sequence>
      <Series.Sequence durationInFrames={90} offset={-10}><Title text="850 skills" /></Series.Sequence>
      <Series.Sequence durationInFrames={75}><Title text="Start today" /></Series.Sequence>
    </Series>
    <Sequence from={0} durationInFrames={225} layout="none"><Watermark /></Sequence>
  </AbsoluteFill>
);
```

## Core moves
- `useCurrentFrame()` inside a `<Sequence>` starts at 0 for that sequence, so components are reusable anywhere.
- `<Series>` places scenes back to back. `offset={-10}` overlaps by 10 frames for cross-fades.
- `interpolate(frame, [in, out], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(.16,1,.3,1) })`.
- `spring({ frame: frame - delay, fps, config: { damping: 200 } })` gives a clean settle with no bounce. Lower damping for bounce.
- Exit animation: `interpolate(frame, [duration - 15, duration], [1, 0])` using `useVideoConfig().durationInFrames` inside the sequence.
- Keep timings in a `timeline.ts` object (`{ intro: 60, features: 90 }`) and compute `from` values with a running sum.
- Use `calculateMetadata` on the Composition to set `durationInFrames` from props or audio length.
- `<Freeze frame={30}>` holds a frame, `<Loop durationInFrames={60}>` repeats a child.

## Pitfalls
- Forgetting `extrapolateRight: "clamp"` makes values keep growing after the range ends.
- `layout="none"` on a Sequence removes its AbsoluteFill wrapper. Use it for overlays that position themselves.
- Hard-coded absolute frames across scenes make retiming painful. Use Series or computed offsets.
- Springs without `durationInFrames` may take longer than expected. Set it when syncing to music.

## Done when
- [ ] Scenes are components that animate from local frame 0.
- [ ] Changing one scene length retimes the rest automatically.
- [ ] All interpolations clamp.
- [ ] Composition duration comes from data or a single timeline object.
