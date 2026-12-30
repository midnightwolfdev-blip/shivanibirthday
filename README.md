# Shivani Birthday World ✨

A static, responsive birthday microsite for Shivani. No build step or dependencies are required.

## Preview locally
Open `index.html` in a browser. For best results use a local static server (for example `python -m http.server 8000`) and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a **public** repository named `shivanibirthday` under your GitHub account.
2. Upload the contents of this folder to the repository root (keep the `photos/` folder).
3. In GitHub, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Wait for the Pages deployment. The URL will be `https://midnightwolfdev-blip.github.io/shivanibirthday/`.

## Edit later
- Birthday note and age: `index.html` and `BIRTHDAY_MESSAGE` / `STORY_SCRIPT` in `script.js`.
- Story lines and captions: edit the `STORY_SCRIPT` array in `script.js`.
- Gallery: update the `photos` and `captions` arrays in `script.js`; add image files to `photos/`.
- Hero / memory image choices: change the `src` values in `index.html`.

## Important limitations
The password gate is a playful client-side reveal, not real access control. The password is visible in the JavaScript source and must not be used to protect confidential content. All photos in a public GitHub Pages repository are public. Story narration uses the browser's built-in speech synthesis voices, which vary by device and are not a studio-produced voiceover. The cartoon story scene is a CSS illustration.
