---
id: video-render-performance
title: Rendering performance
category: video
tags: [render, performance, remotion, concurrency, gpu, proxies]
summary: Speed up Remotion and ffmpeg renders with concurrency, image formats, GPU flags, caching and proxy workflows.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rendering performance

**Use when:** renders are slow, Studio previews stutter, or batch jobs take hours.

## Quick start: Remotion
```bash
npx remotion benchmark Promo                       # finds the best concurrency for this machine
npx remotion render Promo out.mp4 --concurrency=75% --image-format=jpeg --jpeg-quality=90
npx remotion render Promo out.mp4 --gl=angle       # GPU WebGL on Windows (use --gl=angle-egl on Linux with a GPU)
npx remotion render Promo out.mp4 --frames=0-89    # render a range to test a scene
npx remotion still Promo thumb.png --frame=45      # a single frame for review
```

## Code-level fixes
```tsx
// Heavy data: compute once, not per frame
const points = useMemo(() => buildPath(data), [data]);
// Long videos: OffthreadVideo extracts frames with ffmpeg instead of seeking a <video> tag
<OffthreadVideo src={staticFile("broll.mp4")} />
// Precompute metadata (duration from audio) once
export const calculateMetadata = async ({ props }) => ({ durationInFrames: Math.ceil(props.audioSeconds * 30) });
```

## ffmpeg
```bash
ffmpeg -hwaccel cuda -hwaccel_output_format cuda -i in.mp4 -c:v h264_nvenc -preset p5 -cq 20 out.mp4   # NVIDIA
ffmpeg -i in.mp4 -c:v libx264 -preset faster -crf 20 -threads 0 out.mp4                                # CPU, all cores
```

## Core moves
- `--image-format=jpeg` is faster than PNG unless you need transparency.
- CSS `filter: blur()`, large `box-shadow` and `backdrop-filter` are the slowest things to render in Remotion. Pre-render blurred assets as images.
- Big images: resize to the render size before use. A 6000 px photo decoded per frame wastes time.
- Use proxies when editing: `ffmpeg -i 4k.mp4 -vf scale=1280:-2 -c:v libx264 -crf 28 -preset veryfast proxy.mp4`, swap to the original for final render.
- Batch jobs: render many short videos in parallel on Remotion Lambda (video-remotion-lambda) instead of one machine.
- `--log=verbose` shows slow frames. Check which scene spikes.
- For ffmpeg, `-preset` dominates speed. `faster` for drafts, `slow` for finals.

## Pitfalls
- Concurrency higher than the CPU can handle makes renders slower and can run out of memory. Benchmark first.
- `Math.random()` or `Date.now()` in components breaks frame caching and determinism. Use `random(seed)`.
- Fetching data inside components per frame. Fetch once with `delayRender` and `continueRender` or `calculateMetadata`.
- GPU flags on machines without a supported GPU fall back silently to software. Verify with a timing test.

## Done when
- [ ] Benchmark run and best concurrency recorded in the README.
- [ ] No per-frame heavy computation (profile with `--log=verbose`).
- [ ] Draft and final render presets documented.
- [ ] Render time per video minute measured.
