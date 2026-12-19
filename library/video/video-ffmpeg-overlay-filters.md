---
id: video-ffmpeg-overlay-filters
title: ffmpeg overlay and compositing filters
category: video
tags: [ffmpeg, overlay, watermark, filter-complex, picture-in-picture, chroma-key]
summary: Composite watermarks, logos, picture-in-picture, green screen and backgrounds with ffmpeg filter_complex graphs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ffmpeg overlay and compositing filters

**Use when:** adding a logo watermark, picture-in-picture webcam, green screen key, animated PNG
overlay or background plate in batch, without an editor.

## Quick start: Commands
```bash
# Logo watermark, top-right, 24 px margin, 80% opacity, scaled to 12% of width
ffmpeg -i in.mp4 -i logo.png -filter_complex \
 "[1]format=rgba,colorchannelmixer=aa=0.8[lg];[lg][0]scale2ref=w=iw*0.12:h=ow/mdar[lg2][v];[v][lg2]overlay=W-w-24:24" \
 -c:a copy watermarked.mp4

# Watermark only between 2s and 8s, fading
ffmpeg -i in.mp4 -loop 1 -i logo.png -filter_complex \
 "[1]format=rgba,fade=in:st=2:d=0.5:alpha=1,fade=out:st=7.5:d=0.5:alpha=1[l];[0][l]overlay=24:24:shortest=1:enable='between(t,2,8)'" out.mp4

# Picture-in-picture webcam, rounded look via scale, bottom-left
ffmpeg -i screen.mp4 -i cam.mp4 -filter_complex \
 "[1]scale=420:-2[c];[0][c]overlay=40:H-h-40" -c:v libx264 -crf 20 pip.mp4

# Green screen key over a background
ffmpeg -i bg.mp4 -i talent_green.mp4 -filter_complex \
 "[1]chromakey=0x00FF00:0.12:0.08,despill=type=green[k];[0][k]overlay=(W-w)/2:H-h" -shortest keyed.mp4

# Transparent video overlay (ProRes 4444 or WebM alpha) on footage
ffmpeg -i footage.mp4 -c:v libvpx-vp9 -i lower_third.webm -filter_complex "[0][1]overlay=0:0:format=auto" out.mp4

# Pad to a branded background (fit 16:9 into 1:1)
ffmpeg -i in.mp4 -vf "scale=1080:-2,pad=1080:1080:(ow-iw)/2:(oh-ih)/2:color=0x0F1311" square.mp4
```

## Core moves
- `filter_complex` labels: `[0]` is input 0, `[0:v]` its video, `[name]` an intermediate. Chain with commas, separate graphs with semicolons.
- Overlay coordinates: `W,H` are the base size, `w,h` the overlay size. `W-w-24` means 24 px from the right.
- `enable='between(t,2,8)'` turns any filter on for a time range.
- `scale2ref` sizes the logo relative to the video so one command works for every resolution.
- Decode alpha WebM with `-c:v libvpx-vp9` placed before its `-i`, otherwise alpha is dropped.
- For RTL brands, place the watermark top-left (`overlay=24:24`) so it does not collide with Arabic captions starting on the right.

## Pitfalls
- A looped still image (`-loop 1`) never ends. Add `shortest=1` to overlay or `-shortest`.
- Overlaying a PNG without `format=rgba` can lose transparency.
- Chroma key thresholds are footage dependent. Tune `similarity` (0.08 to 0.2) and `blend` while previewing with `ffplay`.
- Text overlays belong in `drawtext` or `subtitles` filters (see video-ffmpeg-drawtext-arabic), not in PNGs, when content changes per video.

## Done when
- [ ] Overlay is positioned correctly at all target resolutions.
- [ ] Transparency preserved.
- [ ] Output length matches the main video.
- [ ] Watermark does not cover captions or platform UI.
