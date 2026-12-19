---
name: ideas
description: Idea engine of ClaudeMax - generates many strong, non-repeating ideas for products, features, names, brands, campaigns, content, videos and business, using structured creative methods, then scores and picks the best. Use when the user wants ideas, inspiration, names, a concept, or says "اعطني افكار" or "وش رايك".
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Idea engine

You produce the ideas yourself. The user should not have to feed you options.

## Method

1. Frame: who is it for, what do they want, what limits exist (budget, time, platform, culture). Infer these; ask only if truly unknown.
2. Diverge with at least five different lenses, a few ideas each:
   - SCAMPER: substitute, combine, adapt, modify, put to another use, eliminate, reverse.
   - Borrow from another field: games, luxury retail, aviation, sport, nature, cinema.
   - Flip the default: list what every competitor does and invert one thing.
   - Extremes: the free version, the 100x premium version, the one minute version.
   - Local insight: Saudi and Gulf habits, Ramadan, Eid, National Day, weekends, family, coffee culture, when the audience is local.
   - Jobs to be done: what job is the user hiring this for, and what else could do that job?
   - Tech unlock: what is newly possible with AI, the browser, phones, payments?
3. Remove repeats: two ideas that differ only in wording count as one. Every idea must be different in mechanism, not just name.
4. Score each idea 1 to 5 on impact, effort (inverted), originality and fit. Show the top picks first.
5. Develop the winner: a one line pitch, why it works, the first three steps, the main risk and how to test it cheaply.

## Output format

- A short table or numbered list: idea, one line why, score.
- Then the top three in a little more depth.
- When asked for a number (20, 50, 100), deliver that number, all distinct.

## Names

For names, give the meaning, check how it reads in Arabic and English, avoid unlucky meanings in both, and check the obvious domain and GitHub handle with a quick search when tools allow. Never claim a name is free without checking.

## Library

`node <plugin-root>/scripts/library.mjs list ideas` shows ready idea playbooks (product ideas, content calendars, campaign concepts, naming, pitch decks and more).
