---
id: api-email-sending
title: Sending email (SMTP, Resend, templates)
category: backend
tags: [email, smtp, resend, react-email, dkim, nodemailer]
summary: Send transactional email that reaches the inbox with Resend or SMTP, React Email templates in Arabic and English, and SPF, DKIM, DMARC.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Sending email (SMTP, Resend, templates)

**Use when:** you send order confirmations, sign-in links, invoices or password resets and they must land in the inbox, in Arabic and English.

## Quick start: Resend + React Email
```bash
npm i resend @react-email/components   # (ask first)
```
```tsx
// emails/OrderConfirmation.tsx
import { Html, Body, Container, Heading, Text, Button } from '@react-email/components';
export default function OrderConfirmation({ name, orderId, lang = 'ar' }: { name: string; orderId: string; lang?: 'ar' | 'en' }) {
  const rtl = lang === 'ar';
  return (
    <Html lang={lang} dir={rtl ? 'rtl' : 'ltr'}>
      <Body style={{ fontFamily: rtl ? 'Tahoma, Arial, sans-serif' : 'Inter, Arial, sans-serif', background: '#faf8f5' }}>
        <Container style={{ background: '#fff', borderRadius: 16, padding: 32 }}>
          <Heading>{rtl ? `شكراً ${name}، وصلنا طلبك` : `Thanks ${name}, we got your order`}</Heading>
          <Text>{rtl ? 'رقم الطلب' : 'Order'}: {orderId}</Text>
          <Button href={`https://shop.example.sa/orders/${orderId}`} style={{ background: '#a26b3c', color: '#fff', borderRadius: 999, padding: '12px 24px' }}>
            {rtl ? 'تتبع الطلب' : 'Track order'}
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
```
```ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({
  from: 'RiyadhShop <orders@mail.example.sa>', to: customer.email,
  subject: 'تأكيد الطلب | Order confirmed', react: OrderConfirmation({ name, orderId, lang }),
  headers: { 'X-Entity-Ref-ID': orderId },
});
```

## SMTP with Nodemailer
```ts
import nodemailer from 'nodemailer';
const t = nodemailer.createTransport({ host: 'smtp.example.com', port: 587, secure: false, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
await t.sendMail({ from: 'no-reply@mail.example.sa', to, subject, html, text });
```

## Core moves
- DNS for the sending subdomain: SPF (`v=spf1 include:<provider> -all`), DKIM (provider CNAMEs), DMARC (`v=DMARC1; p=quarantine; rua=mailto:dmarc@example.sa`).
- Send from a subdomain (`mail.example.sa`) to protect the root domain reputation.
- Always include a plain-text part; test RTL rendering in Gmail, Outlook and Apple Mail.
- Send from a background job with retries, never inline in the request.
- Separate transactional and marketing streams; marketing needs one-click unsubscribe (`List-Unsubscribe-Post`).
- Handle bounce and complaint webhooks; stop sending to hard bounces.

## Pitfalls
- Gmail and Yahoo reject bulk senders without DMARC and one-click unsubscribe.
- Web fonts rarely load in mail clients; use safe font stacks.
- Images only (no text) trigger spam filters.

## Done when
- [ ] mail-tester.com score is 9/10 or higher.
- [ ] Headers show `dkim=pass`, `spf=pass`, `dmarc=pass`.
- [ ] Arabic emails render right to left in the major clients.
- [ ] Bounces suppress future sends automatically.
