---
id: type-arabic-shaping-rendering
title: Arabic text shaping in canvas, ffmpeg and PIL
category: typography
tags: [arabic, shaping, harfbuzz, raqm, arabic-reshaper, python-bidi, ffmpeg, canvas]
summary: Render connected, right-to-left Arabic correctly in images and video with HarfBuzz-based tools or the reshaper and bidi fallback.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic text shaping in canvas, ffmpeg and PIL

**Use when:** Arabic appears as separated, reversed letters in generated images, thumbnails, videos or canvas graphics.

## Why it breaks
Arabic needs two steps: shaping (choosing joined letter forms and ligatures, done by HarfBuzz) and bidi reordering (right-to-left display order, done by FriBidi or the Unicode Bidi Algorithm). Tools without both show "ا ل ع ر ب ي ة" backwards and disconnected.

## Quick start: PIL (Pillow)
```python
from PIL import Image, ImageDraw, ImageFont, features
text = "ياهلا والله، معاك رياض الذكي"
img = Image.new("RGB", (1080, 300), "#0F1311"); d = ImageDraw.Draw(img)
if features.check("raqm"):                          # HarfBuzz + FriBidi available
    f = ImageFont.truetype("IBMPlexSansArabic-Bold.ttf", 64, layout_engine=ImageFont.Layout.RAQM)
    d.text((1040, 150), text, font=f, fill="#C8F58A", anchor="rm", direction="rtl", language="ar")
else:                                               # fallback (ask first: pip install arabic-reshaper python-bidi)
    import arabic_reshaper
    from bidi.algorithm import get_display
    f = ImageFont.truetype("IBMPlexSansArabic-Bold.ttf", 64)
    d.text((1040, 150), get_display(arabic_reshaper.reshape(text)), font=f, fill="#C8F58A", anchor="rm")
img.save("ar.png")
```
On Windows, raqm often reports False until a FriBiDi DLL is available; the fallback handles basic text but not advanced ligatures or harakat placement as well.

## ffmpeg
```bash
ffmpeg -buildconf | grep -Eo "libharfbuzz|libfribidi|libfreetype"   # need all three
ffmpeg -i in.mp4 -vf "drawtext=fontfile='C\:/fonts/IBMPlexSansArabic-Bold.ttf':textfile=title.txt:fontsize=72:fontcolor=white:x=(w-text_w)/2:y=h*0.12" -c:a copy out.mp4
```

## Browser canvas
```js
await document.fonts.load('700 64px "IBM Plex Sans Arabic"');
ctx.font = '700 64px "IBM Plex Sans Arabic"';
ctx.direction = "rtl"; ctx.textAlign = "right"; ctx.letterSpacing = "0px";
ctx.fillText("رمضان كريم", canvas.width - 40, 120);
```

## Core moves
- Prefer real shaping engines (HarfBuzz via Pillow raqm, FFmpeg 6.1+ drawtext, libass, browsers) over the reshaper fallback.
- In ffmpeg, put Arabic in a UTF-8 `textfile` to avoid shell quoting, and escape the Windows drive colon (`C\:/...`).
- Subtitles burned with `subtitles=ar.srt` go through libass, which shapes Arabic correctly.
- Always load the exact font file you want; fallback fonts in image tools may lack Arabic glyphs and draw boxes.
- Keep letter spacing at 0 for Arabic in every tool; spacing breaks joins.

## Pitfalls
- Reshaping text and then also passing it to a shaping engine, so it reverses twice. Fix: use one path only.
- Mixed Arabic and English lines with wrong order in the fallback. Fix: `get_display` handles bidi; test mixed strings.
- Canvas drawing before the font loads. Fix: await `document.fonts.load`.

## Done when
- [ ] Letters join and read right-to-left in the output.
- [ ] Mixed Arabic, English and numbers display in correct order.
- [ ] Tool capability checked (raqm, harfbuzz) before rendering.
