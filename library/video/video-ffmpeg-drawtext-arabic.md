---
id: video-ffmpeg-drawtext-arabic
title: ffmpeg drawtext with Arabic fonts
category: video
tags: [ffmpeg, drawtext, arabic, rtl, harfbuzz, fribidi, titles]
summary: Draw shaped right-to-left Arabic titles, prices and timers with ffmpeg drawtext, custom fonts, boxes and fades.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ffmpeg drawtext with Arabic fonts

**Use when:** stamping a title, price, name, date or counter on many videos in batch, in Arabic or
English, without a design tool.

## Quick start: Check the build
```bash
ffmpeg -hide_banner -buildconf | grep -E "libfreetype|libharfbuzz|libfribidi"
```
FFmpeg 6.1+ shapes drawtext with HarfBuzz. Older builds need `--enable-libfribidi` and `text_shaping=1`.
Missing either gives disconnected letters in reverse order.

## Commands
```bash
# Put Arabic text in a UTF-8 file to avoid shell and filter escaping problems
printf 'عرض اليوم: خصم ٣٠٪' > title.txt

ffmpeg -i in.mp4 -vf "drawtext=fontfile=fonts/IBMPlexSansArabic-Bold.ttf:textfile=title.txt:\
fontsize=72:fontcolor=0xF3D27A:x=(w-text_w)/2:y=h*0.18:\
box=1:boxcolor=0x0F1311@0.6:boxborderw=28|40:\
alpha='if(lt(t,0.5),0,if(lt(t,1.2),(t-0.5)/0.7,1))'" -c:a copy titled.mp4

# Two lines with different fonts (Arabic name, English role)
ffmpeg -i in.mp4 -vf "\
drawtext=fontfile=fonts/IBMPlexSansArabic-Bold.ttf:text='رياض العتيبي':fontsize=64:fontcolor=white:x=w-text_w-80:y=h-260,\
drawtext=fontfile=fonts/Inter-Medium.ttf:text='Founder, ClaudeMax':fontsize=36:fontcolor=0xC8F58A:x=w-text_w-80:y=h-180" out.mp4

# Countdown timer
ffmpeg -i in.mp4 -vf "drawtext=fontfile=fonts/Inter-Bold.ttf:text='%{eif\:10-t\:d}':fontsize=140:fontcolor=white:x=(w-tw)/2:y=(h-th)/2:enable='lt(t,10)'" timer.mp4
```

## Core moves
- `textfile=` with a UTF-8 file is the reliable way to pass Arabic, colons, quotes and percent signs.
- Right-align Arabic with `x=w-text_w-<margin>`. Center with `x=(w-text_w)/2`.
- `alpha` expressions create fades. `enable='between(t,1,5)'` shows text only in a time range.
- `box=1` with `boxcolor=0x0F1311@0.6` and `boxborderw` adds a readable backdrop pill (rounded corners are not supported, use an overlay PNG for those).
- Use Arabic-Indic digits (٠١٢٣) or Latin digits consistently with the brand. Fonts must contain both.
- For multi-line, styled or animated Arabic captions, prefer the `subtitles`/`ass` filter (video-arabic-burned-subtitles) or Remotion.
- Batch per product: generate `title_<sku>.txt` files from a CSV and loop over them.

## Pitfalls
- Inline `text='...'` with Arabic commas or colons breaks the filter parser. Escape `:` as `\:` or use `textfile`.
- Font files without Arabic glyphs render empty boxes (tofu). Confirm the font covers Arabic and the riyal or percent sign you use.
- Windows paths need forward slashes and escaped drive colons: `fontfile='C\:/Fonts/IBMPlexSansArabic-Bold.ttf'`.
- Mixed Arabic and Latin in one drawtext may reorder numbers. Test, and split into two drawtext calls if needed.

## Done when
- [ ] Arabic letters are connected and read right to left.
- [ ] Text sits inside the safe zone at the target resolution.
- [ ] Fonts loaded from project files, not system defaults.
- [ ] Batch script produces correct text for every item.
