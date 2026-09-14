# KVM Home Lift — Admin App

A Flutter app version of your admin website (login, enquiries, products,
projects, settings), built from the files you shared:
`layout.tsx`, `page.tsx` (enquiries), `Products.tsx`, `Projects.tsx`.

---

## 1. Project structure (where everything lives)

```
lib/
  main.dart                 → app entry point
  core/
    constants/api_constants.dart  → EDIT THIS: your API base URL
    theme/app_theme.dart          → colors (navy + gold, from your site)
  models/                   → Enquiry, Product, Project (match your API JSON)
  services/                 → talks to your API (api_client, auth_service, ...)
  providers/                → app state (one per feature, uses ChangeNotifier)
  screens/                  → one file per screen (login, dashboard, ...)
  widgets/                  → small reusable pieces (status badge, loaders)
assets/icon/app_icon.png    → your KVM logo, used as the app icon
pubspec.yaml                → dependencies + app icon config
```

Each screen only talks to its matching provider, and each provider only
talks to its matching service. To change how data is fetched, edit the
`services/` file. To change how it looks, edit the `screens/` file. You
shouldn't need to touch both at once.

---

## 2. What was built from your files vs. assumed

Confirmed and matched exactly to your code:
- **Enquiries** — list, search, status filter, view detail, change status
  (`PATCH /api/enquiries`), delete (`DELETE /api/enquiries?id=`) — copied
  directly from your `admin/enquiries/page.tsx`.
- **Logout** — `POST /api/auth/logout`, from `layout.tsx`.
- **Products / Projects (view only)** — `GET /api/products` and
  `GET /api/projects`, from `Products.tsx` / `Projects.tsx`.

Assumed (you didn't send these pages, so flag these for a follow-up):
- **Login** (`admin/login/page.tsx` wasn't included) — the app posts
  `{ "email": ..., "password": ... }` to `/api/auth/login`. If your real
  form uses different field names, edit `lib/services/auth_service.dart`.
- **Products / Projects — add, edit, delete** — your `admin/products` and
  `admin/projects` pages weren't included, only the public read-only
  versions. The app currently shows these as view-only lists. Send me
  those two files and I'll wire up full editing the same way Enquiries
  works.

---

## 3. Before you run it

Install requirements on your computer:

| Tool | Why | Check with |
|---|---|---|
| Flutter SDK (3.22+) | builds the app | `flutter --version` |
| Android Studio (for Android) | Android SDK + emulator | — |
| Xcode (Mac only, for iOS) | iOS build tools | `xcode-select -p` |
| A physical phone or emulator | to test | — |

Install Flutter: https://docs.flutter.dev/get-started/install

Then, from this project folder, run this **first, one-time step** —
it generates the native Android/iOS runner folders that aren't
included here (Xcode project, Gradle files, etc. are large generated
files, not something to hand-write):

```bash
flutter create .
```

This is safe — it fills in only what's missing and won't overwrite
`lib/`, `pubspec.yaml`, or the `AndroidManifest.xml` already provided.

Then install the packages:

```bash
flutter pub get
```

### Set your API URL
Open `lib/core/constants/api_constants.dart` and set `baseUrl`. Since
your site isn't deployed yet, it currently points at
`http://10.0.2.2:3000` (this is how the Android emulator reaches your
computer's `localhost:3000`). Once you deploy, change it to your real
domain, e.g. `https://kvmhomelift.com`.

### Generate the app icon
Your logo is already in `assets/icon/app_icon.png`. Generate all the
platform-specific icon sizes with:

```bash
flutter pub run flutter_launcher_icons
```

### Run it
```bash
flutter run
```

---

## 4. Publishing checklist

### Android (Google Play)
1. Create a signing key:
   ```bash
   keytool -genkey -v -keystore ~/kvm-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias kvm
   ```
2. Create `android/key.properties` (don't commit this file) with the
   keystore path, alias, and passwords.
3. Set your package name in `android/app/build.gradle`
   (`applicationId`) — you said you'd pick your own; a placeholder like
   `com.kvmhomelift.admin` is currently used elsewhere in docs/comments.
4. Build the release bundle:
   ```bash
   flutter build appbundle --release
   ```
5. Create a [Google Play Console](https://play.google.com/console)
   account (one-time $25 fee), create an app listing, upload the
   `.aab` from `build/app/outputs/bundle/release/`, fill in the store
   listing (screenshots, description, privacy policy URL — required),
   and submit for review.

### iOS (Apple App Store) — requires a Mac
1. Enroll in the [Apple Developer Program](https://developer.apple.com/programs/)
   ($99/year).
2. Set your Bundle ID in Xcode (`Runner` target → Signing & Capabilities).
3. Build:
   ```bash
   flutter build ipa --release
   ```
4. Upload via Xcode Organizer or `xcrun altool`, then submit in
   [App Store Connect](https://appstoreconnect.apple.com).

### Both platforms will ask for
- A **privacy policy URL** (required even for a simple admin app —
  you can add a short page to your website).
- App name, description, and screenshots.
- A support email/contact.

---

## 5. Maintaining this later

- **New feature/screen** → add a file in `screens/`, and a matching
  `provider/` + `service/` if it needs its own data.
- **API field changed** → update the matching file in `models/` (e.g.
  a new Enquiry field goes in `models/enquiry.dart`).
- **Colors/branding changed** → only `core/theme/app_theme.dart`.
- **Domain goes live** → only `core/constants/api_constants.dart`.
