# متابعتي (Motabaeti)

Personal diet and training tracker, built as a small web app that is added to the iPhone Home Screen.

- No personal data lives in this repository. The app reads and writes a separate private repository (`health-sync`) with an access key that is stored on the device only.
- Health data moves through iOS Shortcuts: watch data goes to `health-sync/daily/`, and requests from the app wait in `health-sync/inbox/` until the next sync.
- Stage 1 (this version): app shell, 5 glass themes, light/dark/auto, Arabic and English, two Today layouts, sync status and a two-way sync test.
- Next stages: food logging, training with the exercise library, weight.

Plain HTML, CSS and JavaScript. No build step, no third-party scripts.
