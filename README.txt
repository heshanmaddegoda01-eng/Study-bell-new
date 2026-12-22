STUDY BELL V2 — Free, offline-ready installable web app

FILES
- index.html: app
- manifest.webmanifest: install metadata
- sw.js: offline cache
- icon.svg: app icon

FREE HOSTING (HTTPS)
Recommended: GitHub Pages (free for public repositories).
1. Sign in to GitHub and create a new PUBLIC repository, e.g. study-bell.
2. Upload the four files from this folder to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment choose Deploy from a branch; select main and /(root), then Save.
5. Wait for the Pages URL shown there (https://YOUR-USERNAME.github.io/study-bell/).
6. Open that URL in Chrome on Android. Menu ⋮ → Install app (or Add to Home screen).
7. Open Study Bell and tap Notifications enable; allow permission.

The GitHub Pages service provides HTTPS automatically. GitHub Free Pages is for public repositories; do not upload private information or passwords. The app stores timetable data locally in this browser/device and does not upload it to GitHub.

OTHER FREE HOST OPTION
Cloudflare Pages also has a free plan and HTTPS; use its dashboard to create a Pages project and upload/deploy the static site files. Free plan limits can change, so check its current pricing page.

IMPORTANT ALARM LIMIT
A browser/PWA cannot guarantee exact alarms when Android suspends or kills it, when the browser is force-stopped, or when the phone is off. Keep the app open for in-app alerts and set critical backup alarms in the phone Clock app. Exact background alarms require a native Android app.

The first timetable is prefilled from the timetable image supplied by the user. Some Sinhala labels may need correction because the text was read from an image; edit them inside the app. You can create multiple separate timetables, rename/switch/delete them, and each one has its own tasks.
