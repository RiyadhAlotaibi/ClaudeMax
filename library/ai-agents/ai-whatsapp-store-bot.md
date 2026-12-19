---
id: ai-whatsapp-store-bot
title: WhatsApp chatbot for stores
category: ai-agents
tags: [whatsapp, chatbot, cloud-api, ecommerce, webhooks, arabic]
summary: Build a WhatsApp Cloud API bot that answers in Saudi Arabic, checks orders, respects the 24-hour window and hands off to humans.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WhatsApp chatbot for stores

**Use when:** customers of a Saudi store ask on WhatsApp "وين طلبي؟", "عندكم مقاس؟" and you want instant, correct replies.

## Quick start
```python
from fastapi import FastAPI, Request
import hmac, hashlib, httpx, os
app = FastAPI()

@app.post("/wa/webhook")
async def inbound(req: Request):
    raw = await req.body()
    sig = req.headers.get("x-hub-signature-256", "").removeprefix("sha256=")
    good = hmac.new(os.environ["WA_APP_SECRET"].encode(), raw, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(sig, good): return {"ok": False}
    msg = (await req.json())["entry"][0]["changes"][0]["value"].get("messages", [{}])[0]
    if msg.get("type") == "text":
        reply = answer(msg["from"], msg["text"]["body"])          # LLM + tools
        await send(msg["from"], reply)
    return {"ok": True}

async def send(to, text):
    async with httpx.AsyncClient(timeout=15) as c:
        await c.post(f"https://graph.facebook.com/v21.0/{os.environ['WA_PHONE_ID']}/messages",
            headers={"Authorization": "Bearer " + os.environ["WA_TOKEN"]},
            json={"messaging_product": "whatsapp", "to": to, "type": "text", "text": {"body": text}})
```
Check the current Graph API version before deploying.

## Core moves
- Verify the webhook signature on every request; reject unsigned calls.
- Free-form replies only inside 24 hours of the customer's last message; outside it use approved templates.
- Tools: `order_status(phone)`, `product_stock(sku, size)`, `handoff_to_human(reason)`.
- Match the customer's dialect; keep replies 1 to 3 lines with one clear next step.
- Deduplicate by message id; WhatsApp retries webhooks.
- Hand off to a human on anger, refunds over a threshold, or two failed answers.

## Pitfalls
- Marketing blasts to people who did not opt in. It breaks policy and gets the number banned.
- Long LLM latency causing webhook retries. Acknowledge fast (200) and process in a queue.
- Sharing order details with a number that does not match the order's phone.
- Storing chats forever. Set a retention period.

## Done when
- [ ] Signature check and message-id dedup in place.
- [ ] Order lookups only return data for the matching phone.
- [ ] Template messages approved for outside-window notices.
- [ ] Human handoff tested end to end.
