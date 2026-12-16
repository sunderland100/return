# Return of the Light — V1

A simple, mobile-first, installable countdown app with two destinations:
- **Solstice** — 21 December 2026
- **Return** — 1 February 2027

## Files
- `index.html` — page structure
- `styles.css` — visual design
- `app.js` — countdown logic and target dates
- `manifest.webmanifest` — installable app metadata
- `service-worker.js` — basic offline caching
- `icons/sun.svg` — app icon

## Put it on GitHub
1. Create a new repository called `return-of-the-light` (or your preferred name).
2. Upload the contents of this folder. `index.html` must be in the repository's top level, not inside another folder.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for GitHub Pages to publish, then open the URL it gives you.

## Install on your phone
Open the published HTTPS site in Safari on iPhone. Tap **Share → Add to Home Screen**. The app will then open in its own window. (The first visit needs an internet connection so the files can be cached.)

## Important: check the target times
V1 currently counts down to **midnight at the start of each displayed date**, using the phone's local timezone. If you want the countdown to reach the exact astronomical solstice moment, or a particular clock time, change the `target` values in `app.js` before publishing.

## Updating later
Make changes to the files and commit them to GitHub. GitHub Pages republishes automatically. If the phone keeps showing an older version after an update, close the app fully and reopen it; the service worker cache may need a refresh.
