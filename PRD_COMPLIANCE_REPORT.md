# ConvertsKraft Portfolio — PRD Compliance Report (`CK-PRD-001` v1.0)

**Audit Date:** December 25, 2026 (IST)  
**Verified Against Build:** Astro `7.3.8` **RC1** (`dist/index.html`, `npm run check` `0` errors, `npm run build` `4.06s`)  
**Source Specification:** `docs/PRD.md` (`CK-PRD-001`, v1.0, December 24, 2026)

---

## Status Legend
- **PASS** — Fully implemented and verified with evidence.
- **PARTIAL** — Architecture implemented and verified, awaiting real human-supplied assets/credentials or external verification.
- **DEVIATION (Intentional)** — Differs from literal PRD wording for accessibility, contrast, UX safety, or explicit user direction.
- **NOT TESTABLE** — Cannot be verified in the current local environment without external tools, credentials, or physical hardware.

---

## 1. Visual Design System & Anti-AI-Slop Rules (PRD §3)

| Requirement | Status | Implementation & Evidence |
| :--- | :--- | :--- |
| `--bg-base: #0B080C`, `--bg-surface: #20090E`, `--accent-primary: #470B11`, `--ink-primary: #F9ECCC` | **PASS** | Defined in `src/styles/tokens.css`. Zero off-palette colors found across all DOM nodes. |
| `--ink-secondary: rgba(249, 236, 204, 0.72)` | **PASS** | Exact match (`8.87:1` on `#0B080C`, `7.45:1` on `#470B11`). |
| `--ink-muted: rgba(249, 236, 204, 0.45)` | **DEVIATION (Intentional)** | Raised to **`rgba(249, 236, 204, 0.52)`** (same `#F9ECCC` hue, zero new color). At `0.45`, luminance contrast vs `#0B080C` is `~4.05:1` (fails WCAG AA `4.5:1` for small text). At `0.52`, computed contrast is **`5.00:1`** on `#0B080C` and **`4.95:1`** on `#20090E`. Never used on `#470B11`. Explicitly approved in the original project brief. |
| `--border-hairline: rgba(249, 236, 204, 0.14)` | **PASS** | Exact match. |
| Primary & Secondary CTA states | **DEVIATION (Minor / Intentional)** | Global primary CTA transitions `#F9ECCC`/`#0B080C` → `#470B11`/`#F9ECCC`; secondary transitions transparent+cream → `#20090E`. Inside `#contact` (`#470B11` band), hover transitions to `#0B080C` so hover remains visually distinct. |
| Typography: Space Grotesk (`-0.03em`), Inter (`16–18px`, `1.6`), JetBrains Mono (`12–13px`, uppercase) | **PASS** | Self-hosted via Fontsource (latin subsets). |
| Layout grid: `1280px` max, `96–128px` desktop / `64px` mobile section padding, `0–4px` radius | **PASS** | `--container-max: 1280px`, section padding `120px`/`96px`/`64px`, radii `2px`–`4px`. |
| Zero gradients, glows, glassmorphism, sparkles, bento grids, buzzwords, fake stats | **PASS** | Verified `0` gradients, `0` shadows, `0` banned phrases, `0` fabricated proof/metrics. |
| Motion restraint: `200–300ms` opacity/transform, `prefers-reduced-motion` | **PASS** | `200ms`/`260ms` transitions; full `prefers-reduced-motion` CSS + JS showreel fallback. |

---

## 2. Page Architecture & Sections (PRD §4)

| Section | Status | Implementation & Evidence |
| :--- | :--- | :--- |
| **Header (§4.1):** Sticky `72px`, wordmark, `Work`/`Capabilities`/`Process`/`Studio`, `Request Audit`, `Plans` (`Soon` / hidden until live), full-screen `#0B080C` mobile menu `< 768px` | **PASS** | Exact `72px` height; `Plans` hidden until `site.plansLive === true` (clean nav alignment). Full-screen menu lists `02–05` matching page sections, traps focus, closes on `Escape`. Tablet `Request Audit` is `44px` tall. |
| **Section 01 — Hero (§4.2):** 6–9 word H1, 1-sentence sub, 2 CTAs, 16:9 showreel (20–30s, MP4+WebM `<5MB`, muted loop, WebP poster, `[Sound On/Off]`, `preload="metadata"`) | **PARTIAL** | Non-breaking `high‑CTR` H1 (`8` words), `44.5px` tablet scale, equal-width `1024px` CTAs, `100%` showreel frame visible above fold on `375/390/430/768/1024/1280/1920` (`99.2%` on `1440×900`), mobile `Sound Off` (`44px`) below video, `prefers-reduced-motion` fallback **PASS**. Final 20–30s 1080p montage still pending from Rohith (current 6s 720p slate contains baked-in placeholder artwork text). |
| **Section 02 — Selected Work (§4.3):** 4 filters, 2-col desktop / 1-col mobile, lazy WebP `<120KB`, no grid video, 3-variant modal | **PARTIAL** | `2×2` mobile filter grid, `44px` targets, `0px` jump, client-facing spec/concept copy (`0` visible dev leaks), `#20090E` gallery mat for `4:5` posters (`768px+`), video modal auto-plays on open & unloads on `Escape`, slider starts `38%` (`ArrowLeft`/`ArrowRight`/`Home`/`End`), Web/SEO mobile height capped (`52svh`) and desktop balanced (`12px` diff) **PASS**. Real project media files still pending (baked-in placeholder slate text). |
| **Section 03 — Capabilities (§4.4):** Ruled index `01`–`07` (no cards), `#20090E` hover, muted footnote | **PASS** | Exact 7 rows + exact footnote verbatim + `#20090E` hover. |
| **Section 04 — How We Work (§4.5):** 3 columns with vertical hairline dividers (`Audit`, `Craft`, `Ship`) | **PASS** | Exact headings and PRD descriptions (including `"Up to 2 tight revision rounds"`). |
| **Section 05 — The Studio (§4.6):** 3 founders (`Rohith`, `Harsha`, `Paritosh`) with hairline borders | **PASS** | Exact names and roles aligned on a `0px` horizontal baseline across `1440px`/`1920px`. Zero invented bios, stats, or stock photos. |
| **Section 06 — Final CTA & Footer (§4.7):** `#470B11` band, WhatsApp + inline form, footer metadata | **DEVIATION (Intentional Enhancement)** | **Added required `Email or WhatsApp` field (4 fields vs PRD's 3)** so visitors can be reached reliably for their free audit. Every `Request Audit` / `Request Free Audit` CTA auto-opens the form and focuses `#audit-name`. Dead WhatsApp, Email, LinkedIn, and `Plans` links are cleanly hidden until configured; unconfirmed `24h` reply promise removed; client-facing offline notice links to Instagram `@convertskraft`. Live `WEB3FORMS_KEY`, `WHATSAPP_NUMBER`, `CONTACT_EMAIL`, and `LINKEDIN_URL` remain pending. |

---

## 3. Technical, Performance & SEO Requirements (PRD §5)

| Requirement | Status | Evidence |
| :--- | :--- | :--- |
| Zero bloat stack (Astro, static, no React/Tailwind/Redux) | **PASS** | Astro `7.3.8`, Fontsource only, `2.86 kB` gzipped interactive bundle. |
| Data-driven `src/data/projects.json` | **PASS** | Adding a project requires zero markup changes. |
| Static form via Web3Forms + `wa.me` helper | **PARTIAL** | Implemented; awaits real `WEB3FORMS_KEY` & `WHATSAPP_NUMBER`. |
| Showreel MP4 + WebM `< 5 MB`, WebP poster `< 120 KB`, gallery WebPs `< 120 KB`, explicit dimensions | **PASS (placeholder sizes)** | Poster `10.2 KB`, showreel `39.3 KB` MP4 / `49.4 KB` WebM, gallery WebPs `7.2–14.4 KB`. Re-check after real 1080p media is supplied. |
| Semantic landmarks, single `<h1>`, `<title>`, meta description, canonical, OG + Twitter `1200×630` | **PASS** | Verified in final managed-browser QA. `og-image.png` is a placeholder pending final brand approval. |
| Valid `Organization` + `Service` JSON-LD | **PASS** | `@graph` contains `1 Organization` + `7 Service` entries; zero fake fields. |
| `sitemap.xml` & `robots.txt` at root | **PASS** | Both return HTTP `200`, valid XML/text pointing to `https://convertskraft.com/`. |
| Git repo & Cloudflare Pages / Vercel deployment | **PARTIAL** | Local Git initialized (`main`) + `.gitignore` ready; no remote, no push, no deploy (awaiting explicit approval). |
| `astro check` diagnostics | **PASS** | `25 files: 0 errors, 0 warnings, 0 hints`. |
| `npm audit` clean | **PARTIAL** | Reduced `9 → 5` (`0 critical`, all 5 remaining are build-time `svgo → css-select → css-what / domutils` transitive deps inside `astro@7.3.8`). |

---

## 4. Launch Acceptance Criteria (PRD §7)

| # | Criterion | Status | Evidence |
| :--- | :--- | :--- | :--- |
| 1 | 4 hex colors via CSS custom properties, zero off-palette grays/gradients | **PASS** | Strict tokens; `--ink-muted` raised `0.45 → 0.52` for WCAG AA (`5.00:1`). `0` off-palette colors/gradients/shadows. |
| 2 | Every filter tab updates grid instantly with zero layout jump | **PASS** | `6 → 2 → 2 → 2 → 6`, `scrollDelta: 0`, active fill `#470B11`. |
| 3 | Video lightbox plays with audio controls & stops immediately on close (`Esc`/button) | **PASS** | `<video controls>` plays cleanly; `Escape` (verified even while `<video>` focused) removes video node & restores focus. |
| 4 | Before/After slider works via mouse drag, mobile touch drag, and arrow keys | **PARTIAL (physical touch untested)** | Mouse/pointer drag, `ArrowLeft`/`ArrowRight`, `Home` (`0%`), `End` (`100%`), and synthetic touch drag **PASS**. Real physical touchscreen test pending. |
| 5 | Zero horizontal overflow at `375px`, `768px`, `1440px` (plus RC1 8-viewport matrix) | **PASS** | Verified `0px` overflow at `375`, `390`, `430`, `768`, `1024`, `1280`, `1440`, and `1920px`. |
| 6 | WhatsApp, contact form submission, Instagram, LinkedIn verified live | **NOT TESTABLE** | Unconfigured links are safely hidden in RC1; offline form refuses submit with honest Instagram notice. External reachability unverified. |
| 7 | Lighthouse mobile ≥ 95 Performance / Accessibility and `100` SEO | **PARTIAL** | **Both Mobile & Desktop:** Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**, Agentic Browsing **`100`** (`57/57 passed, 0 failed`). Official throttled 4G mobile **Performance** score is **NOT TESTABLE** locally (unthrottled local trace: `LCP 259 ms`, `CLS 0.00`). |

---

## 5. Out-of-Scope Confirmation (PRD §2)
Confirmed **NOT present** anywhere in the repository: pricing tables, subscription toggles, Razorpay/payments, authentication/client portals, blog/CMS/database, Supabase, or automated chatbot widgets.
