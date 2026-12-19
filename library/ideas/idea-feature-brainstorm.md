---
id: idea-feature-brainstorm
title: Feature brainstorming for an existing app
category: ideas
tags: [features, product, brainstorming, user-research, roadmap]
summary: Generate features for a live app from usage data, support tickets and user moments, then pick the few that move a key metric.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Feature brainstorming for an existing app

**Use when:** your app works, growth slowed, and the backlog is a list of opinions.

## Quick start
```text
Inputs (collect before the session):
  - top 20 support tickets by count
  - funnel drop-offs (where users leave)
  - 5 user session recordings or interviews
  - 1-star reviews from the last 90 days
Session (60 min):
  10 min: read inputs silently
  20 min: write "How might we..." questions, 1 per sticky, aim 30
  20 min: 3 feature ideas per top HMW question
  10 min: dot vote, then score with RICE (see idea-scoring-ice-rice)
Output: top 3 features with the metric each should move.
```

## Example run
App: a Saudi salon booking app. Inputs: tickets "I booked the wrong branch" (41), drop-off at choosing a stylist (38 percent), reviews "no women-only photos of the place".
HMW: "How might we make the branch obvious?", "How might we help choose a stylist without stress?", "How might we show the place respectfully?"
Features: branch shown with a map pin and "closest to you" default; stylist cards with 3 recent work photos and price range; photos of the salon interior without people; "book like last time" button.
Top pick: "book like last time". Repeat customers are 60 percent of bookings and it removes 4 taps.

## Core moves
- Start from evidence, not from a whiteboard of wishes.
- Phrase problems as "How might we..." before features; it prevents premature solutions.
- Each feature names the metric it should move and by how much.
- Prefer removing steps over adding screens.
- Ship the smallest version in 2 weeks and measure.

## Pitfalls
- Building what the loudest customer asked for.
- Features that serve the team, not users (more settings).
- No success metric, so nothing is ever turned off.

## Done when
- [ ] Inputs gathered from tickets, funnel, recordings, reviews.
- [ ] 30 HMW questions and features generated.
- [ ] Top 3 scored and each tied to a metric target.
