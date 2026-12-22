STUDY BELL V5 — Smart Timetable Scanner

Upload a timetable photo in the Smart Timetable Scanner section.
The app uses Tesseract.js OCR (English text recognition) loaded from a CDN on first scan.
It extracts lines containing times, then shows editable rows for day, start/end time, task title, category and alarm sound.
Review every row before importing; OCR is not guaranteed to read Sinhala text, table columns or day labels correctly.
This scanner is an assistive draft tool, not automatic guaranteed interpretation. The app does not send the uploaded image to your server; OCR runs in the browser, but the OCR engine/script and language data require internet on first use.

Upload these files to the root of your existing GitHub repository, replacing index.html and sw.js. Keep manifest.webmanifest and icon.svg as they are unless you want to update the icon separately.

Alarm limitation: browser/PWA alarms are not guaranteed when Android suspends/kills the app or the phone is off. Native Android alarms are needed for dependable background and reboot behavior.
