---
id: ai-speech-to-text-whisper
title: Speech to text with Whisper
category: ai-agents
tags: [whisper, asr, transcription, arabic, subtitles, faster-whisper]
summary: Transcribe Arabic and English audio with Whisper or faster-whisper, get timestamps and SRT subtitles, and clean dialect output.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Speech to text with Whisper

**Use when:** you need transcripts or subtitles for voice notes, reels, podcasts, customer calls or meeting recordings.

## Quick start
```bash
pip install faster-whisper          # (ask first)
ffmpeg -i reel.mp4 -ac 1 -ar 16000 audio.wav
```
```python
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cuda", compute_type="float16")   # "int8" on CPU
segs, info = m.transcribe("audio.wav", language="ar", vad_filter=True, beam_size=5)
with open("reel.srt", "w", encoding="utf-8") as f:
    for i, s in enumerate(segs, 1):
        ts = lambda t: f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(t*1000%1000):03}"
        f.write(f"{i}\n{ts(s.start)} --> {ts(s.end)}\n{s.text.strip()}\n\n")
```

## Core moves
- Convert to 16 kHz mono WAV first; it is what the model expects.
- Set `language="ar"` when known; auto-detect can flip to Persian or Urdu on short Gulf clips.
- `vad_filter=True` removes silence and cuts hallucinated text in gaps.
- Model choice: `large-v3` for accuracy, `medium` or `small` for speed on CPU; int8 for CPU.
- Use `initial_prompt` with names and brand terms ("RiyadhShop, عود, دهن العود") to fix spelling.
- Post-process with an LLM for punctuation and dialect cleanup, keeping timestamps.
- Keep subtitle lines under 42 characters and 2 lines.

## Pitfalls
- Hallucinated repeated phrases on music or silence. Use VAD and check the last segments.
- Uploading private calls to a cloud service without consent.
- Mixed Arabic and English (code-switching) mis-transcribed; review those spots.
- Saving SRT without UTF-8; Arabic turns into question marks.

## Done when
- [ ] Transcript word error checked on a 2-minute sample.
- [ ] SRT opens correctly in the video editor with Arabic shaping.
- [ ] Names and brand terms are spelled right.
- [ ] Consent exists for any recorded person.
