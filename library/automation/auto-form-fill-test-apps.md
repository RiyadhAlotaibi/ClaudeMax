---
id: auto-form-fill-test-apps
title: Form filling for the user's own test apps
category: automation
tags: [forms, playwright, test-data, faker, localhost, qa]
summary: Fill and submit forms automatically in the user's own local or staging app with generated test data, never real personal or payment data.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Form filling for the user's own test apps

**Use when:** testing sign-up, checkout or contact forms in an app the user is building, on `localhost`, `*.test` or a staging host the user named.

## Quick start (Playwright)
```js
// fill-signup.mjs   run: node fill-signup.mjs
import { chromium } from 'playwright';
import { faker } from '@faker-js/faker';            // npm i -D @faker-js/faker (ask first)

const BASE = process.env.APP_URL ?? 'http://localhost:3000';
if (!/^https?:\/\/(localhost|127\.0\.0\.1|[\w.-]+\.(localhost|test))(:\d+)?/.test(BASE)) {
  throw new Error(`Refusing to fill forms on ${BASE}: not a local test host`);
}
const user = { name: faker.person.fullName(), email: `qa+${Date.now()}@example.test` };

const b = await chromium.launch({ headless: false });
const p = await b.newPage();
await p.goto(`${BASE}/signup`);
await p.getByLabel('Full name').fill(user.name);
await p.getByLabel('Email').fill(user.email);
await p.getByLabel('Password').fill(process.env.TEST_PASSWORD);   // from .env.test, generated for this app
await p.getByRole('checkbox', { name: /terms/i }).check();
await p.getByRole('button', { name: /create account/i }).click();
await p.getByText(/welcome/i).waitFor();
console.log('Created test user', user.email);
await b.close();
```

## Core moves
- Keep test values in the project: `.env.test` (git-ignored) or `fixtures/users.json`. Generate a fresh random test password per project and record it there, not in chat.
- Use reserved domains for emails: `example.com`, `example.test`. They never deliver to real people.
- Arabic data for RTL forms: `import { fakerAR as faker } from '@faker-js/faker'`.
- Payments: only the provider's test mode with its published test cards, for example Stripe `4242 4242 4242 4242`, any future date, any CVC. Confirm the page shows test mode first.
- Validation testing: loop a table of bad inputs (`''`, `'a@'`, 300 characters, `<script>alert(1)</script>`) and assert the error message appears; this checks the app's own XSS handling.
- Seed instead of clicking when speed matters: call the app's seed script (`npm run db:seed`) and keep UI filling for the flows under test.
- Clean up: delete test users via the app's admin API or reset the local database after runs.

## Pitfalls
- Running against production or a third-party site. The host guard in the snippet blocks that; keep it.
- Real names, phone numbers, IDs or card numbers in fixtures. Use generated data only.
- Selecting inputs by placeholder text that changes with translation. Prefer labels and roles.
- Leaving the test password in screenshots or logs. Mask it in logs.

## Done when
- [ ] The script refuses non-local hosts.
- [ ] All data is generated or from project fixtures; no real personal data.
- [ ] Success and validation error paths both run.
- [ ] Test records are cleaned up or the database reset.
