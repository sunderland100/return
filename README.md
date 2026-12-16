# Return of the Light — V2

A mobile-first, installable countdown app with a cinematic landscape and a simple selector. Only one countdown is shown at a time: tap **Solstice** or **Return**.

## Countdown targets
- Solstice: 21 December 2026 at 20:50:07 GMT.
- Return: 1 February 2027 at 00:00:00 GMT.

Both are fixed UTC instants, so the countdown reaches the same moment regardless of the phone's timezone.

## Publish with GitHub Pages
1. Download and extract this ZIP.
2. Upload the **contents** of the extracted folder to the root of your GitHub repository. Keep the `assets` and `icons` folders intact.
3. Commit the files.
4. In GitHub, open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
6. Open the GitHub Pages URL when it appears.

## Install on iPhone
Open the published HTTPS page in Safari, tap **Share → Add to Home Screen**.

## Notes
The landscape is stored locally in `assets/`, so it loads offline after the first successful visit. Google Fonts are optional; the app uses elegant system fallbacks if offline.
