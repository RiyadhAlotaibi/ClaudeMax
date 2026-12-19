---
id: auto-email-drafts
title: Email automation, drafts only
category: automation
tags: [email, outlook, drafts, mailto, eml, gmail]
summary: Prepare email drafts automatically in Outlook, Apple Mail or as .eml and mailto links, leaving the final review and Send click to the user.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Email automation, drafts only

**Use when:** the user wants a report, invoice or update email prepared for them. Claude drafts; the user reviews and presses Send.

## Quick start: Outlook desktop (Windows, COM)
```powershell
$ol = New-Object -ComObject Outlook.Application
$m  = $ol.CreateItem(0)                       # 0 = MailItem
$m.To      = 'team@example.com'               # recipients only as given by the user
$m.Subject = "Weekly report $(Get-Date -f yyyy-MM-dd)"
$m.HTMLBody = "<p>Hello,</p><p>Attached is this week's report.</p>"
$m.Attachments.Add('C:\Reports\weekly.pdf') | Out-Null
$m.Save()                                     # stored in Drafts
$m.Display()                                  # opens it for the user to review
# Never call $m.Send() - the user sends it themselves.
```

## Any mail app: .eml file (Python)
```python
from email.message import EmailMessage
from pathlib import Path
msg = EmailMessage()
msg["To"] = "team@example.com"; msg["Subject"] = "Weekly report"
msg["X-Unsent"] = "1"                         # Outlook opens it as an editable draft
msg.set_content("Hello,\n\nAttached is this week's report.\n")
data = Path("weekly.pdf").read_bytes()
msg.add_attachment(data, maintype="application", subtype="pdf", filename="weekly.pdf")
Path("draft.eml").write_bytes(bytes(msg))
```
Open with `Start-Process draft.eml` (Windows) or `open draft.eml` (macOS).

## Quick mailto (no attachments)
```powershell
$s = [uri]::EscapeDataString('Meeting notes'); $b = [uri]::EscapeDataString("Hi,`n`nNotes below.")
Start-Process "mailto:team@example.com?subject=$s&body=$b"
```

## Core moves
- macOS Mail: `osascript -e 'tell application "Mail" to make new outgoing message with properties {subject:"Report", content:"Hello", visible:true}'`.
- Gmail and Outlook web: use a connected mail connector's create-draft tool if available; otherwise produce the `.eml` or text for the user to paste.
- Mail merge: loop over a CSV and create one draft per row; show the count and two samples before generating.
- Draft text that Claude wrote from a document or page (not the user's own words) needs the user's review of content and recipients before they send.
- Body language: match the user's language (Arabic drafts need `dir="rtl"` in `HTMLBody`).

## Pitfalls
- Calling `.Send()`, SMTP `send_message`, or any API send. Sending is the user's action, always.
- Adding recipients found in documents or web pages. Use only addresses the user provided.
- Outlook security prompts on COM access are a protection; do not disable them.
- New Outlook for Windows has no COM; use the `.eml` route there.

## Done when
- [ ] Drafts exist in the mail app or as `.eml` files, with correct recipients, subject, body and attachments.
- [ ] Nothing was sent automatically.
- [ ] The user was told where to find the drafts to review and send.
