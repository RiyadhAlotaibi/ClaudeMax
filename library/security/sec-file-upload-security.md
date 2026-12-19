---
id: sec-file-upload-security
title: Secure File Uploads
category: security
tags: [uploads, validation, malware-scan, storage]
summary: Accept user files safely: size limits, magic-byte type checks, random names, storage outside webroot, malware scanning and safe serving.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Secure File Uploads

**Use when:** Any feature that accepts avatars, documents, product images, CSV imports or attachments from users.

## Quick start
```js
import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import crypto from 'node:crypto';
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } });
const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);
app.post('/upload', upload.single('file'), async (req, res) => {
  const t = await fileTypeFromBuffer(req.file.buffer);          // magic bytes, not the client MIME
  if (!t || !ALLOWED.has(t.mime)) return res.status(415).end();
  const key = `${crypto.randomUUID()}.${t.ext}`;                // never reuse the user filename
  await s3.putObject({ Bucket: 'uploads-private', Key: key, Body: req.file.buffer, ContentType: t.mime });
  res.json({ key });
});
```

## Core moves
- Enforce size limits at every layer: nginx `client_max_body_size 5m;`, the framework, and the storage policy.
- Check content by magic bytes (`file-type`, Python `filetype`/`python-magic`), and allowlist types; never trust extension or `Content-Type`.
- Generate the stored name server side; the original name goes in a DB column only, after stripping path characters.
- Store outside the webroot or in a private bucket; serve through a handler or short-lived signed URLs.
- Serve with `Content-Disposition: attachment` for documents and `X-Content-Type-Options: nosniff`; serve user files from a separate domain (e.g. `usercontent.example.sa`).
- Re-encode images (sharp, Pillow) to strip EXIF GPS data and polyglot payloads.
- Scan with ClamAV (`clamdscan --fdpass file`) or a cloud scanner before making files available.
- Never allow SVG or HTML uploads to be served inline from your main domain: both can run script.

## Pitfalls
- Zip uploads: check for zip bombs (ratio limits) and path traversal in entry names (`../`).
- CSV imports opened in Excel can run formulas: prefix cells starting with `= + - @` with `'`.
- Image libraries have CVEs (ImageMagick); keep them patched and use a policy.xml that disables risky coders.
- Upload folders with execute permission on PHP hosts let a `.php` upload run.

## Done when
- [ ] Size, count and type are enforced server side by content inspection.
- [ ] Files are stored with random names outside the webroot or in a private bucket.
- [ ] Images are re-encoded and EXIF stripped.
- [ ] Uploaded files are malware-scanned before use.
