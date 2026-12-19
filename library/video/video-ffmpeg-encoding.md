---
id: video-ffmpeg-encoding
title: Encoding H.264, H.265 and AV1
category: video
tags: [ffmpeg, encoding, h264, hevc, av1, crf, nvenc]
summary: Pick codecs, CRF values, presets and hardware encoders for H.264, H.265 and AV1 to balance quality, size and compatibility.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Encoding H.264, H.265 and AV1

**Use when:** exporting final deliverables, shrinking files for upload, or choosing a codec for web,
social or archive.

## Quick start: Commands
```bash
# H.264: universal delivery
ffmpeg -i master.mov -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart out_h264.mp4

# H.265/HEVC: about 30 to 40 percent smaller at the same quality, Apple-friendly tag
ffmpeg -i master.mov -c:v libx265 -preset medium -crf 22 -tag:v hvc1 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart out_hevc.mp4

# AV1 (SVT-AV1): smallest files, slower encode, modern browsers
ffmpeg -i master.mov -c:v libsvtav1 -preset 6 -crf 32 -g 240 -pix_fmt yuv420p10le \
  -c:a libopus -b:a 128k out_av1.webm

# NVIDIA hardware (fast, slightly larger files)
ffmpeg -hwaccel cuda -i master.mov -c:v h264_nvenc -preset p6 -rc vbr -cq 19 -b:v 0 -c:a aac -b:a 192k out_nvenc.mp4
# Apple Silicon
ffmpeg -i master.mov -c:v hevc_videotoolbox -q:v 65 -tag:v hvc1 out_vt.mp4
```

## CRF guide
```text
Codec      Visually lossless   High quality web   Small preview
x264       16 to 18            20 to 23           26 to 28
x265       18 to 20            22 to 26           28 to 30
SVT-AV1    24 to 28            30 to 35           38 to 42
```
Lower CRF = higher quality and bigger file. Plus or minus 6 CRF roughly halves or doubles size in x264.

## Core moves
- Social platforms re-encode everything. Upload high quality H.264 (CRF 16 to 18) so their transcode starts from a clean source.
- Presets trade time for size: `slow` is about 5 to 10 percent smaller than `medium` at the same quality. `veryslow` rarely pays off.
- `-pix_fmt yuv420p` for maximum compatibility. 10-bit (`yuv420p10le`) reduces banding in gradients for HEVC and AV1.
- Bitrate targets instead of CRF when a platform has a cap: `-b:v 8M -maxrate 10M -bufsize 16M` (two-pass for best results).
- Masters and intermediates: ProRes 422 HQ (`-c:v prores_ks -profile:v 3`) or DNxHR HQ, never re-edit a lossy H.264 repeatedly.
- Audio: AAC 192 kbps stereo at 48 kHz for delivery, Opus 128 kbps in WebM.
- Check quality numerically: `ffmpeg -i out.mp4 -i master.mov -lavfi libvmaf -f null -` (VMAF 93 plus is excellent).

## Pitfalls
- HEVC without `-tag:v hvc1` will not play in QuickTime or Safari.
- Dark gradients (luxury noir themes) band at high CRF in 8-bit. Use 10-bit or lower CRF.
- NVENC files at the same visual quality are larger than x264 slow. Use it for speed, not archive.
- AV1 is not accepted by every upload pipeline. Deliver H.264 unless the platform asks for AV1.

## Done when
- [ ] Codec chosen for the destination (compatibility first).
- [ ] CRF or bitrate within the recommended range.
- [ ] Plays in Safari, Chrome and on iOS and Android.
- [ ] Gradients free of visible banding.
