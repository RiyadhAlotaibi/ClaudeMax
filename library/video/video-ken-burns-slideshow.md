---
id: video-ken-burns-slideshow
title: Slideshow with Ken Burns
category: video
tags: [slideshow, ken-burns, zoompan, ffmpeg, remotion, photos]
summary: Turn product photos or event images into a smooth slideshow with Ken Burns pan and zoom, crossfades and music.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Slideshow with Ken Burns

**Use when:** you only have still images (product shots, property photos, event pictures) and need
a moving video.

## Quick start: ffmpeg: one image with slow zoom (5 s at 30 fps)
```bash
ffmpeg -loop 1 -i p1.jpg -vf "scale=3840:-2,zoompan=z='min(zoom+0.0008,1.12)':d=150:\
x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,format=yuv420p" -t 5 -c:v libx264 -crf 18 s1.mp4
```
Upscaling first (`scale=3840`) removes the jitter zoompan shows on small images.

## ffmpeg: whole folder with crossfades
```bash
# Make clips, alternating zoom in and pan
i=0; for f in photos/*.jpg; do
  if [ $((i % 2)) -eq 0 ]; then Z="min(zoom+0.0008,1.12)"; X="iw/2-(iw/zoom/2)"; else Z="1.1"; X="(iw-iw/zoom)*on/150"; fi
  ffmpeg -y -loop 1 -i "$f" -vf "scale=3840:-2,zoompan=z='$Z':d=150:x='$X':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,format=yuv420p" -t 5 "clip_$i.mp4"
  i=$((i+1)); done
# Join two with a 1 s crossfade (repeat or script for more): offset = 5 - 1 = 4
ffmpeg -i clip_0.mp4 -i clip_1.mp4 -filter_complex "[0][1]xfade=transition=fade:duration=1:offset=4" -c:v libx264 -crf 18 show.mp4
```

## Remotion version
```tsx
const KenBurns = ({ src, dir }: { src: string; dir: 1 | -1 }) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = f / durationInFrames;
  return <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover",
    transform: `scale(${1.05 + p * 0.08}) translateX(${dir * (p - 0.5) * 40}px)` }} />;
};
```
Combine with `TransitionSeries` and `fade()` (video-transitions).

## Core moves
- Zoom 5 to 12 percent over 4 to 6 s. More feels like a cheap template.
- Alternate directions (in, out, pan left, pan right) so consecutive slides do not feel identical.
- Aim the movement at the subject: zoom toward the product or face, not empty sky.
- Cut slide changes on the music beat. At 120 BPM, a beat is 0.5 s, so slide lengths of 4 or 4.5 s align.
- Use high-resolution sources (at least 1.5x the output width) to avoid blur at full zoom.
- Add a subtle vignette and the brand grade for cohesion (video-color-grading-luts).

## Pitfalls
- Portrait photos in a 16:9 slideshow get heavily cropped. Use a blurred background fill or a 9:16 output.
- zoompan default `d=90` and `fps=25` mismatch your target. Always set `d`, `fps` and `s`.
- Mixed image sizes in one ffmpeg batch: normalize first with `scale` and `crop`.
- Text on moving images is hard to read. Put titles on a static overlay layer.

## Done when
- [ ] Motion smooth with no jitter.
- [ ] Each slide moves differently from its neighbors.
- [ ] Slide changes land on beats.
- [ ] Subjects stay in frame during the whole move.
