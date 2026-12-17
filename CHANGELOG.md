# Changelog — FindBook Landing Page

All notable changes to this project will be documented here.
Format: `## [version] — YYYY-MM-DD`

---

## [Unreleased]

### Added
- FAQ section on the home page (6 questions, 10 locales) with `FAQPage` structured data.
- `MobileApplication` and `Organization` JSON-LD on every localized page.
- Safari Smart App Banner (`apple-itunes-app`).
- `/{locale}/support` page. The app and the App Store description already linked to it and it returned 404.
- `src/lib/seo.ts`: one place for canonical, hreflang, Open Graph and JSON-LD.
- Own title and canonical for the privacy, terms and support pages, and hreflang alternates in the sitemap.

### Fixed
- Canonical, hreflang, Open Graph URLs, the sitemap and `robots.txt` pointed at `findmybook.app`, a domain that does not resolve. They now use `https://findbook.app` through a single `SITE_URL` constant.
- Pricing showed Pro at $4.99 a month. It now shows the real plans: Free with 5 credits, Plus $7.99 a month or $69.99 a year, Pro $14.99 or $129.99, packs from $1.99.
- Removed claims the app does not meet: "we never upload your photos", "no cloud upload required", offline identification, and the Apple TV and Apple Watch platforms.
- Removed the testimonials section. The three quotes had no source and the app has no App Store ratings yet.
- Footer "Press kit" link pointed at an anchor that does not exist.

### Changed
- Title, description and hero headline now lead with "AI book scanner", the term with measured App Store search volume (Astro export, 2026-10-10).
- Brand is written "Find Book" everywhere, matching the App Store name.
- App Store links no longer force the US storefront.
- Updated the shared support contact email to `hamzachaouki23@gmail.com`.
- Updated all app download CTAs to point to the live App Store listing at `https://apps.apple.com/us/app/id6747615982`.
- **PageSpeed performance pass (mobile 85 to 95, desktop 100).** Hero text and the front phone now paint from static HTML instead of waiting for framer-motion to fade them in. Screenshots, phone frame and app icon are resized WebP (about 1 MB of PNG down to about 235 KB). framer-motion loads through `LazyMotion` (`MotionProvider`) and the hero no longer uses it. Removed the non-composited `background-position` and blur-filter animations. Firebase Hosting now sends long `immutable` cache headers for `_next/static`, `/screens` and `/icons`. Added a modern `browserslist`.

### Added
- **Locale fallback for locale-less URLs.** `/privacy` and `/terms` are now real prerendered entry points that resolve the visitor's locale (saved preference, then browser language, then `en`) and forward to `/<locale>/privacy` and `/<locale>/terms`. They answer with `200` instead of `404`, so crawlers and App Store reviewers following a bare link land on real content.
- **Catch-all locale recovery on the 404 page.** Any path whose first segment is not a supported locale is rewritten to the visitor's locale, e.g. `/privacy` and `/xx/privacy` both reach `/en/privacy` for an English visitor. Paths already under a valid locale render a genuine 404, so there is no redirect loop.
- `src/components/LocaleRedirect.tsx`, a shared locale detection script used by the root, `/privacy`, `/terms`, and 404 pages, plus a `<noscript>` meta refresh fallback to the default locale.

### Fixed
- **Hydration mismatch on the 404 page.** `not-found.tsx` rendered its own `<html>`/`<body>`, which Next 16 nested inside its built-in root layout. `out/404.html` shipped two `<html>` and two `<body>` tags, and React reported mismatched `lang` and `style` attributes. The page now renders a plain wrapper and resets the shared body margin through a hoisted `<style>` tag.
- Static export of `/`, `/privacy`, and `/terms` emitted HTML with no `<!DOCTYPE>` and no opening `<html>`/`<body>` tags, because those pages rendered nothing but a `<script>`. They now declare their own document shell.

### Changed
- Removed the dead `/` to `/en/index.html` Firebase rewrite. A rewrite only fires when no static file matches, and `out/index.html` always exists, so it never applied.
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
