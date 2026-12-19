---
id: api-uploads-s3-presigned
title: File uploads with S3 presigned URLs
category: backend
tags: [s3, uploads, presigned-url, r2, storage]
summary: Upload files straight from the browser to S3, Cloudflare R2 or MinIO with short-lived presigned URLs, size limits and content checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# File uploads with S3 presigned URLs

**Use when:** users upload images, invoices or videos and you do not want large bodies flowing through your API servers.

## Quick start: Server: presigned POST with limits
```bash
npm i @aws-sdk/client-s3 @aws-sdk/s3-presigned-post   # (ask first)
```
```ts
import { S3Client } from '@aws-sdk/client-s3';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';
const s3 = new S3Client({ region: 'me-central-1' }); // R2: endpoint 'https://<acct>.r2.cloudflarestorage.com', region 'auto'

app.post('/uploads/sign', auth, async (req, res) => {
  const allowed = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' } as const;
  const ext = allowed[req.body.contentType as keyof typeof allowed];
  if (!ext) return res.status(422).json({ title: 'Unsupported file type' });
  const key = `uploads/${req.user.id}/${crypto.randomUUID()}.${ext}`;
  const post = await createPresignedPost(s3, {
    Bucket: process.env.BUCKET!, Key: key, Expires: 300,
    Conditions: [['content-length-range', 1, 10 * 1024 * 1024], ['eq', '$Content-Type', req.body.contentType]],
    Fields: { 'Content-Type': req.body.contentType },
  });
  await db.upload.create({ data: { key, userId: req.user.id, status: 'pending' } });
  res.json({ ...post, key });
});
```
```js
// browser
const { url, fields, key } = await (await fetch('/uploads/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type }) })).json();
const form = new FormData();
Object.entries(fields).forEach(([k, v]) => form.append(k, v));
form.append('file', file); // must be last
await fetch(url, { method: 'POST', body: form });
await fetch('/uploads/complete', { method: 'POST', body: JSON.stringify({ key }) });
```

## Core moves
- Presigned POST (not PUT) when you need `content-length-range` enforced by S3.
- Server picks the key (random UUID); never trust client file names in paths.
- After upload, verify with `HeadObject` (size, type) and sniff magic bytes; scan with ClamAV for user-to-user sharing.
- Keep buckets private; serve via CloudFront or R2 public domain with signed URLs for private files.
- Bucket CORS: allow only your origins and `POST`, expose `ETag`.
- Large files over 100 MB: multipart upload with presigned part URLs and resume support.
- Lifecycle rule to delete `pending` uploads never completed after 1 day.

## Pitfalls
- Trusting `Content-Type` from the client to decide rendering; serve user files from a separate domain with `Content-Disposition: attachment` for unknown types.
- SVG uploads can carry scripts. Disallow or sanitize.
- Public-read buckets leak everything with one guessed key.

## Done when
- [ ] A 50 MB file is rejected by S3 when the limit is 10 MB.
- [ ] Expired URLs (after 5 min) fail.
- [ ] Bucket has Block Public Access enabled.
- [ ] Orphan pending uploads are cleaned up automatically.
