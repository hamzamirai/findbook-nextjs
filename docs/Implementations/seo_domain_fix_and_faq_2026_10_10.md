## Release B: landing page (`/Users/mirai/MiraiDevsWork/MiraiWebApps/findmybook-nextjs`)

Read `node_modules/next/dist/docs/` first (repo `AGENTS.md` rule). All 10 dictionaries keep identical
keys.

1. **Domain.** Add `SITE_URL = "https://findbook.app"` to `src/lib/utils.ts` and use it in
   `src/app/[locale]/layout.tsx:23-30`, `src/app/sitemap.ts:6`, `public/robots.txt`,
   `src/app/(root)/page.tsx`, `(root)/privacy/page.tsx`, `(root)/terms/page.tsx`.
2. **Brand.** "FindBook" becomes "Find Book" in all dictionaries and metadata.
3. **Title and description** (`meta` keys, 10 locales). English:
   `Find Book: AI Book Scanner and Book Identifier` /
   `Scan a book cover, spine or ISBN barcode and Find Book identifies it in seconds. A private home library and bookshelf organizer for iPhone, iPad, Mac and Apple Vision Pro.`
   Hero h1 becomes "The AI book scanner that identifies any book". Only platforms that are really
   shipped get named (check Apple TV and Watch before keeping them).
4. **Structured data** in the locale layout: `MobileApplication` (name, operatingSystem,
   applicationCategory, offers from the real prices, App Store URL), `Organization`, and `FAQPage`
   generated from the new FAQ. No `aggregateRating` until real ratings exist.
5. **New FAQ section** `src/components/sections/FAQ.tsx` before the CTA, 8 questions built from the
   keyword list (how to identify a book from its cover, scan without a barcode, is it free, which
   devices, is my library private, what is a credit, can it scan ISBN, languages). Keys `faq.*` in
   all 10 dictionaries.
6. **Pricing section** corrected to the real catalog: Free (5 credits), Plus $7.99 monthly or $69.99
   yearly, Pro $14.99 or $129.99, credit packs from $1.99. Updated again in Release D.
7. **Testimonials**: remove the section (first names, no source, zero store ratings). Bring it back
   with real App Store reviews later.
8. **Smart banner** `apple-itunes-app` with `app-id=6747615982`; App Store links get
   `?ct=landing-<section>` campaign tokens and the locale's storefront.
9. **Support route** `src/app/[locale]/support/page.tsx` (the app and the store description link to
   `/{locale}/support`); add to the sitemap. Remove the dead `#press` footer link.
10. **Technical**: own metadata and canonical for privacy, terms and support pages; `og:locale` as
    `en_US` style codes; hreflang alternates in the sitemap; `generateStaticParams` on every locale
    page; missing image alt keys (`Hero.tsx:76-96`, `InputMethods.tsx:61-131`).
11. **Claim check** against the app before publishing: "never upload your photos", "no cloud upload",
    "offline-first", and the no tracking statement (compare with the current `PrivacyInfo.xcprivacy`;
    the repo README and an earlier note disagree).
12. Fix stale lines in that repo's `CLAUDE.md` and `README.md`; add `CHANGELOG.md` entry.

**Verification**: `pnpm build`, then grep `out/` for `findmybook.app` (expect none), open
`out/en.html` and confirm title, canonical, hreflang, JSON-LD; run the dev server on port 3015 and
check en and ar (RTL) at desktop and phone width in the browser pane; validate JSON-LD with the Rich
Results test after deploy. Deploy (`firebase deploy --only hosting:findmybook-aiscanner`) only after
you approve.

---
