---
id: video-music-licensing
title: Music licensing
category: video
tags: [music, licensing, copyright, content-id, royalty-free, sfx]
summary: License music and sound effects safely for social, ads and YouTube, avoid Content ID claims and keep proof of license.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Music licensing

**Use when:** adding music or sound effects to any video that will be published, monetized or
used in ads.

## Quick start: License types
```text
Type                      Meaning                                         Use for ads?
Copyrighted commercial    hit songs, needs label and publisher deals      no (unless licensed)
Royalty-free (paid)       one fee or subscription, use per license terms  usually yes, check tier
Platform libraries        TikTok Commercial Music Library, YouTube Audio  yes inside that platform
Creative Commons BY       free with attribution                           check, often yes
CC BY-NC                  non-commercial only                             no
Public domain             composition free, but recordings may not be     check the recording
AI-generated music        depends on the tool's terms                     check terms, keep proof
```

## Sources
- Subscriptions: Epidemic Sound, Artlist, Musicbed, Envato Elements, Soundstripe (check that your plan covers paid ads and client work).
- Free: YouTube Audio Library (filter "attribution not required"), TikTok Commercial Music Library for business accounts, Pixabay Music (read terms).
- Sound effects: Epidemic, Artlist, Freesound (check each file's license), or record your own.

## License log (keep in the project)
```csv
file,source,track,license,license_id,downloaded,used_in,attribution
music/gold_bed.wav,Epidemic Sound,"Golden Hour",Commercial plan,EPI-12345,2026-12-01,promo_oud_v3.mp4,none
sfx/whoosh_01.wav,Freesound,"whoosh soft",CC0,fs-98765,2026-12-02,all,none
```

## Core moves
- Read whether the license covers: paid ads, client work, broadcast, and use after the subscription ends.
- Whitelist your channel in the provider dashboard so YouTube Content ID does not claim your video.
- Download license certificates (PDF) per track and store them with the project.
- Business accounts on TikTok and Instagram cannot use trending commercial songs in ads. Use the commercial library.
- Arabic audiences: prepare music-free versions with voice plus ambient or nasheed-style vocals when the brand or season calls for it.
- Edit music to length: cut on bar lines (count beats), and end on a resolved note or a fade of at least 2 s.

## Pitfalls
- "No copyright music" uploads on YouTube are often unlicensed re-uploads. Use reputable sources only.
- Cancelling a subscription may end coverage for new uploads. Check the terms.
- CC BY tracks used without the exact attribution text breach the license.
- Mixing a licensed track with a sampled hit (remix) is not covered by the royalty-free license.

## Done when
- [ ] Every audio file appears in the license log with a source and ID.
- [ ] License covers the actual use (ads, client, platform).
- [ ] Channel whitelisted where the provider supports it.
- [ ] Music-free alternate exported when needed.
