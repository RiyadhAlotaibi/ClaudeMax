---
id: video-export-presets-platforms
title: Export presets per platform
category: video
tags: [export, presets, tiktok, instagram, snapchat, x, youtube, ffmpeg]
summary: Export the right resolution, frame rate, codec, bitrate and loudness for TikTok, Instagram, Snapchat, X and YouTube.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Export presets per platform

**Use when:** delivering final videos to social platforms and you want the best quality after
their re-encode, with no rejected uploads.

## Quick start: Preset table (organic posts, re-check limits before big campaigns)
```text
Platform        Size            FPS     Video                         Audio
TikTok          1080x1920       30/60   H.264 High, 10 to 16 Mbps     AAC 192k, -14 LUFS
IG Reels        1080x1920       30      H.264 High, 10 to 16 Mbps     AAC 192k, -14 LUFS
IG Feed         1080x1350 (4:5) 30      H.264, 8 to 12 Mbps           AAC 192k
Snapchat        1080x1920       30      H.264, 8 to 12 Mbps           AAC 192k
X (Twitter)     1920x1080 or    30/60   H.264 High, 8 to 12 Mbps,     AAC 128 to 192k
                1080x1920               under 512 MB
YouTube 1080p   1920x1080       30/60   H.264, 8 / 12 Mbps (30/60)    AAC 384k stereo
YouTube 4K      3840x2160       30/60   H.264 35 to 45 / 53 to 68 Mbps AAC 384k
YouTube Shorts  1080x1920       30/60   same as 1080p                 AAC 384k
```

## ffmpeg presets
```bash
# Vertical social (TikTok, Reels, Snapchat, Shorts)
ffmpeg -i master.mov -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p" \
  -c:v libx264 -preset slow -profile:v high -crf 17 -maxrate 16M -bufsize 32M -g 60 \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart vertical.mp4

# Instagram feed 4:5
ffmpeg -i master.mov -vf "scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,format=yuv420p" \
  -c:v libx264 -preset slow -crf 18 -maxrate 12M -bufsize 24M -c:a aac -b:a 192k -movflags +faststart feed45.mp4

# YouTube 1080p60
ffmpeg -i master.mov -c:v libx264 -preset slow -crf 16 -maxrate 14M -bufsize 28M -g 30 -bf 2 -pix_fmt yuv420p \
  -c:a aac -b:a 384k -ar 48000 -movflags +faststart youtube.mp4
```
Remotion: `npx remotion render Reel out/reel.mp4 --codec=h264 --crf=17 --audio-bitrate=192k`.

## Core moves
- Upload above the platform's own encode quality. CRF 16 to 18 H.264 gives their transcoder clean input.
- YouTube allocates better codecs (VP9, AV1) to higher upload resolutions. Uploading 1080p content as 1440p can improve perceived quality.
- Keyframe interval about 2 s (`-g 60` at 30 fps) helps platforms process and seek.
- `+faststart` is required for quick web playback and some upload validators.
- Keep a naming scheme: `<project>_<platform>_<ratio>_<version>.mp4` (oud_tiktok_916_v3.mp4).
- Ads managers sometimes have stricter specs than organic posts. Check the ad spec page per campaign.
- Normalize loudness last (video-loudness-normalization).

## Pitfalls
- 4:3 or odd sizes get letterboxed or cropped by the app. Export the exact target size.
- 10-bit or HDR uploads to platforms that do not support them look washed out. Export 8-bit SDR yuv420p unless you target HDR.
- 25 fps sources converted to 30 fps judder. Keep native frame rate when possible.
- Files over platform limits fail late in upload. Check size and duration before uploading.

## Done when
- [ ] One export per platform at its exact size.
- [ ] Files named with platform and ratio.
- [ ] Verified with ffprobe (size, fps, codec, faststart).
- [ ] Test upload in draft mode looks sharp on a phone.
