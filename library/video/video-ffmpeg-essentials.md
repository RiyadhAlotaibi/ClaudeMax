---
id: video-ffmpeg-essentials
title: ffmpeg essentials
category: video
tags: [ffmpeg, cut, trim, concat, scale, crop, cli]
summary: Cut, trim, concatenate, scale, crop, rotate, extract audio and inspect video files with ffmpeg and ffprobe commands.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ffmpeg essentials

**Use when:** any quick video operation: trimming a clip, joining parts, resizing, cropping to
vertical or pulling audio, without opening an editor.

## Quick start: Install
```bash
winget install Gyan.FFmpeg      # Windows (ask first)
brew install ffmpeg             # macOS (ask first)
sudo apt install ffmpeg         # Debian or Ubuntu (ask first)
```

## Commands
```bash
# Inspect
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact in.mp4

# Cut fast (no re-encode, snaps to keyframes)
ffmpeg -ss 00:00:05 -to 00:00:15 -i in.mp4 -c copy -avoid_negative_ts make_zero clip.mp4
# Cut frame-accurate (re-encode)
ffmpeg -ss 00:00:05.200 -i in.mp4 -t 10 -c:v libx264 -crf 18 -preset fast -c:a aac clip.mp4

# Concatenate same-codec files
printf "file 'a.mp4'\nfile 'b.mp4'\nfile 'c.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4
# Concatenate different files (re-encode)
ffmpeg -i a.mp4 -i b.mov -filter_complex "[0:v]scale=1920:1080,setsar=1[v0];[1:v]scale=1920:1080,setsar=1[v1];[v0][0:a][v1][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" joined.mp4

# Scale (keep aspect, even height)
ffmpeg -i in.mp4 -vf "scale=1280:-2" -c:a copy small.mp4
# Center crop 16:9 to 9:16
ffmpeg -i in.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:a copy vertical.mp4
# Rotate 90 clockwise
ffmpeg -i in.mp4 -vf "transpose=1" rotated.mp4
# Change speed 2x (video and audio)
ffmpeg -i in.mp4 -filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2.0[a]" -map "[v]" -map "[a]" fast.mp4
# Extract audio, remove audio
ffmpeg -i in.mp4 -vn -c:a copy audio.m4a
ffmpeg -i in.mp4 -an -c:v copy silent.mp4
# Still frame
ffmpeg -ss 00:00:12 -i in.mp4 -frames:v 1 -q:v 2 frame.jpg
```

## Core moves
- `-ss` before `-i` seeks fast. With `-c copy` the cut starts at the previous keyframe, so it may start a bit early.
- `-2` in scale keeps dimensions even, which H.264 with yuv420p requires.
- `-c copy` is lossless and instant when no filter is used. Any `-vf` forces a re-encode.
- `-map` chooses streams explicitly: `-map 0:v:0 -map 1:a:0` takes video from file 1 and audio from file 2.
- `-movflags +faststart` moves metadata to the front for web playback.
- Batch: `for f in *.mov; do ffmpeg -i "$f" -c:v libx264 -crf 20 "${f%.mov}.mp4"; done`.

## Pitfalls
- Concat demuxer with mismatched codecs, sizes or frame rates produces broken output. Re-encode with the concat filter.
- Output file names that already exist prompt for overwrite. Add `-y` only when you mean it, `-n` to never overwrite.
- Phone videos with rotation metadata may appear sideways after filters. Check `ffprobe` side data.
- Variable frame rate screen recordings desync audio after edits. Convert with `-fps_mode cfr -r 30`.

## Done when
- [ ] Output plays in a browser and on a phone.
- [ ] Duration and resolution confirmed with ffprobe.
- [ ] Audio stays in sync to the end.
- [ ] Originals kept untouched.
