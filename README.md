# Rabbit Savvy
Rabbit Savvy is a comprehensive, independently authored rabbit-study companion for 4-H exhibitors, breeders, and serious rabbit people. The browser app works offline, and the full question bank is temporarily available without payment.

Rabbit Savvy is independent practice material, not an official licensing product. Verify current show standards and registration material against official resources.

## Development

- `questions.js` contains the browser question data.
- `app.js` contains quiz behavior, access rules, validation, and UI logic.
- `build-web.js` creates the offline browser bundle in `www/`.

Run these checks after changing questions or app behavior:

```powershell
npm run questions:validate
npm test -- --runInBand
npm run web:build
```

Every question needs its own `id`, `topic`, and `studyTrack`. Give new questions a new `id` and never change or reuse an existing one, because saved missed questions and unfinished rounds depend on it. The `// Question` comments are only a running count.

`questions:validate` checks for missing or duplicate IDs, malformed or duplicate prompts, sequential question markers, valid topic/track metadata, and exactly 10 free questions in each topic.

## Android and Google Play

Rabbit Savvy is packaged as an offline Android app through Capacitor. The current build temporarily provides full access and hides purchases; the billing code remains in place for later. To restore purchase gating, set `TEMPORARY_FREE_ACCESS` to `false` in `app.js` and complete the purchase setup and testing below.

```powershell
npm run android:sync
.\android\gradlew.bat -p android bundleRelease
```

The beta build command is also available for closed testing:

```powershell
npm run android:sync:beta
```

Before Play submission:

- Host [privacy-policy.html](privacy-policy.html) at a permanent public HTTPS URL.
- If purchases are re-enabled, create the one-time `full_question_bank` managed product in Play Console and test purchase and Restore Purchase on a physical Android device using an internal testing track.
- Configure a signing key outside this repository and produce a signed `.aab`.
- Complete the artwork in [store-listing/assets/README.md](store-listing/assets/README.md).

The Play listing copy and setup checklist are in [store-listing/GOOGLE-PLAY.md](store-listing/GOOGLE-PLAY.md). Do not commit signing keys or passwords.
