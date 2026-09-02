# Changelog — FindBook Landing Page

All notable changes to this project will be documented here.
Format: `## [version] — YYYY-MM-DD`

---

## [Unreleased]

### Changed
- **App renamed from FindMyBook to FindBook** across all UI copy, metadata, and localization dictionaries (all 10 locales). `localStorage` keys `findmybook-theme` and `findmybook_locale` renamed to `findbook-theme` and `findbook_locale`. Domain (`findmybook.app`), Firebase hosting site (`findmybook-aiscanner`), and the App Store URL remain unchanged.

---

## [0.1.1] — 2026-05-11

### Added
- **Favicon & OG image** generated from iOS `BookScannerIcon.png` (1024×1024 source):
  - `public/favicon.png` — 64×64px, browser tab icon
  - `public/apple-touch-icon.png` — 180×180px, iOS home screen
  - `public/og-image.png` — 1024×1024px, shared link preview (WhatsApp, iMessage, etc.)
- **README** updated with Firebase hosting deploy instructions (site `findmybook-aiscanner`, port 3015)

### Changed
- `layout.tsx` metadata: `icons.icon` → `/favicon.png`, OG image dimensions corrected to 1024×1024, Twitter card switched to `summary` (correct for square images)

### Removed
- Stale `src/app/favicon.ico` and `public/favicon.svg` (create-next-app defaults)

---

## [0.1.0] — 2026-05-08

### Added
- **Initial landing page scaffold** — Next.js 16 App Router, `output: 'export'`, Tailwind CSS, Turbopack
- **i18n — 10 locales** (no library): `en`, `ar`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `pt`, `zh`
  - Locale routing via `[locale]` segment with `generateStaticParams`
  - RTL support for Arabic via `document.documentElement.dir`
  - `getDictionary()` with per-locale JSON files in `src/dictionaries/`
  - `LanguageSelector` component in Navbar
- **Dark / light / system theme** — Tailwind dark mode, `findmybook-theme` localStorage key, flash-prevention inline script
- **Landing page sections:**
  - `Hero` — headline, App Store badge, scan animation, phone frame
  - `HowItWorks` — step-by-step feature walkthrough
  - `InputMethods` — scan, search, manual entry
  - `SmartFeatures` — AI-powered features highlight
  - `Platforms` — iOS, iPadOS, macOS, visionOS
  - `Testimonials` — social proof
  - `Pricing` — free vs pro plans
  - `CTA` — download call to action
  - `PrivacyStrip` — privacy/trust signals
- **Shared layout** — `Navbar` (language selector, theme toggle, App Store CTA), `Footer`
- **Pages:** `/[locale]` (landing), `/[locale]/privacy`, `/[locale]/terms`
- **Root redirect** — `(root)/page.tsx` client-side locale detection (localStorage → `navigator.languages` → `en`)
- **OG metadata** — `generateMetadata` with `alternates.languages` for all 10 locales
- **`not-found.tsx`** — locale-aware 404 with Go Home link
- **UI components:** `AppStoreBadge`, `PhoneFrame`, `ScanAnimation`
