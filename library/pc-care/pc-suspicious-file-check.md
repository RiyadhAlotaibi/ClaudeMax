---
id: pc-suspicious-file-check
title: Check suspicious files with hashes and VirusTotal
category: pc-care
tags: [malware, hash, sha256, virustotal, signature, triage]
summary: Triage a suspicious file without running it, using signature, hash lookup on VirusTotal and a Defender scan, uploading only with consent.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Check suspicious files with hashes and VirusTotal

**Use when:** the user received an unexpected attachment, downloaded a cracked tool, or found an unknown `.exe` in a startup location.

## Quick start (never run the file)
```powershell
$f = "$env:USERPROFILE\Downloads\invoice.pdf.exe"
Get-Item $f | Select-Object Name, Length, CreationTime, LastWriteTime
Get-FileHash $f -Algorithm SHA256                                  # the fingerprint
Get-AuthenticodeSignature $f | Select-Object Status, @{n='Signer';e={$_.SignerCertificate.Subject}}
Get-Content $f -Stream Zone.Identifier -ErrorAction SilentlyContinue   # where it came from (HostUrl)
Start-MpScan -ScanType CustomScan -ScanPath $f                     # (ask first) may quarantine it
```

## Hash lookup first (shares nothing but the hash)
- Browser: `https://www.virustotal.com/gui/file/<sha256>`. "Item not found" means nobody uploaded it yet, which is not proof of safety.
- API (the user's own key in an environment variable, never pasted into chat):
```powershell
$h = (Get-FileHash $f -Algorithm SHA256).Hash
$r = Invoke-RestMethod "https://www.virustotal.com/api/v3/files/$h" -Headers @{ 'x-apikey' = $env:VT_API_KEY }
$r.data.attributes.last_analysis_stats      # malicious, suspicious, undetected counts
$r.data.attributes.popular_threat_classification.suggested_threat_label
```
A 404 error means the hash is unknown.

## Upload only with explicit consent
Uploaded files become available to VirusTotal's security community. Never upload personal documents, contracts, or anything with private data. If the user agrees for a non-private executable:
```bash
curl --request POST --url https://www.virustotal.com/api/v3/files \
  --header "x-apikey: $VT_API_KEY" --form file=@suspicious.exe     # (ask first)
```
Then poll `GET /api/v3/analyses/<id>`. The free API allows 4 requests per minute and 500 per day.

## Core moves
- Red flags: double extensions (`.pdf.exe`), `.scr`, `.js`, `.vbs`, `.hta`, `.lnk` or `.iso` from email; `NotSigned` or `HashMismatch` signature; an icon pretending to be a document.
- Verdict guide: 0 detections with a valid signature from a known vendor is likely clean; 3 or more engines with a named family is malicious; 1 or 2 generic hits need more context.
- Malicious: delete or leave quarantined (ask first), run `pc-defender-scan` full and `pc-startup-programs`, and change passwords from a clean device if it was executed.
- macOS: `shasum -a 256 file`, `codesign -dv --verbose=4 App.app`, `spctl -a -vv App.app`. Linux: `sha256sum file`.

## Pitfalls
- Opening the file "to see what it is" executes it. Inspect metadata only.
- Unblocking a file (`Unblock-File`) removes the warning, not the danger. Do not do it for suspicious files.
- Sandboxes and disassembly are out of scope here: this playbook is triage and removal only.

## Done when
- [ ] SHA-256, signature status and origin URL are reported.
- [ ] VirusTotal hash lookup result (or "unknown") is shown.
- [ ] Any upload happened only after the user said yes.
- [ ] A clear verdict and next step (keep, quarantine, delete, rescan) is given.
