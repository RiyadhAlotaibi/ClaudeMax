---
id: auto-yt-dlp-owned
title: Downloading owned media with yt-dlp
category: automation
tags: [yt-dlp, video, download, ffmpeg, archive, rights]
summary: Download the user's own uploads or openly licensed videos with yt-dlp, with format selection, archives and rate limits, respecting rights.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Downloading owned media with yt-dlp

**Use when:** the user needs local copies of videos they published themselves, recordings they have rights to, or content under a license that allows downloading (for example Creative Commons).

## Rights check first
- Confirm the content belongs to the user or its license permits downloading. If not, stop.
- For the user's own channel, the platform's own export (YouTube Studio download, Google Takeout) is the first choice.
- Never bypass DRM, paywalls or private-video protections.

## Install
```powershell
winget install yt-dlp.yt-dlp        # (ask first) the package pulls in ffmpeg for merging
```
macOS: `brew install yt-dlp ffmpeg` (ask first). Linux: `pipx install yt-dlp` and the distro `ffmpeg` (ask first).

## Quick start
```bash
yt-dlp -F "URL"                                         # list available formats
yt-dlp -f "bv*[height<=1080]+ba/b[height<=1080]" --merge-output-format mp4 \
  -o "%(upload_date)s_%(title).80B_%(id)s.%(ext)s" "URL"
yt-dlp -x --audio-format m4a "URL"                     # audio only (podcast episodes you host)
yt-dlp --write-subs --sub-langs "ar,en" --skip-download "URL"   # captions only
```

## Archive a whole channel or playlist you own
```bash
yt-dlp --download-archive done.txt --limit-rate 3M --sleep-interval 5 \
  -o "%(playlist_index)03d_%(title).80B.%(ext)s" "PLAYLIST_URL"
```
`--download-archive` skips videos already downloaded, so reruns only fetch new uploads.

## Core moves
- Keep yt-dlp current; sites change often: `yt-dlp -U` for the standalone binary, or `winget upgrade yt-dlp.yt-dlp` (ask first).
- `%(title).80B` trims titles to 80 bytes, avoiding Windows path length errors with long Arabic titles.
- `--embed-metadata --embed-thumbnail` keeps title and cover art in the file.
- Use `--limit-rate` and `--sleep-interval` to be gentle with the host.
- Store a `yt-dlp.conf` in the project with the agreed options instead of long command lines.

## Pitfalls
- Using browser cookies (`--cookies-from-browser`) shares the user's session with the tool. Only for the user's own private uploads, with their explicit approval, and never for content they do not own.
- Missing ffmpeg gives separate video and audio files. Install it or pick a single combined format (`-f b`).
- Downloading third-party content for re-upload violates copyright. Do not help with that.

## Done when
- [ ] The rights basis (own upload or license) was confirmed.
- [ ] Files are named consistently and play correctly.
- [ ] An archive file prevents duplicate downloads on reruns.
