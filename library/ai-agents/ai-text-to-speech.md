---
id: ai-text-to-speech
title: Text to speech and Saudi dialect voices
category: ai-agents
tags: [tts, elevenlabs, saudi-dialect, voice, audio, arabic]
summary: Generate natural Arabic and English voiceovers with ElevenLabs or Saudi dialect TTS, with diacritics, pacing and consent rules.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Text to speech and Saudi dialect voices

**Use when:** you need voiceovers for reels and ads, IVR prompts, or spoken replies from a store assistant.

## Quick start
```python
import requests, os
r = requests.post(
    "https://api.elevenlabs.io/v1/text-to-speech/" + VOICE_ID,
    headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"]},
    json={"text": "يا هلا والله! عطورنا الجديدة وصلت، والتوصيل داخل الرياض بيوم واحد.",
          "model_id": "eleven_multilingual_v2",
          "voice_settings": {"stability": 0.45, "similarity_boost": 0.8}},
    timeout=60)
open("vo.mp3", "wb").write(r.content)
```
Check current model IDs in the provider docs; they change.

## Core moves
- Write for the ear: short sentences, numbers as words when ambiguous ("مية وتسعة وتسعين ريال").
- Add tashkeel on words the engine mispronounces; keep the rest plain.
- Saudi dialect: use a model or voice trained on Najdi or Hijazi speech; MSA voices sound formal in ads.
- Stability 0.35 to 0.5 for lively ads, 0.6 to 0.8 for calm narration.
- Generate per sentence for long scripts, then join with 150 to 300 ms pauses in the editor.
- Normalize loudness to about -14 LUFS for social video: `ffmpeg -i vo.mp3 -af loudnorm=I=-14 vo_norm.mp3`.

## Pitfalls
- Cloning a real person's voice without written consent. Do not.
- Brand names read letter by letter. Spell them phonetically in the script.
- Mixing two voices with very different loudness.
- Long single requests that hit length limits or drift in tone.

## Done when
- [ ] A native speaker approved pronunciation and dialect.
- [ ] Loudness is normalized for the target platform.
- [ ] Voice usage rights and consent are documented.
- [ ] Script and audio files are versioned together.
