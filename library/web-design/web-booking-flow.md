---
id: web-booking-flow
title: Booking flow
category: web-design
tags: [booking, appointments, calendar, time-slots, reservations, stepper]
summary: Build a 4 step booking flow: service, date, time slot, details, with an accessible date grid, slot pills and a confirmation screen.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Booking flow

**Use when:** customers reserve a table, appointment, class or room. The flow must show availability fast and confirm clearly.

## Quick start
```html
<form class="booking" id="booking">
  <ol class="stepper"><li aria-current="step">Service</li><li>Date</li><li>Time</li><li>Details</li></ol>
  <fieldset data-step="1"><legend>Choose a service</legend>
    <label class="opt"><input type="radio" name="service" value="cut" required><span>Haircut <small>45 min, 80 SAR</small></span></label></fieldset>
  <fieldset data-step="2" hidden><legend>Pick a date</legend><input type="date" name="date" required min="2026-12-19"></fieldset>
  <fieldset data-step="3" hidden><legend>Pick a time</legend><div class="slots" id="slots"></div></fieldset>
  <fieldset data-step="4" hidden><legend>Your details</legend>
    <label>Name<input name="name" autocomplete="name" required></label>
    <label>Mobile<input name="phone" type="tel" autocomplete="tel" required></label></fieldset>
  <div class="nav"><button type="button" class="btn ghost" data-back>Back</button><button class="btn" data-next>Continue</button></div>
</form>
```

## Snippet
```js
const f = document.getElementById('booking'), steps = [...f.querySelectorAll('fieldset')];
let i = 0;
const show = n => { steps.forEach((s, k) => s.hidden = k !== n);
  f.querySelectorAll('.stepper li').forEach((li, k) => li.toggleAttribute('aria-current', k === n));
  steps[n].querySelector('input')?.focus(); i = n; };
f.addEventListener('submit', async e => {
  e.preventDefault();
  if (![...steps[i].querySelectorAll('input')].every(x => x.reportValidity())) return;
  if (i === 1) await loadSlots(f.date.value);
  if (i < steps.length - 1) return show(i + 1);
  const r = await fetch('/api/bookings', { method: 'POST', body: new FormData(f) });
  if (r.ok) location.href = '/booking/confirmed';
});
f.querySelector('[data-back]').onclick = () => i > 0 && show(i - 1);
async function loadSlots(date) {
  const slots = await (await fetch(`/api/slots?date=${date}`)).json(); // ["16:00","16:45",...]
  document.getElementById('slots').replaceChildren(...slots.map(t => {
    const l = document.createElement('label'), r = Object.assign(document.createElement('input'),
      { type: 'radio', name: 'time', value: t, required: true });
    l.append(r, Object.assign(document.createElement('span'), { textContent: t })); return l;
  }));
}
```
```css
.slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 8px; }
.slots input, .opt input { position: absolute; opacity: 0; }
.slots span { display: grid; place-items: center; height: 44px; border-radius: 999px; border: 1px solid var(--cm-line); }
.slots label:has(input:checked) span { background: var(--cm-ink); color: var(--cm-bg); }
.slots label:has(input:focus-visible) span { outline: 2px solid var(--cm-accent); outline-offset: 2px; }
```

## Core moves
- Fetch real availability from the server per date; never trust client-side slot lists.
- Hold the chosen slot for 5 to 10 minutes server side to prevent double booking.
- Show times in the business timezone and label it ("Riyadh time").
- Confirmation screen + email/SMS with an `.ics` calendar file and a cancel/reschedule link.
- Steps live in `history.state` or the URL hash so the back button works.

## Pitfalls
- Building slots with `innerHTML` from API data: use `createElement` and `textContent` as above to rule out XSS.
- Date picker allowing past dates: set `min` to today.
- Hiding price until the last step: show it with the service.

## Done when
- [ ] Two users cannot book the same slot (tested concurrently).
- [ ] Whole flow works by keyboard and with the browser back button.
- [ ] Confirmation includes date, time, timezone, location and cancel link.
