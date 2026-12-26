# SEO, AEO & GEO Audit Report — `TantraGyan` (`https://t.worldgyan.com`)

- **Repository:** `https://github.com/AshutoshChoubey/TantraGyan`
- **Branch:** `seo/aeo-geo-integration-2026-12-26`
- **Baseline Commit SHA:** `d5f78cba052eac076bf686b4ac1bdee57a89ff2f`
- **Purpose & Stack:** Static HTML/CSS/JS digital library & PWA deployed on Cloudflare Pages (`https://t.worldgyan.com`, `_headers`, `_redirects`, `llms.txt`, `llms-full.txt`, PDFs, bilingual Hindi/English Vedic Astrology, Bhrigu Nandi Nadi, Kundali Ganita, and traditional Tantra Sadhana books/readers). Also embeds a pre-built static copy of the astrologer portfolio under `/astrologer-ashutosh-kumar-chaubey/`.
- **Note on Existing Crawler Policy:** `robots.txt` explicitly welcomed traditional search engines and AI/LLM crawlers (`OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, etc.). All open allowances were preserved; RFC 9309 private exclusions (`Disallow: /scripts/`, `Disallow: /.git/`, and newly added `Disallow: /seo/`) were repeated in every named crawler group so named bots no longer bypassed them.

## Installed Tools & Versions

| Tool | Version / Commit | License | Status |
| --- | --- | --- | --- |
| WorldGyan Deterministic Web & AI Discovery Audit (`seo/run.py`, `seo/web/checks.py`) | v2.0 (adapted from `vedic-astrology-kundali-studio/seo/`) | Repo license | Installed & verified |
| Unlighthouse / Lighthouse (`seo/web/package.json`, `package-lock.json`) | `@unlighthouse/cli@0.20.0` (tag `61be05cf66de49ab55217609bafb1c15340cfc83`) | MIT | Locked & executed against local root (Chrome 159) |
| Claude SEO (`seo/vendor/claude-seo/scripts/`) | `v3.0.1` (`63e1a59`) | MIT | Installed (no API keys, no Claude runtime, no `.git`) |
| AsoBeast | N/A | AGPL-3.0-only | Not installed — no mobile app / store listing |

## Before / After Deterministic Findings

- **Before:** `156 PASS / 37 FAIL / 10 BLOCKED / 5 N/A / 2 NOT RUN`
- **After:** **`202 PASS / 1 FAIL / 0 BLOCKED / 5 N/A / 2 NOT RUN`**

### Key Issues Fixed

1. **Broken `og:image` & missing social cards on `/`:** `index.html` referenced nonexistent `assets/og-cover.png`; updated to verified `https://t.worldgyan.com/assets/og-image.jpg`, added `og:image:alt`, full `twitter:card` tags with `twitter:image:alt`, and `WebSite` + `Person` JSON-LD.
2. **Broken `hreflang` & canonical conflicts:** Fixed `index.html` `hreflang` links (`/hindi`, `/english` → `/hindi.html`, `/english.html`); changed `hindi.html`, `english.html`, and `kundali-ganita-reader.html` from `canonical="https://t.worldgyan.com/"` to true self-canonicals; fixed `english.html` duplicate `hreflang="en"` label on the Hindi link.
3. **RFC 9309 `robots.txt` bypass (10/10 crawler blocks resolved):** Named crawler groups previously replaced `User-agent: *` and dropped `Disallow: /scripts/` and `Disallow: /.git/`. Repeated `/scripts/`, `/.git/`, and `/seo/` exclusions across every crawler group while preserving existing open access.
4. **Duplicate & incomplete `sitemap.xml`:** Removed duplicate `/index.html` and non-HTML text files (`llms.txt`, `llms-full.txt`); added missing canonical HTML books/readers (`bhrigu-nandi-nadi.html`, `bnn-reader.html`, `tantra-sadhana-siddhi.html`, `sadhana-reader.html`) → 10 unique canonical URLs.
5. **Social image metadata across book/reader pages:** Added missing `og:image`/`og:image:alt` and `twitter:image:alt` across all book/reader pages and the embedded `/astrologer-ashutosh-kumar-chaubey/` page.
6. **Print-only pages:** Added `<meta name="robots" content="noindex, follow">` to `bhrigu-nandi-nadi-print.html`, `kundali-ganita-print.html`, and `tantra-sadhana-print.html`.
7. **Duplicate H1 & heading hierarchy:** Demoted second `<h1>` in `hindi.html` and `english.html` to `<h2>`; fixed `h1 → h3` Table of Contents skips across `hindi.html`, `english.html`, `bnn-reader.html`, `kundali-ganita-reader.html`, `sadhana-reader.html`, and fixed all 14 heading skips in `kundali-ganita.html`.
8. **Crawlable navigation (`8/10 → 10/10`):** Added Hindi/English edition links on `index.html` and updated `index.html` back-links inside `hindi.html`/`english.html` to `/`.
9. **Unique titles & descriptions:** Disambiguated `hindi.html`, `english.html`, and `kundali-ganita-reader.html` titles/descriptions.
10. **`.gitignore` precision fix:** Added `!/seo/vendor/` immediately after `vendor/` so only `seo/vendor/claude-seo/` is version-controlled without tracking unrelated vendored files.

### Remaining Deterministic Fail (1)

- `/astrologer-ashutosh-kumar-chaubey/:heading-hierarchy` (`skips=1`): pre-built embedded Next.js copy of the astrologer portfolio (fixed at source in `AstrologerAshutoshChoubey` `components/cinematic/holographic-badge.tsx`; will clear automatically the next time that embedded export is rebuilt and copied into `TantraGyan`).

## Unlighthouse / Lighthouse Lab Scores (Local Static Root)

*Lab scores only, not field CrUX data.*

| Mode | Overall Avg (Perf / A11y / BP / SEO) | `/` | `/hindi.html` | `/kundali-ganita.html` | LCP / CLS / FCP / TBT |
| --- | --- | --- | --- | --- | --- |
| Mobile | 0.92 / 0.98 / 1.00 / 1.00 | 1.00 / 1.00 / 1.00 / 1.00 | 0.77 / 1.00 / 1.00 / 1.00 | 1.00 / 0.93 / 1.00 / 1.00 | 0.4 s / 0 / 0.4 s / 60 ms |
| Desktop | 0.85 / 0.98 / 1.00 / 1.00 | 0.95 / 1.00 / 1.00 / 1.00 | 0.59 / 1.00 / 1.00 / 1.00 | 1.00 / 0.93 / 1.00 / 1.00 | 0.5 s / 0.009 / 0.5 s / 50 ms |

## Tests & Hygiene

- `python3 seo/run.py --local-dir .`: `202 PASS / 1 FAIL (embedded pre-built copy) / 0 BLOCKED`
- `python3 -m unittest discover -s seo -t seo -p 'test_*.py' -v`: PASS (`4/4`)
- `python3 seo/privacy_checks.py`: PASS (`83` public artifacts, `0` risky, `0` disallowed SEO files, `601/601` npm lock entries valid)
- `claude-seo page_checks.py --file index.html`: `47` checks run, `0` Critical, `0` High, `3` Medium
- Secret scan on staged diff: PASS

## Remaining Limitations & Owner Follow-Up

- **`/hindi.html` performance (`0.77` mobile / `0.59` desktop):** Single-file ~711 KB HTML flipbook creates heavier main-thread layout work; consider lazy-loading chapter pages if faster mobile CWV is needed.
- **Embedded `/astrologer-ashutosh-kumar-chaubey/` sync:** Rebuild/re-export from `AstrologerAshutoshChoubey` after review to pull in the heading-hierarchy fix and `robots`/`sitemap` updates.
- **Cloudflare Pages deployment:** Since `TantraGyan` deploys from the repository root, `robots.txt` disallows `/seo/`; consider adding a Cloudflare exclusion/build step so `seo/` isn't uploaded at all.
- **Search Console / Bing (owner-authorized):** Verify `https://t.worldgyan.com`, submit `https://t.worldgyan.com/sitemap.xml`, and inspect bilingual `hreflang` consistency after deployment.

## Reproducible Audit Command

```bash
python3 seo/run.py --local-dir . --report seo/reports/audit.json && python3 -m unittest discover -s seo -t seo -p 'test_*.py' -v && python3 seo/privacy_checks.py
```

## Pass 2 — Live HTTP 307 Fix, Unified Entity Graph & `page_checks.py` Sweep (2026-12-26)

- **Live `HTTP 307` fix discovered via `--live --discovery`:** Cloudflare Pages redirects `/*.html` (`307`) to extensionless URLs (`/hindi`, `/english`, `/bhrigu-nandi-nadi`, `/bnn-reader`, `/kundali-ganita`, `/kundali-ganita-reader`, `/tantra-sadhana-siddhi`, `/sadhana-reader` all return `HTTP 200`). Migrated `sitemap.xml`, `canonical`, `og:url`, `hreflang`, JSON-LD `Book.url`, internal links, and `llms.txt` to exact live extensionless URLs (keeping `.html` files intact on disk).
- **Unified `@graph` JSON-LD on `index.html`:** Linked `WebSite`, `Organization` (`Tantra Gyan Research Center`), `Person` (`@id: https://me.worldgyan.com/#person`, dual identity as Vedic Astrologer/Author + Software/AI Engineer with full `sameAs`), `SoftwareApplication` (**Kundli Studio**, `https://kundli.worldgyan.com/`), and 4 `Book` entries for all published Jyotish Granthas.
- **Embedded `/astrologer-ashutosh-kumar-chaubey/` fix:** Fixed `h1 → h3` skip (`h2` with identical Tailwind classes) and tightened title/description.
- **Media & metadata compliance:** Tightened `/` (`<= 60` title, `<= 160` desc), `/hindi` & `/english` titles + aligned `og:url`, added exact SVG `width`/`height` attributes (including `?v=3.1` SVGs), and switched first content image in `bhrigu-nandi-nadi.html` to `loading="eager"`.
- **Verification:** `seo/run.py --local-dir .` **`203 PASS / 0 FAIL / 0 BLOCKED / 5 N/A / 2 NOT RUN`**; `claude-seo page_checks.py` hit **`0 Critical / 0 High / 0 Medium / 0 Low`** on `/`, `/bhrigu-nandi-nadi`, and `/kundali-ganita` (and `0 Crit / 0 High / 0 Med / 1 Low` on `/hindi` & `/english`); `unittest` 4/4 PASS, `privacy_checks` 601/601 OK.
- **Owner note:** `index.html`/`llms.txt` visibly list `tantraresearchcenter@gmail.com` while the embedded astrologer portfolio lists `TantraGyanResearchCenter@gmail.com`; both preserved verbatim for owner confirmation.

## Pass 3 — Multi-Device Responsiveness Audit & Fixes (2026-12-26)

- Tested **6 routes × 10 viewports = 60 real headless Chrome 159 renders** spanning compact Android (`320×568`), standard Android (`360×800`), iPhone (`390×844`), Pro Max / large Android (`430×932`), foldable (`600×960`), iPad portrait (`768×1024`), iPad landscape (`1024×768`), Linux/Mac laptop (`1280×720`), MacBook Pro (`1440×900`), and Full HD desktop (`1920×1080`).
- **Before:** 5 horizontal overflows (`/` @ `320×568` `+15px` clipping 4th nav button; `/kundali-ganita` `+266px`/`+226px`/`+196px`/`+156px` across `320`–`430px` from unwrapped `.data-table`s and `minmax(280px, 1fr)` TOC grid; `289px` sticky header on phones).
- **Fixed:** Added responsive `@media (max-width: 640px)` header & hero-quote layout to `index.html` (`190px → 119px` height at `320px`, zero clipping); wrapped all 12 `.data-table` blocks in `.table-scroll` (`overflow-x: auto; -webkit-overflow-scrolling: touch`) and added responsive `@media (max-width: 768px)` header/TOC/button-grid styles to `kundali-ganita.html`.
- **After:** **`60/60` renders: `0` overflows, `0` broken images, `0` viewport/zoom-lock defects.** Visually verified `360×800`, `390×844`, `768×1024`, and `1440×900` screenshots.

## Pass 4 — Flipbook `<h1>`, Tap Targets & Astrologer Readability Polish (2026-12-26)

- **Flipbook runtime `<h1>` fix:** Updated `js/book-engine.js` (`renderSinglePageContent`) to promote `#page-data-1`'s `h2.cover-title-hindi` to `<h1>` when rendered into `#right-page-container` (`pageNum === 1`) and no `<h1>` exists in that sheet — preserving exactly `1` `<h1>` in static HTML and restoring exactly `1` visible `<h1>` at runtime across `/hindi` and `/english`.
- **Touch targets & cache busting:** Raised `.font-zoom-btn` in `css/book.css` to `min-width: 38px; min-height: 32px`; bumped `js/book-engine.js?v=5.2` and `css/book.css?v=5.1` across all 7 flipbook HTML pages; raised mobile (`<= 768px`) standalone footer and language-edition `<nav>` links on `index.html`, `.toc-close-btn` and `.reader-footer a` on `bhrigu-nandi-nadi.html`.
- **Embedded astrologer polish (`astrologer-ashutosh-kumar-chaubey/index.html`):** Injected `<style id="mobile-seo-polish">` in `<head>` (without mutating hashed `_next/static/chunks/*.css` or React DOM) lifting `.text-[9px]`/`.text-[10px]` to `0.6875rem` (`11px` floor) and setting `min-height: 32px; min-width: 32px` on mobile `tel:`/`mailto:`, `Flip Photo`, `↑ BACK TO TOP`, `▶ REPLAY INTRO`, `PRIVACY`, and `TERMS` controls.
- **10-Device Responsive Audit (`6 routes × 10 viewports = 60 Chrome 159 renders`):** **`60/60` pass — `0` overflows, `0` broken images, `0` bad viewports, `0` missing `<h1>`.**
  - `/` @ `390×844`: small taps `18 → 0`, tiny text `0` (`@320×568` header `119px`, no overflow).
  - `/hindi.html` & `/english.html` @ `390×844`: `h1Visible: false → true`, small taps `2 → 0`, tiny text `0`.
  - `/bhrigu-nandi-nadi.html` @ `390×844`: small taps `2 → 0`, tiny text `0`.
  - `/kundali-ganita.html` @ `320×568` & `390×844`: sticky header `0`, small taps `0`, tiny text `0`.
  - `/astrologer-ashutosh-kumar-chaubey/` @ `320×568` & `390×844`: small taps `7 → 0`, tiny text `8 → 0`.
- **Verification:** `seo/run.py --local-dir .` **`203 PASS / 0 FAIL / 5 N/A / 2 NOT RUN`**, `unittest` `4/4` PASS, `privacy_checks.py` `0` risky / `0` disallowed / `0` unapproved (`601` locked deps checked), `claude-seo page_checks.py`: `0/0/0/0` on `/` and `/bhrigu-nandi-nadi` (`1 Low` pre-existing `wide-dom-node` on `/hindi` & `/english` from hidden 88-page book store; `1 Med` pre-existing `images-missing-dimensions` on Next.js export `astrologer-ashutosh-kumar-chaubey/`).
- **Remaining limits:** Physical iOS/Android hardware testing not run; owner email-casing confirmation (`tantraresearchcenter@gmail.com` vs `TantraGyanResearchCenter@gmail.com`) remains open.

## Pass 5 — Astrologer Image Dimensions & Owner Confirmations (2026-12-26)

- **Fixed `images-missing-dimensions` on `astrologer-ashutosh-kumar-chaubey/index.html`:** Added verified intrinsic `width`/`height` attributes (read via `sips` from actual assets) to all 8 SSR `<img>` tags: `ai-orchestration-bg.webp` (`1920×1080`), `portrait-720.webp` (`720×960`), `ashutosh-moody-studio-portrait.jpg` (`1086×1448`), `ashutosh-suit-studio-portrait.jpg` (`682×1024`), and `astrology-framework.png` (`1672×941`, ×4).
- **Owner confirmations recorded:** No email changes made (`contactworldgyan@gmail.com` excluded; existing `tantraresearchcenter@gmail.com` / `TantraGyanResearchCenter@gmail.com` left untouched). Hidden 88-page book store (`wide-dom-node`, `1 Low` on `/hindi` and `/english`) intentionally left as-is.
- **Verification:** `claude-seo page_checks.py` on `/astrologer-ashutosh-kumar-chaubey/` **`0 Critical / 0 High / 0 Medium / 0 Low`** (`47` checks), `seo/run.py --local-dir .` **`203 PASS / 0 FAIL / 5 N/A / 2 NOT RUN`**, `unittest` `4/4` PASS, `privacy_checks.py` `0/0/0` (`601` locked deps). Headless Chrome `390×844` verified `0` horizontal overflow (note: pre-existing React hydration error `#418` observed identically on `HEAD` prior to this edit).
