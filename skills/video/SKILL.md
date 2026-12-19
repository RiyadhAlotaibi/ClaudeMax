---
name: video
description: Make attractive videos with code - promos, product reels, social stories, animated Arabic and English titles, kinetic typography, logo reveals, slideshows, captions and voice-over - with Remotion (React) or FFmpeg, in the ClaudeMax themes and fonts, rendered to MP4. Use when the user wants a video, فيديو, reel, ريلز, intro, ad video, motion graphic, or captions.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Video

## Pick the tool

- Remotion (React, renders frames with Chrome, outputs MP4): designed motion graphics, promos, text animation, data videos. Starter: `templates/remotion/` in this skill.
- FFmpeg: cutting, joining, resizing, adding music, burning captions, slideshows from images, converting formats. Fast and needs no code project.
- Both together: render scenes in Remotion, assemble and add audio with FFmpeg.

## Remotion starter

```bash
cp -r "<skill-dir>/templates/remotion" my-video && cd my-video
npm install                      # (ask first) downloads Remotion and a headless browser
npx remotion studio              # live preview in the browser
npx remotion render Promo out/promo.mp4
npx remotion render Promo out/story.mp4 --props='{"format":"story"}'
```

The template has a 15 second promo at 30 fps in three formats (16:9, 1:1, 9:16) with: a drifting gradient mesh, a moving wave, words that rise in one by one (Arabic safe: by word, never by letter), a gold shimmer title, feature cards that spring in, and a closing call to action. Change the text, theme and colors through props in `src/Root.tsx`.

## Making it attractive

1. Hook in the first second: movement and the main promise immediately.
2. One idea per scene, 2 to 4 seconds each; cut on the beat of the music.
3. Big type, high contrast, safe margins (stories: keep 250 px clear at top and bottom).
4. Ease everything (`spring` or `interpolate` with `Easing.bezier(.16,1,.3,1)`), never linear.
5. Brand colors from `palettes.json`, fonts loaded with `@remotion/google-fonts` or a local file.
6. Captions on by default: most people watch muted.
7. End with the logo and one action.

## FFmpeg recipes

```bash
ffmpeg -i in.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -c:a copy story.mp4
ffmpeg -i video.mp4 -i music.mp3 -map 0:v -map 1:a -shortest -c:v copy -af "afade=t=out:st=13:d=2" out.mp4
ffmpeg -i in.mp4 -vf "subtitles=subs.srt:force_style='FontName=IBM Plex Sans Arabic,FontSize=22'" out.mp4
ffmpeg -framerate 1/3 -pattern_type glob -i "img/*.jpg" -vf "zoompan=z='min(zoom+0.0015,1.2)':d=90:s=1080x1080,fps=30" -c:v libx264 -pix_fmt yuv420p slides.mp4
ffmpeg -i in.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart web.mp4
```

Install FFmpeg with `winget install Gyan.FFmpeg` (ask first).

## Voice and captions

A voice-over can come from a text-to-speech tool if one is connected; captions from Whisper (`@remotion/install-whisper-cpp` or `whisper` CLI). Ask before sending audio to an online service.

Always render a short test first, watch a few frames (export stills with `npx remotion still`), then render the full video and give the file path.

Library: `node <plugin-root>/scripts/library.mjs list video` and `list animation`.
