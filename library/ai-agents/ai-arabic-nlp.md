---
id: ai-arabic-nlp
title: Arabic NLP (normalization and dialects)
category: ai-agents
tags: [arabic, nlp, normalization, dialects, camel-tools, search]
summary: Normalize Arabic text, handle Gulf and Saudi dialects, tokenize and search correctly, and evaluate models on real local data.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic NLP (normalization and dialects)

**Use when:** search, classification, dedup or analytics run on Arabic text from customers, reviews, tweets or WhatsApp.

## Quick start
```python
import re
AR_DIAC = re.compile(r"[\u0617-\u061A\u064B-\u0652\u0670]")
def normalize_ar(s: str) -> str:
    s = AR_DIAC.sub("", s)                 # remove tashkeel
    s = s.replace("\u0640", "")            # tatweel
    s = re.sub("[إأآٱ]", "ا", s)            # alef forms
    s = s.replace("ى", "ي").replace("ة", "ه")
    s = s.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))
    return re.sub(r"\s+", " ", s).strip()
print(normalize_ar("أبغى عطـــر يدوم طَويل ١٠ ساعات"))   # ابغي عطر يدوم طويل 10 ساعات
```

## Core moves
- Normalize for matching and search; keep the original text for display.
- Dialect words matter: Najdi "ابغى / ودي", Hijazi "ابغى / عايز", Gulf "شلون". Build a synonym list for your domain.
- Arabizi ("3atr", "7elw") appears in chats; map common forms or let an LLM transliterate.
- Light stemming (remove ال, و, ب prefixes) helps search; heavy stemming hurts meaning.
- CAMeL Tools (`pip install camel-tools`, (ask first)) gives morphology, dialect ID and NER.
- Evaluate on your own labeled set of 200 to 500 real messages, split by dialect.
- For LLMs, say the dialect and audience in the prompt ("reply in friendly Najdi Arabic").

## Pitfalls
- Normalizing ة to ه in displayed text. Customers notice.
- Sentiment models trained on MSA news failing on sarcasm in Saudi Twitter.
- Splitting words on spaces only; attached clitics (وبالعطر) break counts.
- Mixing Persian and Urdu letters (ک ی) that look identical. Normalize them too.

## Done when
- [ ] One shared `normalize_ar` used by search, dedup and analytics.
- [ ] Synonym list covers top dialect terms in your domain.
- [ ] Accuracy reported per dialect on real data.
- [ ] Display text stays original.
