---
id: app-store-release
title: App Store and Google Play release checklist
category: apps
tags: [app-store, google-play, release, testflight, fastlane, aab]
summary: Ship to the Apple App Store and Google Play with signing, TestFlight and testing tracks, store listings in Arabic, privacy forms and staged rollout.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# App Store and Google Play release checklist

**Use when:** preparing the first store submission or any production release of a mobile app.

## Quick start: Build and upload
```bash
# Expo / EAS
eas build --platform all --profile production
eas submit --platform ios --latest        # to App Store Connect / TestFlight (ask first)
eas submit --platform android --latest    # to Play internal track (ask first)

# fastlane (native projects)
fastlane ios beta        # gym + pilot to TestFlight
fastlane android deploy  # gradle bundleRelease + supply to a track
```
```ruby
# fastlane/Fastfile
lane :deploy do
  gradle(task: "bundle", build_type: "Release")
  upload_to_play_store(track: "production", rollout: "0.1", aab: "app/build/outputs/bundle/release/app-release.aab")
end
```

## Apple checklist
- [ ] Bundle id, version (`1.4.0`) and build number (incremented every upload).
- [ ] App Privacy "nutrition label" matches what SDKs collect; `PrivacyInfo.xcprivacy` manifest included with required reason APIs.
- [ ] Sign in with Apple offered if any third-party social login exists (Guideline 4.8).
- [ ] Account deletion inside the app if users can create accounts (5.1.1(v)).
- [ ] Demo account and notes for the reviewer; screenshots for 6.9" and 13" iPad if supported.
- [ ] Arabic localization of name, subtitle (30 chars), keywords (100 chars), description, and screenshots.
- [ ] Export compliance: `ITSAppUsesNonExemptEncryption = NO` when only standard HTTPS is used.

## Google checklist
- [ ] Android App Bundle (AAB) signed with the upload key; Play App Signing enabled. Keep the upload keystore backed up.
- [ ] `targetSdkVersion` meets the current Play requirement (API 35 for new apps and updates in 2025, rising yearly).
- [ ] Data safety form, content rating questionnaire, target audience, ads declaration.
- [ ] New personal developer accounts must run a closed test with at least 12 testers for 14 days before production.
- [ ] Store listing in Arabic and English; feature graphic 1024x500; screenshots.
- [ ] Staged rollout: 10 percent, watch crash-free rate and ANRs in Android vitals, then 50, then 100.

## Core moves
- Version name for humans (`1.4.0`), build number or `versionCode` for stores, always increasing; automate with `eas.json` `autoIncrement` or fastlane `increment_build_number`.
- Release candidates go through TestFlight external testing and Play internal or closed testing first.
- Keep release notes per language in `fastlane/metadata` so they are reviewed in pull requests.
- Monitor crash-free sessions (target above 99.5 percent) before widening rollout (see `app-crash-reporting`).
- Phased release on iOS (7 days) and halt if metrics drop.

## Pitfalls
- Losing the Android upload key: recoverable only through Play support; losing a non-Play-signed key is fatal.
- Rejections for placeholder content, broken login for reviewers, or links to external payments for digital goods.
- Forgetting to bump the build number makes the upload fail.

## Done when
- [ ] Build is live on TestFlight and a Play testing track and smoke-tested on real devices.
- [ ] All store forms (privacy, data safety, ratings) are complete and accurate.
- [ ] Staged rollout plan with crash thresholds is written.
- [ ] Signing keys and store credentials are backed up in the team vault.
