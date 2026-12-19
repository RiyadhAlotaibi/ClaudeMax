---
id: video-remotion-audio-visualizer
title: Audio visualizers in Remotion
category: video
tags: [remotion, audio, visualizer, waveform, podcast, music]
summary: Render audio-reactive bars, waveforms and pulsing logos in Remotion with useAudioData and visualizeAudio for podcasts and music.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Audio visualizers in Remotion

**Use when:** turning a podcast clip, voice note or music track into a video
with bars, waveforms or a logo that pulses to the sound (audiograms).

## Quick start
```bash
npx remotion add @remotion/media-utils   # (ask first)
```
```tsx
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, Img } from "remotion";

const src = staticFile("podcast_clip.mp3");

export const Audiogram = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const audioData = useAudioData(src);
  if (!audioData) return null;
  const bars = visualizeAudio({ fps, frame, audioData, numberOfSamples: 64, smoothing: true });
  const bass = bars.slice(0, 6).reduce((a, b) => a + b, 0) / 6;   // low frequencies drive the pulse
  return (
    <AbsoluteFill style={{ background: "#0F1311", justifyContent: "center", alignItems: "center" }}>
      <Audio src={src} />
      <Img src={staticFile("logo.png")} style={{ width: 280, transform: `scale(${1 + bass * 0.6})` }} />
      <div style={{ position: "absolute", bottom: 380, display: "flex", gap: 6, alignItems: "flex-end", height: 260 }}>
        {bars.map((v, i) => (
          <div key={i} style={{ width: 10, height: `${Math.max(4, Math.sqrt(v) * 260)}px`, borderRadius: 5,
            background: `linear-gradient(#F3D27A, #8C6A2B)` }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
```

## Core moves
- `numberOfSamples` must be a power of two (16, 32, 64, 128). 32 to 64 bars read well on phones.
- Apply `Math.sqrt` or a log curve to values. Raw amplitudes make high frequencies look dead.
- Use the first few samples (bass) for pulses and scale effects, the full array for bars.
- Mirror bars (render the array and its reverse) for a symmetric, centered look.
- Waveform line: `@remotion/media-utils` also offers `visualizeAudioWaveform` and `createSmoothSvgPath` for an oscilloscope-style path.
- Set the composition duration from audio length with `getAudioDurationInSeconds(src)` inside `calculateMetadata`.
- Add captions (video-captions-subtitles) and the speaker name as a lower third for podcast clips.

## Pitfalls
- `useAudioData` returns null on the first frames while loading. Return null or a placeholder, never crash.
- Very long audio files load slowly. Trim the clip with ffmpeg first (`-ss` and `-t`).
- Bars reacting to background music instead of the voice. Visualize the voice stem and play the full mix.
- Excessive pulse scale (over 1.3) makes logos look jittery. Keep to 1 to 1.15 range plus smoothing.

## Done when
- [ ] Visual reacts clearly to speech or beats.
- [ ] Duration matches the audio exactly.
- [ ] Bars readable on a phone screen.
- [ ] Captions and speaker identity included for podcast clips.
