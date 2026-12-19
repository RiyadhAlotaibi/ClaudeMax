---
id: video-arabic-burned-subtitles
title: Burned-in Arabic subtitles
category: video
tags: [subtitles, arabic, ffmpeg, libass, ass, rtl, hardsub]
summary: Burn correctly shaped right-to-left Arabic subtitles into video with ffmpeg, libass styles and custom fonts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Burned-in Arabic subtitles

**Use when:** Arabic captions must be part of the pixels (Snapchat, TikTok, WhatsApp shares, ads)
and must render with connected letters and correct RTL order.

## Quick start
```bash
# Check the build has libass (it shapes Arabic with HarfBuzz and FriBidi)
ffmpeg -hide_banner -buildconf | grep -E "libass|harfbuzz|fribidi"

ffmpeg -i in.mp4 -vf "subtitles=ar.srt:fontsdir=./fonts:force_style='FontName=IBM Plex Sans Arabic,FontSize=20,Bold=1,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=2,Shadow=0,Alignment=2,MarginV=70'" \
  -c:v libx264 -crf 18 -preset slow -c:a copy out_ar.mp4
```
Windows paths inside the filter need escaping: `subtitles='C\:/work/ar.srt'`.

## Styled ASS file (full control)
```text
[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: AR,IBM Plex Sans Arabic,74,&H00FFFFFF,&H00000000,&H80000000,1,1,6,0,2,80,80,420,178

[Events]
Format: Layer, Start, End, Style, Text
Dialogue: 0,0:00:00.40,0:00:02.10,AR,هلا والله، معك {\c&H7AD2F3&}رياض الذكي{\c}
```
```bash
ffmpeg -i in.mp4 -vf "ass=ar.ass:fontsdir=./fonts" -c:v libx264 -crf 18 -c:a copy out.mp4
```

## Core moves
- Use `subtitles` or `ass` filters (libass), not `drawtext`, for multi-line Arabic. libass handles shaping and bidi reliably.
- ASS colors are `&HAABBGGRR` (alpha, blue, green, red). Gold #F3D27A becomes `&H007AD2F3`.
- `Encoding` 178 marks Arabic charset in styles. Save SRT and ASS files as UTF-8.
- `fontsdir` points to a folder with the TTF or OTF files so the font is found on any machine.
- `PlayResX/PlayResY` equal to the video size makes FontSize and MarginV map to real pixels.
- Convert SRT to ASS to style it: `ffmpeg -i ar.srt ar.ass`, then edit the Style line.
- Vertical video: MarginV 380 to 450 keeps captions above the TikTok and Reels UI.

## Pitfalls
- Disconnected or reversed letters mean the build lacks HarfBuzz or FriBidi in libass. Install a full build (gyan.dev on Windows, or `brew install ffmpeg` on macOS). (ask first)
- Font name in `force_style` must match the font family name inside the file, not the filename.
- Punctuation at the wrong end of a line means mixed-direction text. Add RLM (U+200F) after trailing Latin words or numbers.
- Re-encoding is required for burn-in. Use CRF 18 to avoid visible quality loss.

## Done when
- [ ] Every line shows connected Arabic letters in RTL order.
- [ ] Font matches the brand (IBM Plex Sans Arabic or the pack font).
- [ ] Captions stay inside the safe zone.
- [ ] Output quality matches the source (CRF 18 or lower).
