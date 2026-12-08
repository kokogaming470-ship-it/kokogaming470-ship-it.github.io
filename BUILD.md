# Arda Weather — build and release handover

Arabic (RTL), dark Android weather app built for Malek Hamed. Native APK, not a website.
Package: `eg.arda.weather`

Last shipped: **1.3.6** (versionCode **136**, tag `v1.3.6`).
APK asset name pattern: `arda-weather-<version>.apk`.

## What the app is

A single-activity WebView app. The UI is `index.html` + `style.css` + `app.js` bundled into
`assets/www`; `sw.js` is carried along. Native Java provides the bits a WebView cannot:
an `httpGet` bridge (CORS-free fetches for METAR / radar tile probing), a foreground
`WatchService` for background rain and earthquake alerts, and `Snd` for the notification tones.

Data sources are free and keyless: Open-Meteo (forecast), RainViewer (observed radar tiles),
aviationweather.gov METAR (ground station observations), USGS (earthquakes), BigDataCloud
(reverse geocoding), Esri (basemap). Provider credits and licence notes live in the in-app
"عن التطبيق والحقوق" sheet and in each release's notes.

## Build box layout (recreated per session)

| Path | What |
| --- | --- |
| `/downloads/android/jdk` | JDK 17 (`JAVA_HOME`) |
| `/downloads/android/bt/android-14` | Android build-tools 34 (aapt2, d8, zipalign, apksigner) |
| `/downloads/android/plat/android-35/android.jar` | Android platform jar |
| `/downloads/weather/` | WebView assets: `index.html`, `style.css`, `app.js`, `sw.js` |
| `/downloads/android/proj/` | Android project: `AndroidManifest.xml`, `src/`, `res/` |
| `/downloads/android/build.sh` | The build script |

The sandbox is disposable: `/downloads` does not survive. The durable copy of the web assets and
the Android project is `arda-weather-src.tar.gz.b64` in the private repo `arda-weather-build`
(base64 of a tar.gz holding `weather/` and `android/proj/`). Restore it before building:

```bash
base64 -d arda-weather-src.tar.gz.b64 > arda-weather-src.tar.gz
tar xzf arda-weather-src.tar.gz          # gives weather/ and android/proj/
```

The toolchain itself (JDK, build-tools, platform jar) is downloaded fresh; only the sources and
the signing key matter.

## Build steps

`build.sh` is the whole pipeline. With `JAVA_HOME` and `BT` set as in the table:

1. `aapt2 compile --dir res -o build/res.zip`
2. `aapt2 link -o build/base.apk -I $PLAT --manifest AndroidManifest.xml -R build/res.zip -A assets --java build/gen --auto-add-overlay`
3. `javac -nowarn -encoding UTF-8 -source 8 -target 8 -classpath $PLAT -d build/classes build/gen/eg/arda/weather/R.java $(find src -name '*.java')`
   (`-encoding UTF-8` is required: the sources and strings contain Arabic.)
4. `d8 --lib $PLAT --min-api 23 --output build/dex $(find build/classes -name '*.class')`
5. `zip -j unsigned.apk dex/classes.dex` onto a copy of `base.apk`
6. `zipalign -f 4 unsigned.apk aligned.apk`
7. sign (below), then `apksigner verify --print-certs` and check the certificate is the one listed here.

## Signing — the one thing that must never change

- Keystore file: `release.jks`, key alias **`arda`**. Store password and key password are the same.
- Certificate: `CN=Arda Weather, OU=Siyada71, O=Siyada71, L=Cairo, C=EG`
- Certificate SHA-256: `15:A5:56:8C:BE:BC:86:00:9B:BA:3F:8D:1A:59:2D:DA:12:91:E4:8B:F8:EE:07:EA:2D:D5:FB:4E:FD:FC:5C:55`
- Valid until 2056-11-29.

Sign:

```bash
$BT/apksigner sign --ks release.jks --ks-pass pass:$PASS --key-pass pass:$PASS \
  --out /downloads/arda-weather-<version>.apk build/aligned.apk
$BT/apksigner verify --print-certs /downloads/arda-weather-<version>.apk
```

**Every update must be signed with this same key.** Android refuses to install an APK whose
signature differs from the installed one; the user would have to uninstall and lose his data.
Never generate a new keystore.

Where the key and its password live:

- `release.jks` is kept in the **private** repository `arda-weather-build` on this account,
  stored as `release.jks.b64` (base64; the browser used to publish it could not complete a binary
  upload). Recreate it with `base64 -d release.jks.b64 > release.jks`. `SIGNING.md` in that repo
  repeats the alias, the fingerprint and the password location. The key is deliberately not in
  this public repo.
- The keystore password is stored in the user's **Instinct vault**, login entry named
  `Arda Weather APK signing keystore (alias arda)` (username field holds the alias `arda`).
  Retrieve it with the vault's copy-to-file action and read it inside the command that needs it;
  never print it, and do not leave a plaintext copy in the build directory.

## Release process

1. Bump `android:versionCode` and `android:versionName` in `AndroidManifest.xml`
   (versionCode = major*100 + minor*10 + patch, e.g. 1.3.6 → 136).
2. Build and sign as above; record `md5sum` and byte size of the APK.
3. Create a **new** release (tag `v<version>`) on `kokogaming470-ship-it/kokogaming470-ship-it.github.io`.
   Existing release assets cannot be replaced, so always publish a fresh release.
4. Attach the APK. GitHub prefixes the stored name with a number: in "Change this file's name"
   strip the prefix so the asset is exactly `arda-weather-<version>.apk`. Only the renamed
   path serves; the numeric-prefixed one returns 404.
5. Write the release notes in Arabic, user-facing, in the same voice as earlier releases.
6. Publish, then verify: the download URL returns 200,
   `https://github.com/kokogaming470-ship-it/kokogaming470-ship-it.github.io/releases/download/v<version>/arda-weather-<version>.apk`
   and its md5 matches the local APK.

## Verification without a device

No emulator or KVM is available on this box. The working substitute: serve the bundled
`assets/www` files to headless Chrome at 390x844 with a stubbed `AndroidBridge` object, and
drive the real files that go into the APK. Anything that needs the real device (foreground
service surviving in the background, notification sounds actually playing) can only be
confirmed by installing the APK.
