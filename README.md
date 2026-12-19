# RollCall Website

Static, lightweight pixel-art landing page for **RollCall — Offline Class Attendance (Android)**.

## Files
- `index.html` — Main website page
- `styles.css` — Retro pixel-art theme & responsive layout
- `app.js` — Easy-to-edit `ROLLCALL_CONFIG`, interactive pixel classroom scene, stat bars, and screen preview lightbox
- `assets/` — Custom pixel-art SVG icons, wordmark, and feature illustrations
- `assets/screenshots/` — Optional drop-in folder for real Android phone screenshots
- `downloads/` — Drop-in folder for your signed release APK (`rollcall-release.apk`)

## Preview Locally
Open a terminal in this folder and run any of:
```powershell
python -m http.server 8080
```
or double-click `index.html` directly (serving over HTTP is best for testing downloads).

## Attach Your Signed Release APK
1. Build and sign your release APK in Android Studio (**Build → Generate Signed Bundle / APK**) using a private keystore kept **outside** this folder.
2. Never place `app-debug.apk`, `.keystore`, `.jks`, or password files in `downloads/`.
3. Copy the signed APK to `downloads/rollcall-release.apk`.
4. Calculate exact size and SHA-256 in PowerShell:
   ```powershell
   (Get-Item .\downloads\rollcall-release.apk).Length
   Get-FileHash .\downloads\rollcall-release.apk -Algorithm SHA256
   ```
5. Update `ROLLCALL_CONFIG` at the top of `app.js`:
   ```js
   apkReady: true,
   apkUrl: './downloads/rollcall-release.apk',
   apkSize: '21.4 MB',
   apkSha256: 'YOUR_SHA256_HERE',
   ```

## Publish Online
Because this is a pure static site with zero build step, you can deploy the folder directly to:
- **GitHub Pages** (push to a repo → Settings → Pages → Deploy from branch)
- **Netlify Drop** (drag and drop the folder at app.netlify.com/drop)
- **Cloudflare Pages** or **Vercel** (static site, no build command, output directory `.`)

> Note: Keep your signing keystore and passwords completely outside the website repo.
