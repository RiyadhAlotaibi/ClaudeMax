---
id: brand-snap-tiktok-ads
title: Ad creatives for Snapchat and TikTok
category: brand-design
tags: [ads, snapchat, tiktok, video, hook, ugc, saudi]
summary: Produce vertical Snapchat and TikTok ad creatives with a 2-second hook, safe zones, captions and A/B variants.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Ad creatives for Snapchat and TikTok

**Use when:** making paid vertical video or image ads, especially for Saudi and Gulf audiences where Snapchat and TikTok are major channels.

## Specs
| | Snapchat Single Image/Video | TikTok In-Feed |
| --- | --- | --- |
| Size | 1080 x 1920, 9:16 | 1080 x 1920, 9:16 |
| Length | 3 to 180 s (best 6 to 15 s) | 5 to 60 s (best 9 to 21 s) |
| Safe zone | keep 150 px clear top and bottom | keep about 130 px top, 370 px bottom, 140 px right clear |
| Sound | on by default for most users | sound-on platform, use trending or original audio |

Check the platform's current ad specs page before launch; limits change.

## Quick start
```bash
# Burn readable captions and fit to 9:16 (input any size)
ffmpeg -i raw.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,subtitles=ar.srt:force_style='FontName=IBM Plex Sans Arabic,FontSize=14,Outline=2,MarginV=420'" -c:v libx264 -crf 20 -c:a aac -b:a 160k ad.mp4
```

## Core moves
- Hook in the first 2 seconds: a face, a result, a bold question or the product in motion.
- Native look beats polished TV style: shot on phone, real person, Saudi dialect voiceover.
- Captions always on; 60 to 80 percent of the frame width, high contrast, placed above the bottom safe zone.
- Show the offer and price by second 5, logo small, CTA at the end ("اطلب الحين", "حمّل التطبيق").
- Make 3 to 5 variants per concept: change hook, first frame and CTA; let data pick the winner after about 1000 impressions each.
- Export H.264, 30 fps, AAC, under the platform's size cap.

## Pitfalls
- Text under the TikTok caption or button column. Fix: overlay the safe-zone guide.
- Logo intro of 3 seconds. Fix: start with the hook, logo later.
- Music you have no rights to in ads. Fix: use the platform's commercial music library or licensed tracks.

## Done when
- [ ] 1080 x 1920 exports with captions inside safe zones.
- [ ] Hook visible in the first 2 seconds.
- [ ] At least 3 variants prepared for testing.
