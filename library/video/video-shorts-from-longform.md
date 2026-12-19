---
id: video-shorts-from-longform
title: Shorts from long-form video
category: video
tags: [repurpose, shorts, clips, podcast, reframe, scene-detect]
summary: Cut long videos and podcasts into vertical shorts: find moments, reframe 16:9 to 9:16, add captions and batch export.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Shorts from long-form video

**Use when:** a webinar, podcast, livestream or YouTube video should be repurposed into many 15
to 60 second vertical clips.

## Quick start: Find candidate moments
```bash
# Transcript with timestamps (see video-captions-subtitles)
whisper episode.mp4 --model medium --language ar --output_format srt
# Scene changes (useful for edited content)
ffmpeg -i episode.mp4 -vf "select='gt(scene,0.4)',showinfo" -f null - 2>&1 | grep -oE "pts_time:[0-9.]+"
# Loud moments (laughter, emphasis): momentary loudness per 0.1 s
ffmpeg -i episode.mp4 -af ebur128 -f null - 2>&1 | grep -E "M: *-[0-9]" | head
```
Then ask Claude to read the SRT and pick 5 to 10 self-contained moments with a strong first line,
returning `start`, `end`, a hook title and a reason for each.

## Cut and reframe
```bash
# Center crop to 9:16 (speaker centered)
ffmpeg -ss 00:12:04.5 -to 00:12:48 -i episode.mp4 -vf "crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=1080:1920" \
  -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k clip01.mp4
# Speaker on the left third: shift the crop x
ffmpeg -ss 00:20:10 -to 00:20:55 -i episode.mp4 -vf "crop=ih*9/16:ih:iw*0.12:0,scale=1080:1920" clip02.mp4
# Two speakers stacked (top: left person, bottom: right person)
ffmpeg -ss 00:31:00 -to 00:31:40 -i episode.mp4 -filter_complex \
 "[0:v]crop=iw/2:ih:0:0,scale=1080:960[a];[0:v]crop=iw/2:ih:iw/2:0,scale=1080:960[b];[a][b]vstack[v]" \
 -map "[v]" -map 0:a clip03.mp4
```

## Batch from a list
```bash
# clips.csv: name,start,end,x_ratio
tail -n +2 clips.csv | while IFS=, read -r name start end xr; do
  ffmpeg -nostdin -y -ss "$start" -to "$end" -i episode.mp4 \
    -vf "crop=ih*9/16:ih:(iw-ih*9/16)*$xr:0,scale=1080:1920" -c:v libx264 -crf 18 -c:a aac "shorts/$name.mp4"
done
```

## Core moves
- A good clip stands alone: no "as I said earlier", a clear first sentence, a payoff before 60 s.
- Start on the strongest line, even mid-thought. Cut the setup and add context with an on-screen hook title.
- Reframe per speaker: track faces with DaVinci Smart Reframe, Premiere Auto Reframe, or OpenCV face detection driving `x_ratio`.
- Add animated captions, a progress bar and the hook title in the top safe area (video-vertical-safe-zones).
- Normalize audio per clip to -14 LUFS, cuts from long recordings vary in level.
- Publish with a link to the full episode (YouTube Shorts related video, pinned comment).

## Pitfalls
- `-nostdin` is required inside shell loops, or ffmpeg swallows the rest of the list.
- Fixed center crops cut off speakers who move. Check every clip or use face tracking.
- Clips that start mid-word sound broken. Pad 0.2 s before the first word.
- Reposting the same clip on many accounts can trigger duplicate-content limits. Vary hooks and edits.

## Done when
- [ ] Each clip makes sense without the full episode.
- [ ] Speakers stay in frame for the whole clip.
- [ ] Captions, hook title and safe zones applied.
- [ ] Clips linked back to the original video.
