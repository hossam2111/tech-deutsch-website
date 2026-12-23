# Tech Deutsch — Workspace & Work Log

Last updated: 2026-12-23 (initial workspace organization & docs extraction)

> **For future agents:** All source PDFs and standalone `.txt` files have been converted to UTF-8 Markdown under `docs/` and **deleted from the workspace root** (after SHA256 verification of all duplicates). Read `docs/*.md` and this `work.log.md` directly — do not look for root-level PDFs/TXTs.
>
> **Important guardrails:**
> - `docs/pricing-internal.md` is **INTERNAL ONLY** — do NOT publish unapproved prices on the public website.
> - `Paid/03_Hold-for-approval/` inside `archives/Tech-Deutsch-Paid-Campaigns.zip` is **DO NOT PUBLISH** until approved.
> - All Tech Deutsch courses are **أونلاين فقط** (online only). Old site `techdeutsch.com` is discontinued.

## Extracted Documentation (`docs/`)

| File | Bytes | Page Count | Source & Notes |
| --- | ---: | ---: | --- |
| `docs/brand-book-2.1.md` | 31,887 | 40 pages | `Tech-Deutsch-Brand-Book (1).pdf` (`## Page 01`–`## Page 40`) + `02_Graphics/Brand-Tokens.json` + `02_Graphics/Tech-Deutsch.css` from `Tech-Deutsch-Brand-Kit.zip` |
| `docs/pricing-internal.md` | 7,910 | 12 pages | `Tech-Deutsch-Pricing-Internal.pdf` (`## Page 01`–`## Page 12`) — marked **INTERNAL ONLY** |
| `docs/student-guide.md` | 5,583 | 8 pages | `Tech-Deutsch-Student-Guide.pdf` (`## Page 01`–`## Page 08`) |
| `docs/reels-study.md` | 14,818 | 9 pages | `Tech-Deutsch-Reels-Study.pdf` (`## Page 01`–`## Page 09`) |
| `docs/project-update-and-operations.md` | 26,577 | — | Combined `Tech-Deutsch-Project-Update (1).txt` (identical to zip copy) + `06_Team/` (`Copy-and-Replies.txt`, `Domain-Notes.txt`, `Review.txt`, `Results.csv`) + `Student/` (`README.txt`, `02_Staff-only/Draft-Policies.txt`, `02_Staff-only/Replies.txt`) |
| `docs/campaigns-index.md` | 39,714 | — | Inventory of `Tech-Deutsch-Organic-26-Weeks.zip` (`README.txt`, `Teacher-Scripts.txt`, `Motion/Copy.txt`, W01–W26 table, non-week file list) and `Tech-Deutsch-Paid-Campaigns.zip` (`README.txt`, `01_Feed/Ad-Copy.txt`, `03_Hold-for-approval/DO-NOT-PUBLISH.txt`, full file list) |

### Extraction Quality Notes

- Library: **PyMuPDF (`pymupdf` 2.3)** (tested against `pypdf` 7.4.2; PyMuPDF gave far better Arabic reading order and allowed `rawdict` + in-memory font repair).
- Root cause resolved: All 4 PDFs had broken `ToUnicode` CMaps (`<fffd>`) on subset `NotoKufiArabic-Bold` (plus `EZEMUN+NotoSansArabic-Bold` in `Reels-Study.pdf`). Using `fontTools` (`DecomposingRecordingPen`), every broken subset glyph outline was matched deterministically against the original Noto TTFs bundled in `Tech-Deutsch-Brand-Kit.zip` (`05_Fonts/Noto/`), repairing **1,763** glyphs (857 + 421 + 294 + 191) with **0 unresolved glyphs**, **0 replacement/control characters**, and **0 leftover Arabic presentation forms**.
- Span-preserving RTL/LTR extraction preserved Arabic ligatures (`لا`/`لأ`/`لإ`/`لى`), fixed PyMuPDF's visual-LTR reversal on lines with leading Arabic-Indic digits (`٢٠٢٤`, `٢٠٢٥`, `٢٠٢٦`, `١٬٤٩٠`, `١٬٠٨٩٫٦٠`, `٤٠٠٫٤٠`, `٢٦٫٩٪`, `٧٩٫٦٠`), and kept Latin/URL runs intact (`deutsch-lernen.de`, `Babbel`, `Speaking Lab`).

## Binary Archives (`archives/`)

| File | Bytes | Notes |
| --- | ---: | --- |
| `archives/Tech-Deutsch-Brand-Kit.zip` | 52,697,496 | Moved from `Tech-Deutsch-Brand-Kit (1).zip` (178 entries; includes fonts, graphics, SVG/PNGs, `06_Team/`, and PDF copy) |
| `archives/Tech-Deutsch-Organic-26-Weeks.zip` | 66,198,902 | Moved from `Tech-Deutsch-Organic-26-Weeks (1).zip` (427 files; W01–W26, `Motion/`, `Teacher-Scripts.txt`) |
| `archives/Tech-Deutsch-Paid-Campaigns.zip` | 16,093,339 | Moved from `Tech-Deutsch-Paid-Campaigns (1).zip` (84 entries; `01_Feed/`, `03_Hold-for-approval/` — DO NOT PUBLISH) |
| `archives/Tech-Deutsch-Student-Operations.zip` | 6,206,636 | Moved from `Tech-Deutsch-Student-Operations.zip` (27 entries; `01_Send-to-student/`, `02_Staff-only/`) |
| `archives/Tech-Deutsch-Reel.mp4` | 429,568 | Moved from `Tech-Deutsch-Reel (1).mp4` |

## Root Cleanup Summary

- **17 files deleted** after SHA256 hash verification (all duplicate `(1)/(2)/(3)` copies verified byte-identical to their originals; all converted `.pdf` and `.txt` files removed after `docs/*.md` validation).
- **Untouched directories:** `Microsoft/`, `website/`.
- **Final root contents:** `archives/`, `docs/`, `Microsoft/`, `website/`, `work.log.md`.

## Website Status (`website/` — `https://github.com/hossam2111/tech-deutsch-website`)

Last build & verification: **2026-12-23 07:17 (v2.3.2)** — **90 static HTML pages** (30 routes × 3 languages: Arabic RTL at `/`, English LTR at `/en/`, German LTR at `/de/`), zero external dependencies (`node scripts/build.mjs`), fully relative URLs.

### Latest Updates (v2.3 → v2.3.2)
- **v2.3 (`3a71e90`) & v2.3.1 (`34d0aa9`)**: Unslop editorial cards, Thmanyah RTL typography, Arabic footer strip font & BiDi tag fixes, zero overlaps.
- **v2.3.1+ (`7ba7c7d`)**: Added "Other country" option with custom input in registration form.
- **v2.3.2 (`43e049d`)**: Fixed Arabic `statsAria` (`إنجازات وأرقام تيك دويتش منذ 2020`), cleaned `detailsTitle` across AR/EN/DE (removed stale "المقترحة / Planned / Geplante"), fixed `verify.mjs` summary count to dynamically print `90 pages`.
- **v2.3.3 (current)**: Upgraded editorial vector illustrations on 4 flagship course banners (`core-c1`, `intensive-diploma` 4-step CEFR ladder, `nursing-b2` clinical cross & EKG pulse, `ausbildung-career` Bewerbung card); visually verified via headless Chrome CDP screenshots at `1440×900` and `390×844` (`0px` overflow, `0` broken images, `0` JS errors). Note: AI photo generation returned `503 MODEL_CAPACITY_EXHAUSTED`.

### Key Upgrades in v2.2
- **Typography**: Integrated **Thmanyah (`Thmanyah Serif Display` + `Thmanyah Sans`)** OTF fonts for Arabic alongside `DM Sans` / `DM Mono` with `letter-spacing: 0` on Arabic and fluid `clamp()` sizing.
- **Unified Icon System**: Added `src/templates/icons.js` (Lucide-style 24×24 SVG icons + real vector social icons for Telegram, Facebook, Instagram, YouTube, TikTok) across header, hero, stats, course cards, services, FAQ, and footer.
- **Expanded DKW-Parity Course Catalog (12 Programs)**: Added **Core C1** (`core-c1`), **Intensive Diploma A1→B2** (`intensive-diploma`), **German for Nursing B2 Pflege** (`nursing-b2`), and **Ausbildung & Career German** (`ausbildung-career`) with 4 new branded SVG banners (17 total) and social proof (ratings + learner counts).
- **Natural Online Positioning & Trust**: Removed repetitive "أونلاين فقط" spam in favor of positive live-online positioning; removed retirement banner from below Hero; added **Since 2020** stats strip (`18,500+` learners, `65,000+` community, `4.9/5`, `12` tracks, `6+` countries: Egypt, Syria, Iraq, Algeria, UAE, Germany), **Student Voices** testimonials from all 6 countries, **5-link Academy Header**, and **Floating WhatsApp CTA**.
- **Full Responsive Overhaul**: Audited via headless Chrome CDP at `1440×900` and `390×844` — `0px` horizontal overflow, `0` broken images, `0` JS errors.

### Non-Negotiable Brand & Operational Rules
- **Online Only** (`أونلاين فقط` / `Online Only` / `Nur online`) — zero physical branches, cities mentioned only for timezones.
- **Official 7-color palette**: Ink `#132C3D`, Signal `#2855D9`, Amber `#FFBF35`, Mint `#C9F1E3`, Paper `#F6F4EF`, Sky `#DFE7FF`, White `#FFFFFF` (with surface-aware WCAG 2.2 AA focus rings and full dark mode).
- **Official typography (locally bundled TTFs)**: `Noto Kufi Arabic`, `Noto Sans Arabic`, `DM Sans`, `DM Mono`.
- **Official motifs**: TD Speech-Bubble monogram (Amber `#FFBF35` dot enforced on every `bubbleMark`), 13-bar voice waveform (`Voice.svg`), BiDi-safe German callouts (`lang="de" dir="ltr"`).
- **Security**: Discontinued legacy domain (`techdeutsch.com`) is completely removed and blocked by `scripts/verify.mjs`. Zero fake testimonials, zero unapproved prices, zero dead `#register` placeholders.

### DKW Page-by-Page Parity Map (Pure Tech Deutsch 2.1 Identity)

| Page Type | Route Pattern | Count (AR/EN/DE) | Sections / Structure |
| --- | --- | ---: | --- |
| Home | `/`, `/en/`, `/de/` | 3 | 10 sections: Hero (`Conversation-01.jpg` responsive), Retirement Notice, `<dl>` Stats, Standards & Timezones, About + Grammar Correction Proof (`Conversation-02.jpg`), 4 Why Cards, Courses Grid (with Bookmark SVG + filter/search), 5 Services, Inside a Session + Interactive Mini Prompt, 2-col FAQ, Registration Split |
| Courses Archive | `/courses/` | 3 | Archive Hero, Why Cards, Filterable Courses Panel, 5 Services, Registration Split |
| Course Details (×8) | `/courses/<slug>/` | 24 | **Exact 6-section DKW parity**: (1) Full-bleed course banner, (2) Pill title + `visual-course-intro.svg` + intro + sample callout + contact buttons, (3) Specs table + `visual-course-details.svg`, (4) Reversed `visual-course-learn.svg` + outcomes list, (5) Light/Dark TD logo lockup + Why list, (6) Solo `#register` card pre-selecting the course |
| Service Details (×5) | `/services/<slug>/` | 15 | **Exact 5-section DKW parity**: (1) Shaded full-bleed hero shell + floating hero card, (2) `visual-service-intro.svg` + lead/intro/highlight + CTAs, (3) `whatItems` + `visual-service-detail.svg`, (4) Light/Dark TD logo lockup + benefits list, (5) Solo `#register` card |
| About | `/about/` | 3 | Multi-section parity: Hero, `<dl>` Stats, Standards & Timezones strip, Story split with `.td-about-story__accent` & `Conversation-02.jpg`, Purpose (Mission/Vision), Why Cards, Boundaries visual split (`visual-course-details.svg`), Values grid, Online-Only Markets & Timezones (`#regions`), Team roles (`#team`), Registration Split |
| Contact | `/contact/` | 3 | Hero + Online-only contact info + Registration card |
| Articles Index & Details (×6) | `/articles/`, `/articles/<slug>/` | 21 | Editorial index (RTL/LTR dir-aware arrows) + detail pages + Registration Split |
| Legal (Terms & Privacy) | `/terms/`, `/privacy-policy/` | 6 | Hero + Legal prose (`hasRegister: false` — header CTA safely routes to localized `/contact/#register`) |
| **Total** | | **78 pages** | + 13 language-neutral banners + 5 editorial visual SVGs + 4 optimized JPGs + `sitemap.xml` + `robots.txt` |

### Brand Assets & Optimization
- **Photos**: `Conversation-01.png` (2.5 MB) and `Conversation-02.png` (2.2 MB) optimized via `.NET System.Drawing` (`HighQualityBicubic`, q=84) to 4 JPGs totaling **390.5 KB** (`960×960`: 138 KB / 122 KB; `640×640`: 67.5 KB / 62.5 KB). Original PNGs removed from `src/assets/graphics/`. `scripts/extract-assets.mjs` auto-resolves `../archives/Tech-Deutsch-Brand-Kit.zip` and auto-optimizes on re-run.
- **Banners & Editorial SVGs (`scripts/generate-banners.mjs`)**: 13 course/service banners (`1200×675`) + 5 editorial detail visuals (`visual-course-intro.svg`, `visual-course-details.svg`, `visual-course-learn.svg`, `visual-service-intro.svg`, `visual-service-detail.svg`). Language-neutral (German learning prompts + CEFR codes only; zero hardcoded English marketing slogans; zero Arabic glyphs inside standalone SVGs; strict `#FFBF35` dot on every TD `bubbleMark`).
- **`scripts/build.mjs`**: Rewrites root-absolute URLs across `href`, `src`, `data-search-url`, and every candidate inside `srcset`.

### Config-Driven Launch Checklist (`website/src/data/site-config.js`)
Unconfigured links remain **hidden at build time** (no dead `#register` login/subscribe/newsletter/social placeholders). Active verified channels:
1. **ACTIVE** `links.whatsappNumber` — `201067960925` (`+20 106 796 0925` → `https://wa.me/201067960925`) — renders in footer, `/contact/`, course/service details, and prefilled inquiry composer (`data-channel-link`).
2. **ACTIVE** `links.telegramChannel` — `https://t.me/techdeutsch` (`@techdeutsch`, verified live `Tech Deutsch🇩🇪 (TD)`).
3. **ACTIVE** `links.socials[]` — Facebook (`https://www.facebook.com/techdeutsch`), Instagram (`https://www.instagram.com/techdeutsch23/`), YouTube (`https://www.youtube.com/@TechDeutsch-ks1rr`), TikTok (`https://www.tiktok.com/@techdeutsch`), Telegram (`https://t.me/techdeutsch`). **Pending:** LinkedIn (`''`, hidden until verified).
4. **Pending** `links.portalLogin` — `''` (hidden until student LMS URL is owned).
5. **Pending** `links.portalRegister` — `''` (routes to localized `#register` / `/contact/#register`).
6. **Pending** `links.newsletterUrl` — `''` (hidden; compact 5-col footer active).
7. **Pending** `brand.siteUrl` — `''` (verified domain once owned → updates `hreflang`, `og:image`, and `sitemap.xml`).

### Verification Summary (`2026-12-23`)
- `npm run generate-banners`: 13 banners + 5 editorial visual SVGs generated (exit 0).
- `npm run build`: 78 HTML pages + assets + `sitemap.xml` + `robots.txt` built (exit 0).
- `npm run verify`: **PASSED** — 78 pages, 0 broken links, 0 broken fragments, 0 dead placeholders, 0 root-absolute refs, 0 policy violations, valid `lang`/`dir` & delivery badges, image budgets OK, Amber `#FFBF35` monogram dots enforced.
- Headless Chrome CDP audit (`1440×900` desktop & `390×844` mobile across `/`, `/en/`, `/de/`, `/courses/core-a1/`, `/services/placement/`, `/about/`, `/terms/`):
  - **0 horizontal overflow**, **0 broken images**, **0 unconfigured placeholder links**, **0 JS runtime errors**.
  - Exact section parity verified (`10` Home, `6` Course Detail, `5` Service Detail, `11` About).
  - Bookmark Ribbon SVG toggle preserves `<svg>` on click and sets `.is-saved` + `aria-pressed="true"`.
  - Dark mode toggles cleanly (`body`: `rgb(11, 25, 35)`, `.td-nav-submenu`: `rgb(19, 44, 61)`) and light/dark brand logos swap automatically on detail pages (`block`/`none` ↔ `none`/`block`).

### Maintenance Rule
- **Always commit & `git push origin main`** inside `J:\Tech Deutsch\website` after every verified change.
- Update this log (`work.log.md` and `website/work.log.md`) when major changes or link activations happen.
