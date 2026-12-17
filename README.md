# NAMI LEARN v0.2 — accessibility and learning prototype

## Added in v0.2
- Device text-to-speech using `expo-speech` for sample English lesson text.
- Stop audio control.
- Sample lesson content and learning objectives.
- Mark lesson complete (session-only).
- Sample quiz with feedback and session score.
- Read question and options aloud.
- Large-text and high-contrast preferences.
- Screen-reader labels, selected states and navigation announcements.
- English, Hausa, Nupe and Gwari preference selector.

## Important limitations
This is still a prototype, not a production-ready educational app.
- Text-to-speech depends on voices installed and supported by the Android device. English Nigeria (`en-NG`) may not be installed; configure a suitable English voice in Android text-to-speech settings if playback fails.
- Hausa, Nupe and Gwari translations and narration are not implemented. Selecting them currently changes the saved-in-screen preference only.
- Lesson topics and text are sample content, not a verified official JSS3 first-term scheme of work.
- Progress and preferences are not persisted after the app closes.
- No Supabase backend, login, offline downloads, teacher portal or AI tutor yet.
- Accessibility still needs testing on the target Huawei device with TalkBack and with blind/low-vision learners.

## Run on a development computer
Install a current Node.js LTS release, then:

```bash
npm install
npx expo install --check
npx expo start
```

For a device installable build, use Expo Application Services (EAS) Build or a compatible local Android build environment. Confirm the selected Expo SDK's minimum Android version before building. The target phone is Huawei Android 8.1; test compatibility on the actual device before committing to this SDK for production.

## App identity
- Name: NAMI LEARN
- Android application ID: com.namilearn.education (provisional)
- Version: 0.2.0
- Sponsorship: proposed, not approved

Keep lessons politically neutral. Do not add sponsor photos, party logos, campaign slogans or endorsement claims without written authorisation.
