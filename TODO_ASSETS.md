# TODO Assets — RC1 Asset Intake & Pre-Launch Tracker

**RC1 Design Freeze:** Active. Do **not** modify RC1 visual design, layout, or interactions while integrating real assets.  
**Rule:** Never mark an item complete until the real asset/credential is **Received**, **Optimized & Integrated**, and **Verified** in the running build. Do **not** deploy to `convertskraft.com` while any launch blocker remains open.

---

## Intake Progress Summary

- **Real assets received:** `0`
- **Real assets integrated:** `0`
- **Real assets still missing:** `100%` of brand, showreel, portfolio media, and credentials (tracked below)
- **Live contact integrations verified:** `0` (`instagramUrl` presence verified in HTML/JSON-LD; external reachability not verified)
- **Build-time placeholder warnings currently active:** `11` (`5` in `src/data/site.json`, `6` in `src/data/projects.json`)

> **How to hand off files:** Drop raw real files into `d:\ConvertCraft\convertskraft-portfolio\intake\` grouped by owner (`rohith/`, `paritosh/`, `harsha/`), or provide their paths and authorized credentials directly in chat.

---

## 1. Rohith — Brand Marks, Showreel, AI Video & Ads, WhatsApp

| # | Deliverable | Exact Target Path(s) | Required Spec (Format / Dimensions / Size) | Received | Integrated | Verified | Notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| R1 | Flat SVG Logo Mark | Inline SVG in `Header.astro`, `MobileMenu.astro`, `Footer.astro` | Clean flat vector, `#F9ECCC` stroke/fill, transparent bg, `viewBox` square (`24×24` or clean scalable ratio) | `[ ]` | `[ ]` | `[ ]` | Currently placeholder mark |
| R2 | Favicon | `public/favicon.svg` | Flat SVG, `#F9ECCC` mark on `#0B080C` square (`32×32` viewBox) | `[ ]` | `[ ]` | `[ ]` | Currently placeholder icon |
| R3 | Hero Showreel (MP4 + WebM + Poster) | `public/media/showreel/showreel.mp4`, `showreel.webm`, `showreel-poster.webp` | `20–30s`, `16:9` (`1920×1080` preferred), `24/30fps`, **MP4 H.264 + WebM VP9 each `< 5 MB`**, WebP poster **`< 120 KB`** | `[ ]` | `[ ]` | `[ ]` | Currently 6s 720p silent slate with baked-in text. Add captions `<track>` if final reel contains speech. |
| R4 | AI Video / Ad Piece 01 (`spec-video-01`) | `public/media/video/spec-video-01.mp4`, `.webm`, `.webp` | `15–30s`, `16:9`, compressed MP4 (+ WebM, **`< 5 MB`** each), WebP cover **`< 120 KB`**, `SPEC` or `CLIENT` status + real title/note/deliverables | `[ ]` | `[ ]` | `[ ]` | Currently silent slate with baked-in text |
| R5 | AI Video / Ad Piece 02 (`spec-video-02`) | `public/media/video/spec-video-02.mp4`, `.webm`, `.webp` | Same as R4 (optional 3rd piece `spec-video-03` supported automatically via `projects.json`) | `[ ]` | `[ ]` | `[ ]` | Currently silent slate with baked-in text |
| R6 | WhatsApp Number *(with Harsha)* | `src/data/site.json` → `whatsappNumber` | E.164 digits only (e.g. `9198XXXXXXXX`), confirmed active business WhatsApp | `[ ]` | `[ ]` | `[ ]` | Currently `"WHATSAPP_NUMBER"` (hidden in RC1 UI) |
| R7 | Instagram Account Check *(with Paritosh)* | `src/data/site.json` → `instagramUrl` | Confirm `https://instagram.com/convertskraft` is live, public, and brand-ready | `[ ]` | `[x]` (URL set) | `[ ]` | External reachability not yet verified |

---

## 2. Paritosh — Thumbnails, Posters, Final Copy & LinkedIn

| # | Deliverable | Exact Target Path(s) | Required Spec (Format / Dimensions / Size) | Received | Integrated | Verified | Notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| P1 | Before/After Thumbnail Pair 01 (`thumb-01`) | `public/media/thumbnails/thumb-01-before.webp`, `thumb-01-after.webp` | Exact matching `16:9` dimensions (e.g. `1280×720`), **WebP `< 120 KB` each**, clean unwatermarked pair, `SPEC`/`Redesign` or `CLIENT` | `[ ]` | `[ ]` | `[ ]` | Currently generated wireframe/oxblood slate |
| P2 | Before/After Poster Pair 02 (`poster-02`) | `public/media/thumbnails/poster-02-before.webp`, `poster-02-after.webp` | Exact matching `4:5` dimensions (e.g. `800×1000` or `1080×1350`), **WebP `< 120 KB` each** | `[ ]` | `[ ]` | `[ ]` | Currently generated wireframe/oxblood slate |
| P3 | Additional Before/After Pairs (1–2 more, per PRD §6 qty `3–4`) | `public/media/thumbnails/*` + `src/data/projects.json` | Matching `16:9`, `4:5`, or `1:1` WebP pairs **`< 120 KB` each** (optional; zero markup edits needed) | `[ ]` | `[ ]` | `[ ]` | PRD §6 requests 3–4 total pairs |
| P4 | Final Client-Facing Copy | `src/data/projects.json`, `src/data/site.json` | Zero hype/buzzwords, exact truthful `type` (`SPEC` vs `CLIENT`), concise title/note/summary/deliverables per project | `[ ]` | `[ ]` | `[ ]` | RC1 copy is clean client-facing spec wording; confirm final approved wording per real asset |
| P5 | LinkedIn Company URL | `src/data/site.json` → `linkedinUrl` | Full HTTPS company profile URL (e.g. `https://www.linkedin.com/company/...`) | `[ ]` | `[ ]` | `[ ]` | Currently `"LINKEDIN_URL"` (hidden in Footer & omitted from JSON-LD) |
| P6 | Instagram Account Check *(with Rohith)* | `src/data/site.json` → `instagramUrl` | Confirm `@convertskraft` is live and public | `[ ]` | `[x]` (URL set) | `[ ]` | External reachability not yet verified |

---

## 3. Harsha — Web/SEO Captures, Credentials, OG Image & Deployment

| # | Deliverable | Exact Target Path(s) | Required Spec (Format / Dimensions / Size) | Received | Integrated | Verified | Notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| H1 | Web + SEO Project 01 (`web-01`) | `public/media/web/web-01-desktop.webp`, `web-01-mobile.webp` + `projects.json` | Desktop `16:9` (`1280×720`) + Mobile (`390×844`), **WebP `< 120 KB` each**, verified `liveUrl` (or `null`), real Lighthouse scores **only** if actually audited | `[ ]` | `[ ]` | `[ ]` | Currently generated wireframe slate, `liveUrl: null`, `lighthouse: null` |
| H2 | Web + SEO Project 02 (`web-02`) | `public/media/web/web-02-desktop.webp`, `web-02-mobile.webp` + `projects.json` | Same as H1 | `[ ]` | `[ ]` | `[ ]` | Currently generated wireframe slate, `liveUrl: null`, `lighthouse: null` |
| H3 | Contact Email | `src/data/site.json` → `contactEmail` | Active business email address (e.g. `hello@convertskraft.com`) | `[ ]` | `[ ]` | `[ ]` | Currently `"CONTACT_EMAIL"` (hidden in `#contact`) |
| H4 | Web3Forms Access Key | `src/data/site.json` → `web3formsKey` | Authorized public form-routing key, **domain-restricted to `convertskraft.com`** in Web3Forms dashboard | `[ ]` | `[ ]` | `[ ]` | Currently `"WEB3FORMS_KEY"` (form offline with honest notice) |
| H5 | WhatsApp Number *(with Rohith)* | `src/data/site.json` → `whatsappNumber` | Same as R6 | `[ ]` | `[ ]` | `[ ]` | Currently `"WHATSAPP_NUMBER"` |
| H6 | Final OG Social Card Approval | `public/og-image.png` | `1200×630` PNG in `#0B080C` + `#F9ECCC` (+ `#20090E`/`#470B11`), approved with final logo mark | `[ ]` | `[ ]` | `[ ]` | Current `og-image.png` (`25.2 KB`) uses placeholder mark |
| H7 | `assetsPlaceholder` Flag Flip | `src/data/site.json` → `assetsPlaceholder: false` | Flip **only** after R1, R2, R3, and H6 are all verified real | `[ ]` | `[ ]` | `[ ]` | Currently `true` |
| H8 | `plansLive` Flag *(Post-Launch / Optional)* | `src/data/site.json` → `plansLive: true` | Flip **only** when `plans.convertskraft.com` is live | `[ ]` | `[ ]` | `[ ]` | Deferred per PRD §2 |
| H9 | GitHub Push, Cloudflare Pages, DNS, SSL & `_headers` | `convertskraft-portfolio` repo + Cloudflare Pages | Authorized push, SSL on `convertskraft.com`, response security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`) | `[ ]` | `[ ]` | `[ ]` | **NOT AUTHORIZED YET** |

---

## Integration Verification Gate (Run After Assets Are Supplied)

1. Verify every supplied asset's dimensions, codec, sharpness, aspect ratio, and file size (`< 5 MB` video, `< 120 KB` WebP).
2. Confirm `npm run build` outputs:
   ```text
   [OK] No placeholder tokens or placeholder projects found.
   ```
3. Run `npm run check` (`0` errors, `0` warnings, `0` hints).
4. Verify in managed browser across `375`, `390`, `430`, `768`, `1024`, `1280`, `1440`, `1920px` + mobile/desktop Lighthouse.
5. Verify real WhatsApp, Email, LinkedIn, Instagram, live project URLs, and 1 authorized Web3Forms test submission.
6. Test Before/After slider on a physical iPhone/Android device and run official PageSpeed Insights mobile Performance audit after launch approval.
