---
id: db-firestore
title: Cloud Firestore
category: databases
tags: [firestore, firebase, security-rules, realtime, mobile, nosql]
summary: Build on Firestore with sound collection design, security rules, composite indexes, the emulator and cost-aware queries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cloud Firestore

**Use when:** a mobile or web app on Firebase needs realtime sync, offline support and direct
client access guarded by security rules.

## Quick start
```bash
npm i -g firebase-tools            # (ask first)
firebase init firestore
firebase emulators:start --only firestore,auth
```
```js
import { getFirestore, collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
const db = getFirestore(app);
const q = query(collection(db, "users", uid, "orders"),
  where("status", "==", "paid"), orderBy("createdAt", "desc"), limit(20));
const snap = await getDocs(q);
```

## Snippet: security rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/orders/{orderId} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow create: if request.auth.uid == uid
        && request.resource.data.total is number && request.resource.data.total >= 0;
    }
  }
}
```

## Core moves
- Shape data around screens: one query per screen, denormalize names you display.
- Subcollections (`users/{uid}/orders`) make per user rules simple.
- Queries mixing equality and order or range need composite indexes; keep them in
  `firestore.indexes.json` and deploy with `firebase deploy --only firestore:indexes` (ask first).
- Paginate with `startAfter(lastDoc)`, not offsets; offsets still bill skipped reads.
- Use `getCountFromServer()` and aggregation queries instead of reading every doc to count.
- Batched writes and transactions for multi document changes; keep batches at 500 writes or fewer.
- Test rules with the emulator and `@firebase/rules-unit-testing` in CI.

## Pitfalls
- Rules are not filters: a query must only be able to match docs the user may read, or it fails.
- One document sustains about 1 write per second; shard counters across N docs.
- Monotonic ids or timestamps in an indexed field cap write throughput; use auto ids.
- Documents max out at 1 MiB; do not keep growing arrays in a single doc.
- Each `onSnapshot` listener bills reads for every change it receives; detach on unmount.

## Done when
- [ ] Rules deny by default and every collection has explicit rules with tests.
- [ ] All queries used by the app have their composite indexes committed.
- [ ] No client query relies on offsets or full collection reads.
- [ ] Budget alerts are set in the Google Cloud console.
