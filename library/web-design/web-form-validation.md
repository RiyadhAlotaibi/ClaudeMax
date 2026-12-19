---
id: web-form-validation
title: Forms with validation
category: web-design
tags: [forms, validation, constraint-api, errors, inputs, a11y]
summary: Validate forms with the Constraint Validation API, custom messages, error summary, aria-invalid, and validate-on-blur timing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Forms with validation

**Use when:** any form: contact, signup, checkout, settings. Validation must help, not punish, and the server validates again.

## Quick start
```html
<form id="contact" class="form" novalidate>
  <div class="field">
    <label for="name">Full name</label>
    <input id="name" name="name" required minlength="2" autocomplete="name" aria-describedby="name-err">
    <p class="field-err" id="name-err"></p>
  </div>
  <div class="field">
    <label for="phone">Mobile <span class="muted">(05xxxxxxxx)</span></label>
    <input id="phone" name="phone" type="tel" required pattern="05\d{8}" inputmode="numeric" autocomplete="tel" aria-describedby="phone-err">
    <p class="field-err" id="phone-err"></p>
  </div>
  <div class="field">
    <label for="msg">Message</label>
    <textarea id="msg" name="msg" required maxlength="1000" rows="5" aria-describedby="msg-err"></textarea>
    <p class="field-err" id="msg-err"></p>
  </div>
  <button class="btn">Send</button>
</form>
```

## Snippet
```js
const form = document.getElementById('contact');
const messages = { phone: { patternMismatch: 'Use a Saudi mobile number like 0551234567.' },
                   name: { tooShort: 'Please enter at least 2 characters.' } };
function check(el) {
  el.setCustomValidity('');
  const v = el.validity, custom = messages[el.name] || {};
  const key = Object.keys(custom).find(k => v[k]);
  const msg = el.validity.valid ? '' : key ? custom[key] : el.validationMessage;
  el.setAttribute('aria-invalid', !el.validity.valid);
  document.getElementById(el.id + '-err').textContent = msg;
  return el.validity.valid;
}
form.addEventListener('blur', e => { if (e.target.matches('input,textarea,select')) check(e.target); }, true);
form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = [...form.elements].filter(el => el.willValidate);
  const bad = fields.filter(el => !check(el));
  if (bad.length) { bad[0].focus(); return; }
  fetch('/api/contact', { method: 'POST', body: new FormData(form) });
});
```
```css
.field { display: grid; gap: 6px; margin-bottom: 18px; }
.field input, .field textarea { min-height: 48px; padding: 12px 16px; border-radius: 14px; border: 1px solid var(--cm-line); background: var(--cm-bg); transition: border-color .2s, box-shadow .2s; }
.field :is(input, textarea):focus { outline: none; border-color: var(--cm-ink); box-shadow: 0 0 0 4px color-mix(in srgb, var(--cm-accent) 20%, transparent); }
.field [aria-invalid=true] { border-color: #b3412f; }
.field-err { color: #b3412f; font-size: 13px; min-height: 1em; margin: 0; }
```

## Core moves
- Use native attributes first: `required`, `type`, `pattern`, `min`, `max`, `minlength`, `maxlength`.
- `novalidate` on the form to replace browser bubbles with inline messages, but keep the Constraint API.
- Validate on blur; once a field is invalid, re-check on every input so the error clears as soon as it is fixed.
- On submit, focus the first invalid field; for long forms also show a summary list at the top with links.
- Error text says how to fix it, not just "Invalid".
- Server repeats every check and returns field errors as JSON `{ "phone": "..." }` mapped to the same slots.

## Pitfalls
- Red borders only: colour is not enough, always add text.
- Validating while typing the first characters: feels hostile. Wait for blur.
- Trusting client validation: anyone can skip it. The server is the real gate.

## Done when
- [ ] Every field has a visible label and a linked error slot (`aria-describedby`).
- [ ] Submitting an empty form focuses the first error.
- [ ] Server side validation returns the same messages for bypassed requests.
