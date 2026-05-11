@AGENTS.md

# FindMyBook Landing Page — Claude Notes

## Project basics

| Key | Value |
|---|---|
| Firebase hosting site | `findmybook-aiscanner` |
| Dev server | `pnpm dev` → **port 3015** → http://localhost:3015 |
| Build output | `out/` (static export — `output: 'export'` in next.config) |
| Deploy | `pnpm build && firebase deploy --only hosting:findmybook-aiscanner` |

## i18n — 10 locales, no library

Locales: `en ar de es fr it ja ko pt zh` — defined in `src/lib/locales.ts`.

- Dictionaries: `src/dictionaries/{locale}.json` — one file per locale, identical key structure
- Loaded via `getDictionary(locale)` (dynamic import, code-split per locale)
- Routing: `src/app/[locale]/` segment — `generateStaticParams` must be on **both** `layout.tsx` AND `page.tsx`
- RTL: Arabic only — set via `document.documentElement.dir = 'rtl'`
- Root redirect: `src/app/(root)/page.tsx` — detects `localStorage('findmybook-locale')`, falls back to `navigator.languages`, then `'en'`

## Theme

- Tailwind dark mode (`class` strategy), localStorage key `findmybook-theme` (values: `'dark'` | `'light'` | `'system'`)
- Flash-prevention inline script in `layout.tsx` runs before React hydrates
- `ThemeContext` + `ThemeToggle` component

## 🚨 generateStaticParams on BOTH layout AND page

With `output: 'export'` + Turbopack, `generateStaticParams` must be exported from **both** `[locale]/layout.tsx` and `[locale]/page.tsx`. The layout alone is not enough — Turbopack requires it on the page too.

## OG metadata

`generateMetadata` in `[locale]/layout.tsx` sets:
- `alternates.languages` for all 10 locales + `x-default → /en`
- `metadataBase: https://findmybook.app`
- OG image: `/og-image.png` (1024×1024, square icon — Twitter card `summary`)

## Favicon assets (all in `public/`)

| File | Size | Purpose |
|---|---|---|
| `favicon.png` | 64×64 | Browser tab |
| `apple-touch-icon.png` | 180×180 | iOS home screen |
| `og-image.png` | 1024×1024 | Link preview (WhatsApp, iMessage, etc.) |

Source: iOS `BookScannerIcon.png` (1024×1024). Regenerate with:
```bash
sips -z 64 64 BookScannerIcon.png --out public/favicon.png
sips -z 180 180 BookScannerIcon.png --out public/apple-touch-icon.png
cp BookScannerIcon.png public/og-image.png
```
