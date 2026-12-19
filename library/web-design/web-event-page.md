---
id: web-event-page
title: Event page
category: web-design
tags: [event, conference, tickets, schedule, speakers, rsvp]
summary: Build an event or conference page with date and venue hero, agenda by day, speaker grid, ticket tiers, add-to-calendar and Event schema.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Event page

**Use when:** promoting a conference, meetup, launch party, workshop or webinar that needs registrations or ticket sales.

## Quick start
```html
<section class="ev-hero">
  <p class="eyebrow"><time datetime="2027-03-10T09:00+03:00">10 March 2027</time>, Riyadh Front</p>
  <h1>Design <em>Week</em> Riyadh</h1>
  <div class="row"><a class="btn" href="#tickets">Get tickets</a><a class="btn ghost" href="/event.ics" download>Add to calendar</a></div>
</section>
<section id="agenda">
  <div role="tablist">Day 1, Day 2 (see web-tabs)</div>
  <ol class="agenda" role="list">
    <li><time>09:30</time><div><h3>Opening keynote</h3><p>Main hall, Speaker name</p></div></li>
  </ol>
</section>
<section class="speakers">grid of photo, name, role</section>
<section id="tickets">ticket tiers (see web-pricing-table)</section>
```

## Snippet
```css
.ev-hero { padding-block: clamp(80px, 14vw, 180px); text-align: center; background: var(--cm-grad); color: var(--cm-ink); border-radius: 0 0 40px 40px; }
.agenda { display: grid; gap: 0; padding: 0; max-width: 820px; margin-inline: auto; }
.agenda li { display: grid; grid-template-columns: 90px 1fr; gap: 24px; padding: 20px 0; border-bottom: 1px solid var(--cm-line); }
.agenda time { font-variant-numeric: tabular-nums; font-weight: 600; color: var(--cm-accent); }
.speakers { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 28px; }
.speakers img { aspect-ratio: 1; border-radius: 24px; object-fit: cover; filter: grayscale(1); transition: filter .4s var(--cm-ease); }
.speakers figure:hover img { filter: none; }
```
`event.ics`:
```text
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//ClaudeMax//Event//EN
BEGIN:VEVENT
UID:design-week-2027@example.com
DTSTAMP:20261219T000000Z
DTSTART:20270310T060000Z
DTEND:20270310T150000Z
SUMMARY:Design Week Riyadh
LOCATION:Riyadh Front, Riyadh
END:VEVENT
END:VCALENDAR
```

## Core moves
- Date, time with timezone, city and venue visible in the first screen.
- Add `Event` JSON-LD (startDate, location, offers, eventAttendanceMode) for rich results.
- Agenda grouped by day in tabs, each session with time, room and speaker link.
- Ticket tiers with remaining count or "Sold out" state; early bird deadline shown.
- After the event, switch the page to recordings and photos instead of deleting it.

## Pitfalls
- Times without timezone for international visitors: write "09:30 Riyadh (GMT+3)".
- Ticket CTA only at the bottom: repeat it in the hero and sticky header.
- Speaker photos of different sizes: crop to 1:1.

## Done when
- [ ] Add to calendar works in Google, Apple and Outlook.
- [ ] Event JSON-LD validates.
- [ ] Agenda readable on a 360 px phone.
- [ ] Tickets link to a working checkout or registration form.
