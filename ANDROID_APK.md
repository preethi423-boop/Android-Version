# Building the Standalone Namma Spot Android APK (UI-Redesign)

This Android application is **100% standalone** and runs completely independently on the device:

- **Zero website hosting required** — does **not** connect to `godinexus.com`, `lovable.app`, Hostinger, or Supabase.
- **Bundled locally inside the APK** — Capacitor serves the compiled SPA (`dist/`) directly from `android/app/src/main/assets/public` at `https://localhost`.
- **All UI-Redesign features work natively on-device**:
  - Interactive map, paginated place search, 3-char autocomplete, nearby parking, EV car/bike charging, Hotels & stays, street food, shopping, attractions, reviews & photos (directly via Google Maps/Places/Routes APIs).
  - Animated Full Route flow, EV Route planner (150 km stops), corridor-aware On-the-Way food search, Custom Tour planner, Seasonal Tours, and Road Trips Today (pre-seeded with 5 Karnataka road trips + local Admin CRUD, Easy Trip Creator, HTML Guide Upload, Saved Plans, Favorites, and Notifications persisted in on-device storage).
  - Native Android hardware Back button handling, GPS location permissions, and `nammaspot://` deep links.

## Option 1: Build APK on Your Machine (Fastest)

Requires **Node.js 18+**, **Java 17/21**, and **Android Studio / Android SDK** (`ANDROID_HOME` set).

```bash
# Quick installable debug APK (no keystore needed)
./scripts/build-apk.sh debug
# Output: android/app/build/outputs/apk/debug/app-debug.apk

# Release-signed APK
./scripts/build-apk.sh
# Output: android/app/build/outputs/apk/release/app-release.apk
```

Or open the `android/` folder directly in **Android Studio** and click **Build → Build Bundle(s) / APK(s) → Build APK(s)** (the pre-built web bundle is already synced inside `android/app/src/main/assets/public/`!).

## Option 2: One-Click Cloud Build via GitHub Actions (Zero Local Setup)

1. Push this folder to a GitHub branch.
2. Open the **Actions** tab → **Build Standalone Android APK** → **Run workflow**.
3. Download the ready-to-install `namma-spot-standalone-debug-apk` artifact directly to your Android phone.

## Google Maps API Key

To enable live Google Maps, Places search, Photos, and Routes:

- **In-app**: Tap **Add your Google API key** on first launch and paste your Google Cloud API key (stored locally on the phone).
- **Or bake at build time**: Copy `.env.example` to `.env`, set `VITE_GOOGLE_MAPS_API_KEY=your_key`, then run `npm run build:android`.

Enable these 3 APIs on your Google Cloud project:
- **Maps JavaScript API**
- **Places API (New)**
- **Routes API**

If you use HTTP referrer restrictions on your key, allow `https://localhost/*` (Capacitor's local Android origin).