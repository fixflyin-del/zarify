# ZARIFLY Android APK & Animated Splash Screen Guide

Your ZARIFLY storefront is configured as both an **installable Mobile App (PWA)** and a complete **Capacitor Android project (`/android`)** featuring an animated Mughal-Zari splash screen and custom ZARIFLY metallic gold app icons.

## Option 1: Automatic Cloud APK Build (No Android Studio Needed)
1. Push this project to GitHub.
2. Open the **Actions** tab in your GitHub repository and select **Build ZARIFLY Android APK** (`.github/workflows/build-apk.yml`).
3. Download the **`zarifly-android-debug-apk`** artifact (`app-debug.apk`) and install it on any Android phone.

## Option 2: Build APK Locally with Android Studio or Gradle
1. Sync the latest web build & animated splash screen into Android:
   ```bash
   npm run android:sync
   ```
2. Open `/android` in **Android Studio** -> **Build** -> **Build Bundle(s) / APK(s)** -> **Build APK(s)**, OR build via terminal (with Java 21 + Android SDK installed):
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   Your `.apk` will be generated at:
   `android/app/build/outputs/apk/debug/app-debug.apk`

## Option 3: Instant Install Directly from Phone Browser
Open ZARIFLY in Chrome (Android) or Safari (iOS) and tap **Install App** inside the menu drawer or footer to install directly onto your home screen with full-screen standalone launch and the animated intro.
