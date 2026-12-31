# Rabbit Savvy
Rabbit Savvy is a comprehensive, independently authored rabbit-study companion for 4-H exhibitors, breeders, and serious rabbit people. The Android app works offline with 50 free questions, and one payment unlocks the full bank. The website has the full bank free until the Google Play launch.

Rabbit Savvy is independent practice material, not an official licensing product. Verify current show standards and registration material against official resources.

Choose a player and study level after the welcome screen. More settings offers round and topic choices. During a round, Home pauses play; the reading switch stops automatic reading, and available device voices can be selected on the setup screen.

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

Every question needs its own `id`, `topic`, and `studyTrack`. Give new questions a new `id` and never change or reuse an existing one, because saved missed questions and unfinished rounds depend on it. The `// Question` comments are only a running count. Give look-alike questions the same optional `series` value so a round holds only a few of them.

`questions:validate` checks for missing or duplicate IDs, malformed or duplicate prompts, sequential question markers, valid topic/track metadata, and the 50 free questions set by `freeQuestionPlan` in `questions.js`.

## Android and Google Play

Rabbit Savvy is packaged as an offline Android app through Capacitor. `build-web.js` turns purchases on for the Android build through `app-config.js`; the website does not load that file, so it stays free. The internet is only needed to buy or restore; the unlock is then saved on the device.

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
- Create the one-time `full_question_bank` product in Play Console at $24.99 and test purchase and Restore Purchase on a physical Android device using an internal testing track.
- Configure a signing key outside this repository and produce a signed `.aab`.
- Complete the artwork in [store-listing/assets/README.md](store-listing/assets/README.md).

The Play listing copy and setup checklist are in [store-listing/GOOGLE-PLAY.md](store-listing/GOOGLE-PLAY.md). Do not commit signing keys or passwords.
