# ConvertsKraft — Client-Ready Release Candidate (RC1) Report

**Release Candidate:** RC1  
**Date:** December 25, 2026 (IST, `+05:30`)  
**Stack:** Astro `7.3.8` (static output), TypeScript `^5.7.0`, `@astrojs/check`, Fontsource, plain CSS custom properties  
**Deployment Status:** **NOT DEPLOYED** (no remote push, no DNS changes, no public exposure)

---

## Executive Recommendation

**CONDITIONAL GO FOR STAGING / TEAM ASSET INTEGRATION — NO-GO FOR PUBLIC CLIENT LAUNCH.**

As a front-end release candidate (layout, responsive behavior across all 8 viewports, accessibility, SEO, interaction reliability, copy hygiene, and build health), **RC1 passes cleanly**: `100 / 100 / 100 / 100` Lighthouse on **both mobile and desktop** (`57 passed, 0 failed`), `0` console errors, `0` failed network requests, `0` visible internal DOM leaks, `0px` horizontal overflow across all 8 viewports, `LCP 259 ms` (unthrottled local trace), `CLS 0.00`, and `astro check` `0` errors.

**It must NOT be launched publicly yet** because the real team media files and live Web3Forms/contact credentials remain outstanding — and the temporary generated slate images/videos still have placeholder text baked inside their pixel artwork.

---

## 1. Issues Fixed in RC1 (Mapped to Independent Audit)

| Severity | Audit Issue | Fix Implemented | Verified Result |
| :--- | :--- | :--- | :--- |
| **Critical** | Contact form had no Email / WhatsApp reply field | Added required `Email or WhatsApp` (`#audit-reply`, `name="reply"`, submitted as `reply_contact`) with email OR 7–15 digit phone/WhatsApp validation. *(Documented intentional enhancement over PRD §4.7's 3-field form.)* | **PASS** — empty/invalid errors & valid email/phone + mocked payload `reply_contact` verified |
| **Critical** | `17` visible `"placeholder"`, `8` `"sample"`, and internal dev leaks (`src/data/projects.json`, founder task notes, `WEB3FORMS_KEY`) | Rewrote all client-facing copy in `src/data/projects.json`, `WorkSection.astro`, `ProjectCard.astro`, `modal.ts`, `Contact.astro`, and `contact.ts`; kept `"placeholder": true` internal for build warnings only; replaced dev-only badges with `CONCEPT`/`REDESIGN` | **PASS** — **`0`** visible DOM/attribute leaks across all 11 audited needles |
| **Critical** | Dead WhatsApp / Email / LinkedIn / Plans / Visit Live Site buttons | Conditionally hidden until real values/URLs exist in `src/data/site.json` / `projects.json`; added direct clickable Instagram `@convertskraft` fallback in Contact | **PASS** — `0` dead buttons or unconfigured links rendered |
| **Critical** | 3-click friction on `Request Audit` / `Request Free Audit` | Added `data-audit-cta` handler in `contact.ts` that opens `#audit-form-panel` automatically, smooth-scrolls to `#contact` (instant on reduced motion), and focuses `#audit-name` (also opens on `#contact` URL hash) | **PASS** — verified from Header `Request Audit` click |
| **Critical** | Unconfirmed `"Typical reply: within 24 hours"` promise | Removed completely from `Contact.astro` | **PASS** — `0` occurrences in DOM |
| **High** | Showreel cropped below fold on `1024×768`, `1280×800`, `1440×900` | Constrained `.showreel-stage` with `max-width: min(100%, calc((100svh - 270px) * 16 / 9)); margin-inline: auto;` and tightened Hero masthead spacing | **PASS** — `100%` visible on `375/390/430/768/1024/1280/1920`, **`99.2%`** (`5px` past fold) on `1440×900` |
| **High** | Video modal opened paused despite `"PLAY VIDEO →"` | `modal.ts` now starts `video.play()` on deliberate user open (with muted fallback if rejected; stays paused under `prefers-reduced-motion: reduce`), still tears down completely on close / `Escape` | **PASS** — auto-plays (`paused: false`), pauses under reduced motion, removes `<video>` on `Escape` |
| **High** | Mobile/tablet tap targets `< 44×44px` | Raised `.wordmark`, `.footer-link`, `.skip-link`, `.filter-btn`, `.showreel-sound`, `.modal-close`, and tablet `.header-cta` (`768px`) to `min-height: 44px` | **PASS** — **`0`** tap targets `< 44px` on `375px` and `390px`; tablet `Request Audit` `134.5×44px` |
| **Medium** | `Rohith` sat `25px` lower than `Harsha`/`Paritosh` in Studio | Changed `.studio-card` from `justify-content: space-between` to `justify-content: flex-start` | **PASS** — **`0px`** baseline diff at both `1440px` and `1920px` |
| **Medium** | `Plans SOON` orphaned next to `Request Audit` | Hidden completely while `site.plansLive === false` (PRD §4.1 allows hidden until live) | **PASS** — clean single-cluster right action |
| **Medium** | `1024×768` mismatched stacked Hero CTAs | Equal-width `repeat(2, minmax(0, 1fr))` grid from `1024px–1240px` | **PASS** — exact `168×44` and `168×44` |
| **Medium** | Mobile `"high- / CTR"` break & small `768px` H1 | Added non-breaking hyphen (`high&#8209;CTR` + `.nowrap`); raised tablet `768px` H1 to `44.5px` | **PASS** — `high‑CTR` stays intact on 1 line across all 8 viewports |
| **Medium** | `375px` ragged 3-row filters & orphan middot `·` in Contact | Made filter bar a clean `2×2` grid on `< 640px`; removed `.contact-sep` middot entirely and stacked `.contact-meta-row` cleanly at all widths | **PASS** — crisp `2×2` filters & `0` middots |
| **Medium** | `Placeholder Reel` badge overlapped corner bracket + crowded `375px` frame | Removed overlapping HTML badge; placed `Sound Off` (`44px` tall) cleanly below `<video>` on `< 480px` | **PASS** — zero overlap at all widths |
| **Medium** | Before/After slider handle sliced `"YT Thumbnail"` at `50%` | Changed initial slider position to **`38%`**; added `window` `pointerup`/`pointercancel` safety listeners | **PASS** — verified `38%` initial, `ArrowLeft`/`ArrowRight`, `Home` (`0%`), `End` (`100%`) |
| **Medium** | Web/SEO modal tall stacked mobile image (`390px`) & `99px` blank gap (`1440px`) | Capped mobile image height (`max-height: 52svh` mobile, `390px` desktop); switched desktop grid to `minmax(0, 1fr) 186px` balanced alignment | **PASS** — desktop `715×402`, mobile `180×390` (`12px` diff) on `1440px`; `203×439` on `390px` |
| **Low** | Mobile menu numbering (`01–04`) mismatched page sections (`02–05`) | Updated menu indices to `02 Work`, `03 Capabilities`, `04 Process`, `05 Studio` | **PASS** — exact match with page section indices |
| **Low** | Tiny `10px` uppercase labels | Raised micro-label floor to `0.6875rem` (`11px`) across cards, filters, modals, footer, and showreel strip | **PASS** — improved small-screen legibility |

---

## 2. Issues Still Unresolved (Launch Blockers & Minor Notes)

### Launch Blockers (Require Real Team Assets / Credentials)
1. **Baked-in placeholder text inside generated media pixels:** While DOM/HTML leaks are **`0`**, the temporary slate PNG/WebP/MP4/WebM files in `public/media/` still display baked-in text (`SILENT PLACEHOLDER`, `Sample AI Product Film`, `Replace with Rohith's MP4`, `OWNER: HARSHA`, etc.). All must be replaced with real agency media.
2. **Offline form submission (`WEB3FORMS_KEY`):** Currently unconfigured (`data-form-configured="false"`). Shows an honest offline message linking to Instagram (`@convertskraft`).
3. **Unconfigured contact channels (`WHATSAPP_NUMBER`, `CONTACT_EMAIL`, `LINKEDIN_URL`):** Safely hidden until real values are placed in `src/data/site.json`.
4. **Placeholder brand assets:** Final flat SVG logo, `favicon.svg`, `og-image.png`, and 20–30s 1080p showreel (`< 5 MB`) pending.
5. **No hosting/deployment/DNS:** Local Git initialized (`main`), no remote pushed, not deployed.

### Minor Non-Blocking Notes
- On `768×1024` tablet, header nav text links `Work` (`35.2×44px`) and `Studio` (`43×44px`) pass `44px` height but are slightly narrower than `44px` horizontally.
- On `1440×900`, the bottom `5px` of `.showreel-frame` sits below `900px` (`99.2%` visible).
- Inside the offline `[data-form-status]` alert text, `@convertskraft` is plain text (the top banner right above it already contains a clickable Instagram link).
- `5` transitive `npm audit` findings remain inside `astro@7.3.8` (`svgo → css-select → css-what / domutils`, build-time SVG optimizer only; `0` critical).
- `video-caption` informative Lighthouse note remains on the silent placeholder showreel (add `<track kind="captions">` if the final montage has speech).

---

## 3. Files Changed in RC1
- `src/data/projects.json` (client-facing spec/concept copy, internal `placeholder: true` retained)
- `src/components/Header.astro` (hid `Plans` while unlive, `data-audit-cta`, `44px` tablet CTA)
- `src/components/MobileMenu.astro` (section indices `02–05`, hid `Plans`, `data-audit-cta`)
- `src/components/Footer.astro` (hid unconfigured LinkedIn & Plans, `44px` touch targets, `11px` floor)
- `src/components/Hero.astro` (`high&#8209;CTR` non-breaking hyphen, `768px` scale, full above-fold showreel constraint, equal-width `1024px` CTAs, removed overlapping badge, mobile `Sound Off` below video at `44px`)
- `src/components/WorkSection.astro` (client-facing subtitle, `2×2` mobile filters, `44px` filter buttons, `11px` floor)
- `src/components/ProjectCard.astro` (`CONCEPT`/`REDESIGN` badge instead of `PLACEHOLDER`, solid hairline frame, `11px` floor)
- `src/components/ProjectModal.astro` (`44px` close button, balanced Web/SEO dual-frame heights, `11px` floor, clean modal badge)
- `src/components/Studio.astro` (`justify-content: flex-start` for `0px` founder baseline alignment)
- `src/components/Contact.astro` (required `Email or WhatsApp` field, hid dead WA/Email, Instagram fallback, removed `24h` promise, removed orphan middot, client-facing offline notice)
- `src/scripts/contact.ts` (4-field validation incl. email/phone regex, `reply_contact` payload, auto-open + focus from `[data-audit-cta]` & `#contact` hash)
- `src/scripts/modal.ts` (auto-play video on deliberate open respecting reduced motion, hide dead live-site button, clean modal metadata)
- `src/scripts/slider.ts` (`38%` initial split, `window` `pointerup`/`pointercancel` listeners)
- `src/styles/global.css` (`44px` `.skip-link` & `.wordmark` min-height)
- Docs updated: `IMPLEMENTATION_STATUS.md`, `PRD_COMPLIANCE_REPORT.md`, `TODO_ASSETS.md`, `RC1_RELEASE_REPORT.md` (new)

---

## 4. Build & Type-Check Results
- **`npm run check` (`astro check`):** **PASS** — `25 files: 0 errors, 0 warnings, 0 hints` (`exit 0`).
- **`npm run build` (`astro@7.3.8`):** **PASS** — `4.06s` (`/` + `/sitemap.xml`, `11` expected internal placeholder warnings printed once; `exit 0`).
- **Static leak scan (`dist/index.html` visible text):** **`0`** matches for `placeholder`, `sample`, `WEB3FORMS_KEY`, `WHATSAPP_NUMBER`, `CONTACT_EMAIL`, `LINKEDIN_URL`, `site.json`, `projects.json`, `within 24 hours`, `until Rohith`, `Paritosh's`, `Harsha's`, `ConvertCraft`.

---

## 5. Lighthouse & Performance Results (`http://127.0.0.1:4321`)
- **Mobile (`lighthouse_audit`, `device: "mobile"`):**
  - Accessibility: **`100`** | Best Practices: **`100`** | SEO: **`100`** | Agentic Browsing: **`100`**
  - Audits: **`57 passed / 0 failed`** (`label-content-name-mismatch`: **`0`**)
  - Report: `C:\Users\Harsha\AppData\Local\Temp\chrome-devtools-mcp-mYbTfs\report.html`
- **Desktop (`lighthouse_audit`, `device: "desktop"`):**
  - Accessibility: **`100`** | Best Practices: **`100`** | SEO: **`100`** | Agentic Browsing: **`100`**
  - Audits: **`57 passed / 0 failed`** (`label-content-name-mismatch`: **`0`**)
  - Report: `C:\Users\Harsha\AppData\Local\Temp\chrome-devtools-mcp-r40ykq\report.html`
- **Performance Category (4G mobile throttled):** **Not testable** locally (MCP `lighthouse_audit` omits Performance; global `lighthouse` CLI unavailable).
- **Unthrottled Local Performance Trace (`1×` CPU, cold reload):** **LCP `259 ms`**, **CLS `0.00`**. *(Lab localhost metric only — run PageSpeed Insights after deploy.)*

---

## 6. Viewport Test Matrix (All 8 Sizes — Zero Overflow)

| Viewport | Overflow | Showreel Visible | Key Verification | Status |
| :--- | :---: | :---: | :--- | :---: |
| **`375×812`** | `0px` | `100%` | `high‑CTR` intact; `SOUND OFF` below video (`44px`); `2×2` filters; menu `02–05`; `0` tap targets `< 44px` | **PASS** |
| **`390×844`** | `0px` | `100%` | `0` tap targets `< 44px`; Web modal mobile image capped (`203×439`); `CLOSE` `95.8×44px` | **PASS** |
| **`430×932`** | `0px` | `100%` | `high‑CTR` intact on 1 line; clean stacked CTAs (`382×44px`) | **PASS** |
| **`768×1024`** | `0px` | `100%` | H1 raised to `44.5px` (2 lines); header `Request Audit` `134.5×44px` | **PASS** |
| **`1024×768`** | `0px` | `100%` | Equal-width side-by-side CTAs (`168×44` each); full `.showreel-frame` above fold | **PASS** |
| **`1280×800`** | `0px` | `100%` | Centered full `.showreel-frame` (`942px` wide) above fold | **PASS** |
| **`1440×900`** | `0px` | `99.2%` | Founders baseline diff `0px`; Web modal balanced (`12px` diff); auto-open 4-field form verified | **PASS** |
| **`1920×1080`** | `0px` | `100%` | Founders baseline diff `0px`; full-bleed `#470B11` Contact band (`1905px`) | **PASS** |

---

## 7. Real-World Testing Limitations
- **Actual browser tested:** Managed Chromium `159.0.0.0` on Windows (`Win32`), DPR `1.25`.
- **Emulated only:** Mobile/tablet viewports (`375×812`, `390×844`, `430×932`, `768×1024`).
- **NOT tested / unavailable:** Mozilla Firefox, Safari / WebKit (macOS/iOS), personal Chrome/Edge installs, physical iPhone/Android touchscreen slider feel, live Web3Forms submission, live WhatsApp/Email/LinkedIn/Instagram external reachability, and throttled 4G mobile Lighthouse Performance.

---

## 8. Remaining Assets, Credentials & External Setup
Tracked with PRD §6 owners in [TODO_ASSETS.md](./TODO_ASSETS.md):
- **Rohith:** Final flat SVG logo + favicon, 20–30s 1080p hero showreel (`< 5 MB` MP4 + WebM + WebP poster), 2–3 real AI video/ad spec clips + WebP covers, `whatsappNumber` (shared with Harsha).
- **Paritosh:** 3–4 matching before/after thumbnail & poster WebP pairs (`< 120 KB`), final client-facing copy approval, `linkedinUrl`.
- **Harsha:** 1–2 real Web + SEO desktop/mobile WebP sets + live URLs (+ real Lighthouse scores only if audited), `contactEmail`, domain-restricted `web3formsKey`, final `og-image.png`, Cloudflare Pages deploy + DNS/SSL + security headers (`_headers`), and live PageSpeed Insights verification after launch approval.
