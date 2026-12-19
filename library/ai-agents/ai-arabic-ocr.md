---
id: ai-arabic-ocr
title: OCR for Arabic documents
category: ai-agents
tags: [ocr, arabic, tesseract, vision, invoices, pdf]
summary: Extract text from Arabic scans, invoices and IDs using Claude vision or Tesseract, with preprocessing and validation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OCR for Arabic documents

**Use when:** you have scanned Arabic invoices, contracts, government letters or receipts and need searchable text or fields.

## Quick start
```bash
winget install UB-Mannheim.TesseractOCR      # (ask first) then add the ara language data
tesseract scan.png out -l ara+eng --psm 6
```
Vision model route (handles layout and mixed scripts better):
```python
import base64
img = base64.b64encode(open("invoice.jpg", "rb").read()).decode()
r = client.messages.create(model="claude-opus-5-5", max_tokens=4000, messages=[{"role": "user", "content": [
    {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg", "data": img}},
    {"type": "text", "text": "Transcribe all Arabic and English text exactly, keep line order. Then list VAT number, date, total."}]}])
```

## Core moves
- Preprocess: 300 DPI, grayscale, deskew, crop margins. `magick in.jpg -deskew 40% -colorspace Gray -resize 200% out.png`.
- Tesseract `ara` struggles with poor scans and diacritics; vision LLMs do better on mixed layouts and handwriting-like fonts.
- For PDFs with a text layer, extract text directly (`pdftotext -layout`) before any OCR.
- Normalize digits: convert Eastern Arabic numerals (٠-٩) to Western for parsing, keep originals for display.
- Validate fields: Saudi VAT numbers are 15 digits starting and ending with 3; totals should equal line sums plus 15 percent VAT.
- Keep the source image linked to every extracted record for review.

## Pitfalls
- Reversed word order when copying RTL text from some PDF tools. Check with a known line.
- Trusting OCR totals without arithmetic checks.
- Sending ID cards or medical documents to a cloud model without consent or a legal basis.
- Low-resolution phone photos with glare. Ask for a retake rather than guess.

## Done when
- [ ] Sample of 20 docs reaches the target field accuracy.
- [ ] Digits normalized and amounts cross-checked.
- [ ] Each record links to its source image.
- [ ] Sensitive documents follow a documented consent and retention rule.
