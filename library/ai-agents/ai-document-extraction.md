---
id: ai-document-extraction
title: Document extraction to JSON
category: ai-agents
tags: [extraction, pdf, invoices, json, structured-outputs, citations]
summary: Turn PDFs, invoices, contracts and emails into validated JSON with schemas, page references, confidence and human review.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Document extraction to JSON

**Use when:** you process many similar documents (supplier invoices, shipping manifests, CVs, contracts) and need fields in a database.

## Quick start
```python
import base64
from pydantic import BaseModel

class Invoice(BaseModel):
    supplier: str
    vat_number: str | None
    invoice_date: str          # YYYY-MM-DD
    total_sar: float
    vat_sar: float
    lines: list[dict]
    source_pages: list[int]

pdf = base64.b64encode(open("inv.pdf", "rb").read()).decode()
r = client.messages.parse(model="claude-opus-5-5", max_tokens=8000, output_format=Invoice,
    messages=[{"role": "user", "content": [
        {"type": "document", "source": {"type": "base64", "media_type": "application/pdf", "data": pdf}},
        {"type": "text", "text": "Extract the invoice. Use null when a field is absent. Dates in ISO format."}]}])
inv = r.parsed_output
assert abs(inv.total_sar - sum(l["amount"] for l in inv.lines) - inv.vat_sar) < 0.05
```

## Core moves
- Schema first, agreed with whoever uses the data. Nullable fields for anything optional.
- Ask for source page numbers so reviewers can jump to evidence.
- Validate with code: arithmetic, date ranges, VAT number format, known supplier list.
- Route failed validations to a review queue with the PDF beside the fields.
- Batch large backlogs with the Message Batches API at half the cost.
- Keep a labeled set of 50 documents; report field-level accuracy, not document-level.
- PDF limits: 32 MB per request, about 600 pages; split bigger files.

## Pitfalls
- Letting the model guess missing values. Null is better than invented.
- Locale traps: 1.234,50 vs 1,234.50, Hijri vs Gregorian dates. State formats.
- Citations and structured outputs together return 400. Use page numbers in the schema instead.
- Storing extracted personal data without retention rules.

## Done when
- [ ] Field accuracy measured per field on 50 labeled docs.
- [ ] Code validations catch arithmetic and format errors.
- [ ] Review queue exists for failures.
- [ ] Batch path handles the backlog.
