---
id: video-color-grading-luts
title: Color grading and LUTs
category: video
tags: [color, grading, lut, cube, ffmpeg, look]
summary: Correct and grade footage, build and apply .cube LUTs, and match brand looks with ffmpeg, Resolve and Remotion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Color grading and LUTs

**Use when:** footage looks flat, mismatched between cameras, or off-brand, and needs a consistent
look (warm gold luxury, clean white shop, moody noir).

## Quick start: ffmpeg
```bash
# Apply a 3D LUT
ffmpeg -i log.mp4 -vf "lut3d=file=luts/warm_gold.cube:interp=tetrahedral" -c:v libx264 -crf 18 -c:a copy graded.mp4

# Quick correction without a LUT
ffmpeg -i in.mp4 -vf "eq=contrast=1.06:brightness=0.01:saturation=1.08:gamma=0.98,\
colorbalance=rs=0.04:gs=0.01:bs=-0.04:rh=0.03:bh=-0.03,\
curves=master='0/0.02 0.25/0.22 0.75/0.80 1/0.98'" graded.mp4

# Generate a starter LUT from an ffmpeg filter chain: render a HALD CLUT, grade it, convert
ffmpeg -f lavfi -i haldclutsrc=8 -frames:v 1 hald.png
ffmpeg -i hald.png -vf "eq=saturation=1.1,colorbalance=rh=0.05:bh=-0.05" hald_graded.png
ffmpeg -i in.mp4 -i hald_graded.png -filter_complex "[0][1]haldclut" out.mp4
```

## Grade order (node or filter order)
```text
1 Input transform (log to Rec.709 via camera LUT)
2 Exposure and white balance
3 Contrast and curves
4 Saturation
5 Secondary fixes (skin, sky, product color)
6 Creative look LUT at 50 to 80 percent opacity
7 Output: Rec.709 gamma 2.4 for SDR web
```

## Core moves
- Correct first, then grade. A creative LUT on uncorrected footage amplifies problems.
- Use the camera maker's technical LUT for log footage (S-Log3, V-Log, Apple Log) before any creative LUT.
- Use scopes: waveform for exposure (skin around 60 to 70 IRE), vectorscope for skin tone along the skin line.
- Brand looks: gold luxury = warm highlights, slightly lifted blacks, rich yellows. Shop white = neutral, bright, soft contrast. Noir = cool shadows, deep blacks, gold kept saturated.
- Keep product colors accurate. Grade around them with qualifiers so the abaya or perfume matches the real item.
- In Remotion, apply light grading with CSS filters on `<OffthreadVideo style={{ filter: "contrast(1.05) saturate(1.08)" }}>`.
- Match shots from different cameras before applying the look.

## Pitfalls
- Applying a LUT built for log footage to normal Rec.709 video gives crushed, oversaturated results.
- Over-orange skin from heavy teal-orange looks. Check skin on the vectorscope.
- Grading on an uncalibrated laptop screen in a bright room misjudges contrast. Check on a phone too, where most viewers watch.
- 8-bit H.264 sources band when pushed hard. Grade gently or shoot 10-bit.

## Done when
- [ ] Shots match each other in exposure and white balance.
- [ ] Skin tones natural and product colors accurate.
- [ ] Look consistent with the brand theme.
- [ ] Checked on a phone screen.
