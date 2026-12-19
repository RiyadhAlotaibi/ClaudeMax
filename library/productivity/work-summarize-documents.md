---
id: work-summarize-documents
title: Summarizing long documents
category: productivity
tags: [summarize, documents, pdf, reading, extraction, briefing]
summary: Summarize long PDFs, contracts and reports accurately with structure-first reading, section summaries, cited page numbers and a one-screen brief.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Summarizing long documents

**Use when:** the user hands over a 30 to 300 page document (contract, tender, research report, policy) and needs the important parts fast.

## Quick start: extract text with page markers
```bash
pdftotext -layout contract.pdf contract.txt                          # poppler
python - <<'PY'
from pypdf import PdfReader                                          # pip install pypdf (ask first)
r = PdfReader("contract.pdf")
with open("contract_pages.txt", "w", encoding="utf-8") as f:
    for i, p in enumerate(r.pages, 1):
        f.write(f"\n=== PAGE {i} ===\n{p.extract_text() or ''}")
print(len(r.pages), "pages")
PY
```
Scanned PDFs return empty text: OCR first with `ocrmypdf -l ara+eng in.pdf out.pdf` (ask first to install).

## Method
1. Map the structure: table of contents, headings (`rg -n "^[0-9]+(\.[0-9]+)* " contract.txt`), annexes.
2. Ask what the summary is for (sign or not, budget, risks, deadlines). The purpose decides what matters.
3. Summarize section by section in 2 to 4 bullets each, with page numbers.
4. Pull out the hard facts into tables: dates, amounts, obligations, penalties, termination, renewal.
5. Write the brief on top: one screen, decision-first.

## Output format
```markdown
# Brief: Supply contract with Al-Noor Trading (42 pages)
**Bottom line:** acceptable after fixing 2 clauses; auto-renews unless cancelled by 2027-10-01.

## Key facts
| Item              | Value                         | Page |
| ----------------- | ----------------------------- | ---- |
| Term              | 12 months from 2027-01-01      | 3    |
| Payment           | Net 60, 2% late fee per month  | 7    |
| Termination       | 90 days written notice         | 12   |

## Risks
- Unlimited liability for the buyer (p. 15) - ask to cap at contract value.

## Section summaries
...
```

## Core moves
- Cite page or section for every fact so the user can verify; never state a number without its source.
- Quote exact wording only for critical clauses, briefly; paraphrase the rest.
- Flag what is missing (no liability cap, no SLA) as clearly as what is present.
- Keep the user's language: Arabic documents get Arabic summaries unless asked otherwise; keep legal terms in both languages when useful.
- For very long documents, summarize in chunks of about 20 pages, then summarize the summaries.
- Legal, medical and financial documents: summarize, flag risks, and recommend a professional review for decisions.

## Pitfalls
- Summaries that only shorten the text. Lead with what the user must decide or do.
- Missing tables and annexes, where prices and penalties often live.
- Text extraction scrambling columns or Arabic order; spot-check against the PDF pages.

## Done when
- [ ] A one-screen brief with a bottom line exists.
- [ ] Key facts are in a table with page references.
- [ ] Risks and missing items are listed.
- [ ] Section summaries cover the whole document, annexes included.
