---
id: app-push-notifications
title: Push notifications (FCM and APNs)
category: apps
tags: [push, fcm, apns, firebase, notifications, expo-notifications]
summary: Send push notifications to Android and iOS with Firebase Cloud Messaging HTTP v1 and APNs, with token storage, topics and deep-link payloads.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Push notifications (FCM and APNs)

**Use when:** you need order updates, chat messages or offers delivered to phones when the app is closed.

## Quick start: Setup
- Firebase project, add Android and iOS apps, download `google-services.json` and `GoogleService-Info.plist`.
- Apple Developer, Keys, create an APNs Auth Key (.p8), upload it to Firebase, Project settings, Cloud Messaging.
- Xcode: enable Push Notifications and Background Modes, Remote notifications.

## Client: get permission and token (React Native Firebase)
```ts
import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from 'react-native';

export async function registerPush(userId: string) {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  }
  const status = await messaging().requestPermission();
  if (status === messaging.AuthorizationStatus.DENIED) return;
  const token = await messaging().getToken();
  await api.post('/v1/devices', { token, platform: Platform.OS, locale: 'ar' });
  messaging().onTokenRefresh((t) => api.post('/v1/devices', { token: t, platform: Platform.OS }));
}
messaging().onNotificationOpenedApp((m) => router.push(m.data?.link ?? '/'));
```

## Server: FCM HTTP v1 with firebase-admin
```bash
npm i firebase-admin   # (ask first)
```
```ts
import { initializeApp, cert } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';
initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)) });

export async function notifyOrderShipped(userId: string, orderId: string) {
  const tokens = await db.device.tokensFor(userId);
  if (!tokens.length) return;
  const res = await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title: 'طلبك في الطريق', body: `الطلب ${orderId} خرج للتوصيل` },
    data: { link: `/orders/${orderId}`, type: 'order.shipped' },        // strings only
    android: { priority: 'high', notification: { channelId: 'orders' } },
    apns: { payload: { aps: { sound: 'default', 'thread-id': 'orders' } } },
  });
  res.responses.forEach((r, i) => {
    if (r.error?.code === 'messaging/registration-token-not-registered') db.device.remove(tokens[i]); // prune dead tokens
  });
}
```

## Core moves
- Ask for permission at a meaningful moment (after the first order), not on first launch; iOS allows asking only once.
- Store tokens per device with user id, platform, locale and last seen; delete on logout and on unregistered errors.
- Android 8+: create notification channels (`orders`, `offers`) so users can mute marketing but keep order updates.
- Put a deep link in `data` and route on tap (see `app-deep-links`).
- Topics (`/topics/offers-ar`) for broadcast; per-token sends for personal messages.
- Send from a queue with retries; respect quiet hours in `Asia/Riyadh` for marketing.
- Expo apps: `expo-notifications` plus Expo push service, or native FCM tokens via `getDevicePushTokenAsync`.

## Pitfalls
- Legacy FCM server keys and the legacy HTTP API are shut down; use HTTP v1 with a service account.
- Data values must be strings; numbers fail the request.
- iOS simulator push needs Xcode 14+ on Apple silicon; test on a real device before release.

## Done when
- [ ] Notifications arrive on real Android and iPhone devices with the app killed.
- [ ] Tapping opens the right screen.
- [ ] Dead tokens are pruned automatically.
- [ ] Users can opt out of marketing channels without losing order updates.
