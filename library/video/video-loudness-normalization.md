---
id: video-loudness-normalization
title: Loudness normalization (-14 LUFS)
category: video
tags: [audio, loudness, lufs, loudnorm, ebu-r128, true-peak]
summary: Measure and normalize audio to -14 LUFS integrated with -1 dBTP true peak using two-pass ffmpeg loudnorm.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Loudness normalization (-14 LUFS)

**Use when:** delivering any video or audio for YouTube, TikTok, Instagram, Spotify or ads so it
is neither quieter nor distorted compared to other content.

## Quick start: Targets
```text
Destination                    Integrated     True peak
YouTube, TikTok, Instagram     -14 LUFS       -1 dBTP
Spotify, Apple podcasts        -14 / -16      -1 dBTP
Broadcast TV (EBU R128)        -23 LUFS       -1 dBTP
Cinema-style trailers online   -14 LUFS       -1 dBTP
```

## Two-pass ffmpeg loudnorm
```bash
# Pass 1: measure
ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | tail -n 12
# Copy measured values from the JSON into pass 2
ffmpeg -i in.mp4 -af "loudnorm=I=-14:TP=-1:LRA=11:\
measured_I=-19.6:measured_TP=-3.2:measured_LRA=7.4:measured_thresh=-30.1:offset=0.4:linear=true" \
  -ar 48000 -c:v copy -c:a aac -b:a 192k out.mp4

# Quick check of the result
ffmpeg -i out.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A 12 Summary
```

## Core moves
- Integrated LUFS measures the whole program. Short-term and momentary help find loud sections.
- Two-pass with `linear=true` applies one gain change and keeps dynamics. Single-pass uses dynamic mode and can pump.
- Platforms turn loud content down but rarely turn quiet content up. Under -14 sounds weak next to other videos.
- True peak -1 dBTP prevents clipping after the platform transcodes to AAC or Opus.
- Normalize after the mix and ducking, as the last audio step.
- `-ar 48000` after loudnorm because the filter upsamples internally to 192 kHz.
- Batch a folder with `ffmpeg-normalize` (Python): `ffmpeg-normalize *.mp4 -t -14 -tp -1 -c:a aac -b:a 192k -ext mp4` (pip install ffmpeg-normalize, ask first).

## Pitfalls
- Normalizing each clip separately and then joining gives uneven loudness. Normalize the final export.
- Voice-only content at -14 may sound harsh. Compress gently first (ratio 2 to 3:1) for an even voice.
- Forgetting to copy measured values (using pass 1 defaults) yields a dynamic, pumpy result.
- `-c:a copy` with loudnorm is impossible. Audio must be re-encoded.

## Done when
- [ ] Integrated loudness within plus or minus 1 LU of the target.
- [ ] True peak at or under -1 dBTP.
- [ ] Measured on the final file, not the timeline.
- [ ] No audible pumping or clipping.
