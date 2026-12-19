---
id: video-voiceover-tts
title: Voiceover workflow and TTS
category: video
tags: [voiceover, tts, elevenlabs, arabic, narration, timestamps]
summary: Produce human or AI voiceovers in Arabic and English with ElevenLabs TTS, timestamps for captions and clean processing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Voiceover workflow and TTS

**Use when:** a video needs narration, either recorded by a person or generated with text to
speech, in Arabic, English or both.

## Quick start: ElevenLabs TTS with word timestamps
```bash
# Key in an environment variable, never in code: export ELEVENLABS_API_KEY=...
curl -s "https://api.elevenlabs.io/v1/text-to-speech/$VOICE_ID/with-timestamps?output_format=mp3_44100_128" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \
  -d '{"text":"هلا والله، معك رياض الذكي. اليوم نبني متجرك في دقائق.",
       "model_id":"eleven_multilingual_v2",
       "voice_settings":{"stability":0.5,"similarity_boost":0.75,"style":0.2}}' > vo.json
```
```js
// vo.json has audio_base64 plus alignment { characters, character_start_times_seconds, character_end_times_seconds }
import fs from "node:fs";
const r = JSON.parse(fs.readFileSync("vo.json", "utf8"));
fs.writeFileSync("public/vo.mp3", Buffer.from(r.audio_base64, "base64"));
// Group characters into words for kinetic type and captions
const words = []; let cur = null;
r.alignment.characters.forEach((ch, i) => {
  if (ch === " ") { if (cur) words.push(cur); cur = null; return; }
  cur ??= { text: "", start: r.alignment.character_start_times_seconds[i] };
  cur.text += ch; cur.end = r.alignment.character_end_times_seconds[i];
});
if (cur) words.push(cur);
fs.writeFileSync("public/words.json", JSON.stringify(words));
```

## Human recording checklist
```text
Room        small, soft furnishings, no echo (closet of clothes works)
Mic         15 to 20 cm, pop filter, 48 kHz 24-bit WAV
Levels      peaks around -12 to -6 dBFS
Takes       3 takes per paragraph, slate each file (vo_p2_t3.wav)
Processing  high-pass 80 Hz > noise reduction > EQ > compressor 3:1 > de-esser > limiter -1 dB
```

## Core moves
- Write for the ear: short sentences, one idea each. Read the script aloud before recording or generating.
- Arabic TTS: add tashkeel on ambiguous words and write numbers as words (خمسين ريال) to control pronunciation.
- Use the same voice ID and settings across a series. Save them in the project config.
- Lower `stability` (0.3 to 0.45) for expressive ads, higher (0.6 to 0.8) for calm explainers.
- Generate paragraph by paragraph so you can regenerate one line without redoing everything.
- Word timestamps drive kinetic typography and captions (video-kinetic-typography, video-captions-subtitles).
- Normalize the voice to around -16 LUFS before mixing, final mix to -14 LUFS.

## Pitfalls
- Cloning a real person's voice without explicit written consent. Never do it, and follow the provider's voice cloning rules.
- Disclose AI voices where the platform or local regulation requires it.
- API keys pasted into scripts or committed. Keep them in environment variables.
- Pronunciation of brand names (ClaudeMax, Salla) varies. Use a pronunciation dictionary or phonetic spelling.

## Done when
- [ ] Script read aloud and timed to the target length.
- [ ] Voice settings saved for reuse.
- [ ] Word timestamps exported for captions.
- [ ] Consent documented for any cloned or real voice.
