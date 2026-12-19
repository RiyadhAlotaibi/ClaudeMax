---
id: video-transitions
title: Video transitions
category: video
tags: [transitions, xfade, remotion-transitions, cuts, whip, wipe]
summary: Choose and build transitions with ffmpeg xfade and Remotion TransitionSeries, from invisible cuts to whip pans and wipes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Video transitions

**Use when:** joining scenes and the cut needs to hide, energize or connect, whether in an ffmpeg
batch job or a Remotion composition.

## Quick start: ffmpeg xfade
```bash
# Clip A is 5.0 s long, 0.6 s fade into clip B: offset = 5.0 - 0.6 = 4.4
ffmpeg -i a.mp4 -i b.mp4 -filter_complex \
 "[0:v][1:v]xfade=transition=fade:duration=0.6:offset=4.4,format=yuv420p[v];\
  [0:a][1:a]acrossfade=d=0.6[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 out.mp4
```
Other `transition=` values: `wipeleft`, `wiperight`, `slideleft`, `smoothleft`, `circleopen`, `radial`,
`dissolve`, `pixelize`, `zoomin`, `hblur`, `fadeblack`, `fadewhite`. Both inputs need the same size,
frame rate and pixel format (add `scale`, `fps`, `format` first if not).

## Remotion TransitionSeries
```tsx
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={90}><SceneA /></TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 15 })} />
  <TransitionSeries.Sequence durationInFrames={90}><SceneB /></TransitionSeries.Sequence>
  <TransitionSeries.Transition presentation={slide({ direction: "from-left" })}
    timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} />
  <TransitionSeries.Sequence durationInFrames={90}><SceneC /></TransitionSeries.Sequence>
</TransitionSeries>
```
`npx remotion add @remotion/transitions` (ask first). Transitions overlap scenes, so total duration shrinks by each transition length.

## Core moves
- The best transition is usually a hard cut on action or on the beat. Use effects to add meaning, not by default.
- Cross-dissolve (0.3 to 0.8 s) signals time passing. Fade to black signals a chapter end.
- Whip pan: motion blur plus a 6 to 10 frame slide in the direction of camera movement, with a whoosh SFX.
- Match cut: align shapes or motion between shots (round bottle to round moon) for a premium feel.
- Luxury edits favor slow dissolves and light leaks. Social edits favor fast slides, zoom punches and glitch.
- For RTL audiences, slide transitions that move from right to left feel like turning a page forward (`direction: "from-right"`).
- Always pair a transition with an audio transition (crossfade or whoosh).

## Pitfalls
- xfade `offset` computed wrong makes video and audio drift. Offset = previous output duration minus transition duration.
- Mixing many transition styles in one video looks amateur. Pick one or two.
- Transitions on talking-head jump cuts distract. Use a straight cut or a zoom punch.
- Remotion TransitionSeries cannot place two transitions back to back without a Sequence between them.

## Done when
- [ ] Every transition has a reason (time, energy, connection).
- [ ] Audio transitions match video transitions.
- [ ] Final duration accounts for overlaps.
- [ ] At most two transition styles per video.
