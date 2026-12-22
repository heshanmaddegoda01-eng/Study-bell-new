STUDY BELL V6 — ANDROID + iOS PWA

This is an update to the V5 Smart Timetable Scanner PWA.
It adds iOS Home Screen web-app metadata, an Apple touch icon, PNG app icons, safe-area spacing, and a refreshed service-worker cache.

UPDATE YOUR EXISTING GITHUB PAGES SITE
1. Extract this ZIP.
2. Open your Study-bell GitHub repository.
3. Upload/replace ALL files from this folder in the repository root:
   index.html
   manifest.webmanifest
   sw.js
   icon.svg
   icon-192.png
   icon-512.png
   apple-touch-icon.png
4. Commit the changes and wait for GitHub Pages to publish.
5. On Android, open the site in Chrome and use Install app / Add to Home screen.
6. On iPhone/iPad, open the site in Safari, tap Share, choose Add to Home Screen, then tap Add.

IMPORTANT iOS NOTES
- Use Safari for installation; other iOS browsers may not show the same install flow.
- Web Push notifications on iPhone/iPad require iOS/iPadOS 16.4+ and the site must be added to the Home Screen. Notification permission must be requested after a user action.
- This project currently uses local notifications while the page is active; it does NOT include a push server. Therefore it cannot send scheduled push notifications while closed.
- Browser/PWA alarms are not guaranteed when the app is closed, suspended, or the phone is off. Use the built-in Clock app for critical alarms.
- Timetable data is stored locally in the browser on each device; it does not automatically sync between Android and iPhone.

Keep the site on HTTPS. GitHub Pages provides HTTPS for its published site.
