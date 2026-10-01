# PageSpeed fixes for findbook.app (mobile 85 → 95+), deploy, re-check

## Context
Lighthouse mobile (Moto G Power, Slow 4G) scores Performance 85. Everything else is already 96–100.
The score is dragged down by LCP 4.4 s (FCP 1.1 s). Flagged items:
- Cache lifetimes (42 KiB): `firebase.json` sets no `Cache-Control`, so Firebase Hosting serves hashed `_next/static` files and images with a short TTL.
- Legacy JavaScript (43 KiB): Next 16 default targets still ship polyfills/transforms for the Lighthouse baseline.
- Unused JavaScript (83 KiB): `framer-motion` (full `motion` bundle) is imported by 12 components (Hero, Navbar, ThemeToggle, LanguageSelector and 8 sections).
- 3 long main-thread tasks: hydration of the framer-motion tree.
- 5 non-composited animations: `gradient-shift` animates `background-position` (`globals.css:236`, `Testimonials.tsx:32`, `ScanAnimation.tsx:28`); `aurora-drift` animates a `filter: blur(60px)` layer (`globals.css:126-138`).
- "Document request latency / LCP breakdown / LCP request discovery: Error!" are Lighthouse trace errors, not real findings. Ignore.

Root cause of the slow LCP: `Hero.tsx` renders the `<h1>`, subtitle and the LCP phone image inside `motion.*` wrappers with `initial={{opacity:0}}`. Static HTML is painted invisible, and nothing shows until the JS bundle downloads, hydrates and framer-motion runs. Also `images: { unoptimized: true }` means PNG screenshots (66–284 KB each, `iphone-frame.png` 71 KB shown at 256 px) go out untouched.

## Changes

1. **Hero LCP (biggest win)** — `src/components/sections/Hero.tsx`
   - Remove `initial={{opacity:0,...}}` from the badge, `h1`, subtitle, CTA row and the front phone wrapper so they paint from static HTML. Keep entrance motion only on the two back phones (non-LCP), and convert those (and the badge/CTA) to CSS keyframes where cheap, so the hero no longer needs framer-motion at all.
   - Keep `priority` on the front `DeviceFrame` images (already set) and add `fetchPriority="high"` to the screenshot + frame `Image`.

2. **Image weight** — `public/screens/*.png`, `public/icons/findmybook-icon.png`
   - Convert screenshots to WebP with `cwebp` (available at `/opt/homebrew/bin/cwebp`), resize to ~2x of displayed width (home/history/toplist to 512 px wide; frame to 512 px wide). Keep alpha (`-alpha_q 100`). Update `src` paths in `Hero.tsx`, `DeviceFrame.tsx` and any other section referencing `/screens/*.png` (grep first). Keep the originals out of `public/` only if nothing else references them.
   - Expected: ~1 MB of PNG down to ~150 KB, which is the main LCP download win on Slow 4G.

3. **Drop framer-motion from the critical path** — all 12 files
   - Preferred: replace with `LazyMotion` + `m` components and `domAnimation` (loaded via `features={() => import(...)}`) so the initial bundle drops ~80 KB. Files: `Navbar.tsx`, `ThemeToggle.tsx`, `LanguageSelector.tsx`, `Hero.tsx`, `Platforms.tsx`, `PrivacyStrip.tsx`, `InputMethods.tsx`, `CTA.tsx`, `HowItWorks.tsx`, `Pricing.tsx`, `Testimonials.tsx`, `SmartFeatures.tsx`. Mechanical: `motion.x` → `m.x`, wrap in a single `LazyMotion` in `[locale]/layout.tsx` (in `ThemeProvider` subtree), `strict` mode to catch stragglers.
   - Below-the-fold `whileInView` sections keep `initial` hidden (fine, not LCP).

4. **Non-composited animations** — `globals.css`, `Testimonials.tsx`, `ScanAnimation.tsx`
   - Replace `background-position` shifts with a `transform: translateX()` on an oversized gradient child (or remove the shimmer on the small avatar circles in Testimonials).
   - `aurora-canvas::before`: keep the blur but add `will-change: transform` and drop the `filter` animation cost by baking the blur into the gradients (larger, softer radial gradients, no `filter: blur(60px)`).
   - Existing `prefers-reduced-motion` block stays.

5. **Cache headers** — `firebase.json`
   - Add `hosting.headers`: `/_next/static/**` → `public, max-age=31536000, immutable`; `**/*.@(webp|png|svg|ico|jpg|jpeg|avif|woff2)` → `public, max-age=31536000, immutable`; `**/*.html` stays default (must revalidate so deploys show up). Since images are renamed to new `.webp` files, immutable is safe. `og-image` and `favicon` keep a shorter `max-age=86400`.

6. **Legacy JS** — `package.json` + `next.config.ts`
   - Add a modern `browserslist` (`chrome >= 111, edge >= 111, firefox >= 111, safari >= 16.4`) so SWC stops emitting the polyfills/transpilation. Read `node_modules/next/dist/docs/01-app` first (per AGENTS.md) to confirm the Next 16 mechanism (`browserslist` field vs config) before editing.

## Order of work
Read Next 16 docs for `browserslist`/`next/image` → 2 (images) → 1 (Hero) → 3 (LazyMotion) → 4 (animations) → 5 (headers) → 6 (browserslist) → `pnpm lint` + `pnpm build`.

## Verification
1. `pnpm build` passes (static export, all 10 locales), check `out/_next/static/chunks` total JS dropped versus before (record before/after sizes).
2. `pnpm dev` (port 3015) in the browser pane: hero visible with JS disabled path (view-source shows opacity not 0), no console errors, RTL `/ar` still fine, phone images render with correct alpha, reduced-motion still works, theme toggle and mobile menu still animate.
3. **Ask before deploy and before any commit** (global git rule). On approval: `pnpm build && firebase deploy --only hosting:findmybook-aiscanner` (with the PATH export from `~/.claude/CLAUDE.md`).
4. After deploy, confirm headers live with `curl -sI https://findbook.app/_next/static/...` (expect `immutable`).
5. Re-run PageSpeed for **both mobile and desktop** on `https://findbook.app/`. The pagespeed.web.dev result URL you gave is a cached report of the old build, so it cannot show the fix. I'll call the PageSpeed Insights API (`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://findbook.app/&strategy=mobile|desktop&category=performance...`) and, if it is rate limited without a key, drive a fresh analysis in the browser pane at pagespeed.web.dev. Report each category score and any remaining flagged audits. Target: mobile Performance ≥ 95, desktop ≥ 98, others stay 96–100.
6. Update `CHANGELOG.md` `[Unreleased]` (Changed/Fixed) and save this plan to `Docs/Implementations/pagespeed_performance_fixes.md`.
