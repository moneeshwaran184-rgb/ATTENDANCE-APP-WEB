PLACE YOUR SIGNED RELEASE APK HERE

Filename to use: rollcall-release.apk

IMPORTANT:
- Do NOT place app-debug.apk here.
- Do NOT place your .keystore / .jks file, keystore.properties, or passwords here.
- After placing rollcall-release.apk in this folder, calculate its SHA-256 hash:
    Get-FileHash ".\downloads\rollcall-release.apk" -Algorithm SHA256
- Then open app.js and update ROLLCALL_CONFIG at the top of the file:
    apkUrl: './downloads/rollcall-release.apk',
    apkReady: true,
    apkSize: 'YOUR_REAL_SIZE_MB',
    apkSha256: 'YOUR_REAL_SHA256_HASH',
