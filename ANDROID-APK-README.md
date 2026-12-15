# Mohsin Toolkit Android APK build

This adds a native Android WebView shell around the existing Mohsin Toolkit website.

- App: Mohsin Toolkit
- Developer: Mohsin Khan
- Application ID: `com.smarthacker.mohsintoolkit`
- Minimum Android: 6.0 (API 23)
- Target SDK: 35 (Android 15)
- Build output: `android/app/build/outputs/apk/debug/app-debug.apk`

The GitHub Actions workflow builds a debug APK and publishes it as a workflow artifact. The app bundles the website files locally, so its included tools do not require a web server or internet connection. External HTTP(S) links open in the browser.

To build: push this folder and workflow to GitHub, then open **Actions → Build Mohsin Toolkit APK → Run workflow**. Download the `Mohsin-Toolkit-Android-APK` artifact and extract `app-debug.apk`.

A debug APK is suitable for testing and direct installation. For a public Play Store release, create a separately signed release build with a protected signing key.
