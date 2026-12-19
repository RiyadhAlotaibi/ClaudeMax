---
id: video-audio-ducking
title: Audio ducking
category: video
tags: [audio, ducking, sidechain, voiceover, music, mix]
summary: Automatically lower music under voiceover with ffmpeg sidechain compression, Remotion volume curves or editor tools.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Audio ducking

**Use when:** a video has music plus voiceover or dialogue, and the music must dip under speech
and rise in the gaps, so words stay clear.

## Quick start: ffmpeg sidechain ducking
```bash
ffmpeg -i music.mp3 -i voice.wav -filter_complex "\
[1:a]aformat=channel_layouts=stereo,asplit=2[vo][sc];\
[0:a]volume=0.6[mus];\
[mus][sc]sidechaincompress=threshold=0.03:ratio=10:attack=15:release=400:makeup=1[duck];\
[duck][vo]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[mix]" \
-map "[mix]" -c:a aac -b:a 192k mix.m4a

# Then put the mix under the video
ffmpeg -i video.mp4 -i mix.m4a -map 0:v -map 1:a -c:v copy -shortest final.mp4
```

## Remotion volume curve
```tsx
import { Audio, staticFile, interpolate } from "remotion";
const speech = [[30, 210], [260, 420]];               // frame ranges where voice plays
const LOW = 0.12, HIGH = 0.5, RAMP = 8;               // 8-frame fades at each edge
const vol = (f: number) => Math.min(...speech.map(([a, b]) =>
  interpolate(f, [a - RAMP, a, b, b + RAMP], [HIGH, LOW, LOW, HIGH],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
<Audio src={staticFile("music.mp3")} volume={vol} />
<Audio src={staticFile("voice.wav")} volume={1} />
```

## Core moves
- Duck music by 10 to 15 dB under speech. Music around -24 to -28 LUFS under a voice near -16 LUFS works for most videos.
- Attack 10 to 30 ms (fast dip), release 300 to 600 ms (slow, natural recovery). Short release causes pumping.
- `normalize=0` in amix keeps levels predictable. Without it amix lowers every input.
- End the chain with a limiter, then loudness normalize the final mix (video-loudness-normalization).
- In DaVinci Resolve Fairlight: Dynamics, Compressor, sidechain from the voice track. In Premiere: Essential Sound, Music, Ducking.
- Pick instrumental music without vocals in the voice frequency range, or EQ a dip around 1 to 4 kHz in the music.

## Pitfalls
- Threshold too high and ducking never triggers. Too low and breaths and noise duck the music.
- Ducking a track that already has the voice baked in (a finished video) is impossible cleanly. Work with separate stems.
- Mono voice mixed with stereo music without `aformat` causes channel errors in amix.
- Music that jumps up between sentences is distracting. Lengthen release or merge short gaps.

## Done when
- [ ] Every word is intelligible on phone speakers.
- [ ] Music recovers smoothly between phrases with no pumping.
- [ ] Final mix peaks under -1 dBTP.
- [ ] Loudness normalized for the platform.
