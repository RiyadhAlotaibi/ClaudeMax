---
id: video-gif-webp-export
title: GIF and animated WebP export
category: video
tags: [gif, webp, palettegen, ffmpeg, email, readme]
summary: Export small, sharp GIFs and animated WebP or AVIF from video with ffmpeg palettes, dithering and size budgets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GIF and animated WebP export

**Use when:** a clip must play where video cannot (email, GitHub README, chat stickers, docs), or
a lightweight loop is needed.

## Quick start: Commands
```bash
# High-quality GIF in one pass (palette generated from the clip)
ffmpeg -ss 2 -t 4 -i in.mp4 -vf "fps=15,scale=640:-1:flags=lanczos,split[a][b];\
[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" \
-loop 0 out.gif

# Animated WebP (often 50 to 80 percent smaller than GIF)
ffmpeg -ss 2 -t 4 -i in.mp4 -vf "fps=20,scale=640:-1:flags=lanczos" -c:v libwebp -quality 70 \
  -compression_level 6 -loop 0 -an out.webp

# Animated AVIF (smallest, modern browsers)
ffmpeg -i in.mp4 -vf "fps=24,scale=640:-2" -c:v libsvtav1 -crf 35 -an out.avif

# Optional: further shrink a GIF (npm i -g gifsicle, ask first)
gifsicle -O3 --lossy=40 out.gif -o out.min.gif
```

## Size budgets
```text
GitHub README GIF      under 5 MB (10 MB hard limit for images in issues)
Email                  under 1 MB, 600 px wide
Slack or WhatsApp      under 2 to 3 MB
Website hero loop      use MP4 or WebM with <video autoplay muted loop playsinline> instead
```

## Core moves
- Frame rate 10 to 15 for UI demos, 20 to 24 for motion. GIF size grows linearly with frames.
- Width 480 to 800 px. Halving width cuts size about 4x.
- `palettegen` plus `paletteuse` is the biggest quality win over naive GIF export.
- `stats_mode=diff` and `diff_mode=rectangle` optimize for screen recordings where little changes.
- Dither: `bayer` (bayer_scale 3 to 5) for small files, `sierra2_4a` for smoother gradients.
- Trim to the loop: start and end on similar frames so the loop is seamless.
- On websites, prefer `<video autoplay muted loop playsinline>` with MP4. It is 5 to 20x smaller than GIF.

## Pitfalls
- Gradients (gold, mesh backgrounds) band badly in 256-color GIF. Use WebP or video.
- `-loop 0` means infinite. `-loop -1` means no loop for GIF.
- Animated WebP is not supported in some email clients (Outlook). Use GIF for email.
- Long GIFs (over 10 s) bloat quickly. Cut to the essential 3 to 6 s.

## Done when
- [ ] File under the destination budget.
- [ ] Loop is seamless.
- [ ] Text in the clip is readable at the displayed size.
- [ ] Websites use video instead of GIF where possible.
