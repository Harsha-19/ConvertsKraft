# ConvertsKraft Portfolio (`convertskraft.com`)

Static portfolio site for **ConvertsKraft** — built with Astro, TypeScript, plain CSS custom properties, and self-hosted fonts via Fontsource. Zero React, Tailwind, or UI kit dependencies.

> **Pre-launch notice:** This repository currently ships with clearly marked placeholder data and media. See [TODO_ASSETS.md](./TODO_ASSETS.md) for the complete replacement checklist and team owners before publishing.

## Requirements

- Node.js `>= 22.12.0` (tested on `v22.20.0`; pinned to `astro@7.3.8` for Node 22.20 compatibility — `7.4+` requires `>= 22.23.4`)
- npm `>= 10` (tested on `11.13.0`)

## Run Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:4321`.

To build the static site into `dist/` and preview it locally:

```bash
npm run build
npm run preview
```

To run TypeScript and Astro diagnostics:

```bash
npm run check
```

To run only the placeholder check:

```bash
npm run check:placeholders
```

Every `npm run build` automatically prints warnings while any placeholder token or `placeholder: true` project remains. It exits with code `0` so local builds still succeed.

## Add or Edit a Project

All portfolio entries live in `src/data/projects.json`. Adding, reordering, or replacing a project requires **no markup changes**.

### Schema

| Field | Type | Notes |
| :--- | :--- | :--- |
| `id` | `string` | Unique slug |
| `title` | `string` | Display title |
| `category` | `"video" \| "thumbnails" \| "web"` | Controls both filter tab and modal variant |
| `categoryLabel` | `string` | Uppercase card/modal category label |
| `year` | `number` | 4-digit year |
| `type` | `"SPEC" \| "CLIENT"` | Label unpaid work `SPEC` (never fabricate client work) |
| `conceptLabel` | `"Concept" \| "Redesign" \| null` | Optional qualifier for spec work |
| `placeholder` | `boolean` | When `true`, renders dashed frame + `PLACEHOLDER` badge and warns at build |
| `aspectRatio` | `"16/9" \| "4/5" \| "1/1"` | Native preview aspect ratio |
| `thumbnail` | `{ src, width, height, alt }` | Static lazy-loaded WebP (`< 120 KB`) |
| `note` | `string` | One-line card note |
| `summary` | `string` | Modal description |
| `deliverables` | `string[]` | Bullet list rendered in modal |

Variant-specific objects:

- **`video`**: `{ mp4, webm, poster }` — loaded only inside the modal, unloaded on close.
- **`thumbnails`**: `beforeAfter: { before, after, beforeAlt, afterAlt, width, height }` — matching-dimension WebP pair for the interactive Before/After slider.
- **`web`**: `{ desktop, desktopWidth, desktopHeight, desktopAlt, mobile, mobileWidth, mobileHeight, mobileAlt, liveUrl, lighthouse }` — keep `liveUrl: null` until live; keep `lighthouse: null` unless you have real numeric scores (`{ performance, accessibility, seo }`).

## Replace Assets & Configuration

1. Update `src/data/site.json`:
   - `whatsappNumber` — E.164 digits only (e.g. `9198XXXXXXXX`). While `"WHATSAPP_NUMBER"`, the WhatsApp button is rendered disabled.
   - `contactEmail` — real inbox address. While `"CONTACT_EMAIL"`, the email link is rendered disabled.
   - `web3formsKey` — public form-routing access key from Web3Forms (restrict it to `convertskraft.com` in the Web3Forms dashboard). While `"WEB3FORMS_KEY"`, the form refuses to submit and never fakes success.
   - `linkedinUrl` — company LinkedIn URL. While `"LINKEDIN_URL"`, the footer link is rendered disabled.
   - `plansLive` — flip to `true` only after `plans.convertskraft.com` is live.
   - `assetsPlaceholder` — flip to `false` once final logo, favicon, OG image, and showreel are in place.
2. Replace media files in `public/media/` (`showreel/`, `video/`, `thumbnails/`, `web/`), `public/favicon.svg`, and `public/og-image.png` (`1200×630`).
   - Showreel target: `16:9`, 20–30s, H.264 MP4 + WebM (`< 5 MB`), WebP poster (`< 120 KB`).
   - Project thumbnails / captures: WebP (`< 120 KB` each).
3. Update `src/data/projects.json`, remove `placeholder: true` on real items, and confirm `npm run build` prints:
   ```text
   [OK] No placeholder tokens or placeholder projects found.
   ```

## Deploy to Cloudflare Pages

1. Push the `convertskraft-portfolio/` folder to your dedicated GitHub repository.
2. In **Cloudflare Pages** → **Create a project** → **Connect to Git**, select the repository.
3. Configure build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `22` (via `NODE_VERSION=22` environment variable)
4. Attach the custom domain `convertskraft.com` and verify SSL is active.
5. Verify live after deploy:
   - `https://convertskraft.com/robots.txt`
   - `https://convertskraft.com/sitemap.xml`
   - `https://convertskraft.com/og-image.png`
   - WhatsApp link, Web3Forms brief delivery, Instagram (`@convertskraft`), and LinkedIn link.

## Architecture Notes

- **Tokens**: All colors live in `src/styles/tokens.css` (`#0B080C`, `#20090E`, `#470B11`, `#F9ECCC`, plus alpha variants). Never use `--ink-muted` on `--accent-primary` backgrounds.
- **Client JS**: Shipped only for mobile menu, showreel sound/reduced-motion control, category filtering, accessible modal, before/after slider, and contact form submission.
- **Spec**: `docs/PRD.md` (`CK-PRD-001` v1.0).
