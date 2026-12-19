---
id: web-auth-pages
title: Login and signup pages
category: web-design
tags: [auth, login, signup, password, otp, forms]
summary: Build accessible login, signup and reset pages with correct autocomplete, password manager support, OTP input and clear errors.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Login and signup pages

**Use when:** a site needs sign in, sign up, forgot password or one-time code screens. Password managers and autofill must work.

## Quick start
```html
<main class="auth">
  <form class="auth-card" method="post" action="/login">
    <h1>Welcome <em>back</em></h1>
    <label>Email<input type="email" name="email" autocomplete="username" required></label>
    <label>Password
      <span class="pw"><input type="password" name="password" autocomplete="current-password" required minlength="8">
      <button type="button" class="pw-toggle" aria-label="Show password" aria-pressed="false">Show</button></span></label>
    <p class="err" role="alert" hidden></p>
    <button class="btn block lg">Sign in</button>
    <p class="muted small"><a href="/forgot">Forgot password?</a> New here? <a href="/signup">Create an account</a></p>
  </form>
</main>
```

## Snippet
```css
.auth { min-height: 100svh; display: grid; place-items: center; padding: 24px; background: var(--cm-surface); }
.auth-card { width: min(420px, 100%); background: var(--cm-bg); border-radius: 28px; padding: 40px 32px;
  box-shadow: var(--cm-shadow); display: grid; gap: 16px; }
.auth-card h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 40px; text-align: center; }
.auth-card label { display: grid; gap: 6px; font-size: 14px; }
.auth-card input { height: 50px; border: 1px solid var(--cm-line); border-radius: 14px; padding-inline: 16px; width: 100%; }
.pw { position: relative; display: block; }
.pw-toggle { position: absolute; inset-inline-end: 8px; top: 8px; height: 34px; border: 0; background: none; color: var(--cm-muted); }
.err { color: #b3412f; background: #fbecea; padding: 10px 14px; border-radius: 12px; font-size: 14px; }
.otp { letter-spacing: .5em; text-align: center; font-size: 24px; font-variant-numeric: tabular-nums; }
```
```js
document.querySelector('.pw-toggle').onclick = e => {
  const i = e.currentTarget.previousElementSibling, show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  e.currentTarget.setAttribute('aria-pressed', show); e.currentTarget.textContent = show ? 'Hide' : 'Show';
};
```
OTP field: `<input class="otp" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="\d{6}" maxlength="6">`.

## Core moves
- `autocomplete="username"` + `current-password` on login, `new-password` on signup and reset.
- One OTP input, not six boxes: autofill from SMS works and paste works.
- Generic error on login: "Email or password is incorrect" (no user enumeration).
- Signup asks for the minimum: email (or phone) and password; name later.
- Show password rules before typing, check them live, minimum length 8, no max under 64.
- Rate limiting and lockout are server side; the UI shows the wait time.
- Social sign in buttons follow each provider's brand rules, placed above the form.

## Pitfalls
- Disabling paste in password fields: breaks password managers.
- Placeholder as the only label: use a visible `label`.
- Redirect loops after login: store `?next=` and validate it is a same-origin path.

## Done when
- [ ] Password managers offer to save on signup and fill on login.
- [ ] Errors are announced by screen readers (`role="alert"`).
- [ ] Reset and verification links expire and are single use (server side).
- [ ] The page works at 320 px and in RTL.
