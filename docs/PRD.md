PRODUCT REQUIREMENTS DOCUMENT • CK-PRD-001 

# ConvertsKraft Portfolio Website 

Technical & Design Specification for convertskraft.com (v1.0) 

|Document Control|Details|
|---|---|
|Document ID|CK-PRD-001|
|Version|v1.0|
|Date|December 24, 2026|
|Product|ConvertsKraft Agency Portfolio (Static Web)|
|Founding Owners|Rohith, Harsha, Paritosh|
|Status|Ready for Build|



## 1. Objective & Product Positioning 

convertskraft.com is the primary proof-of-work showroom for ConvertsKraft. Its sole job is to make a visiting founder, YouTuber, or D2C brand owner trust the quality of our work within 15 seconds and take one of two actions: request a free audit / start a conversation, or click out to view plans once the subscription site launches. 

Design Direction: Film-house / boutique creative studio—dark, editorial, high-contrast, and restrained. The work (videos, ads, thumbnails, websites) is the visual centerpiece; the UI gets out of the way. 

## 2. Strict Scope Boundaries 

To ship quickly and keep the portfolio lightweight, all subscription billing and client portal functionality is strictly deferred to the separate subscription site. 

|In-Scope (v1.0 Portfolio)|Out-of-Scope (Deferred to<br>plans.convertskraft.com)|
|---|---|
|Single-page or lightweight multi-section portfolio site|Subscription tiers, pricing tables, or billing toggles|
|Interactive filterable work gallery (Video,<br>Thumbnails/Posters, Web & SEO)|Razorpay payment gateway or checkout buttons|
|Video modal player + Before/After comparison slider|Client login, authentication, or order dashboards|
|Services hierarchy, 3-step workflow, and founders<br>section|Blog engine, CMS, or backend database|



ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 1 of 7 

|In-Scope (v1.0 Portfolio)|Out-of-Scope (Deferred to<br>plans.convertskraft.com)|
|---|---|
|Direct Contact / Audit CTA (WhatsApp + Email +<br>simple form)|Razorpay KYC policy pages (handled with<br>subscription site)|
|Placeholder nav/footer link to|Automated chatbot widgets|
|plans.convertskraft.com||



## 3. Visual Design System & "Anti-AI-Slop" Rules 

### 3.1 Color Tokens (Strict 4-Color Palette) 

Do not introduce pure white ( #FFFFFF ), generic grays, or random neon accents on the live website. Every surface, border, and muted label must derive strictly from these four palette values: 

|Token Name|Hex / Value|Usage|
|---|---|---|
|--bg-base|#0B080C|Primary page canvas and modal backdrop|
|--bg-surface|#20090E|Elevated cards, media frames, sticky nav<br>background|
|--accent-primary|#470B11|Active filter pills, hover states, section bands,<br>secondary buttons|
|--ink-primary|#F9ECCC|Headlines, primary text, crisp icons, high-<br>contrast primary CTA background|
|--ink-secondary|rgba(249, 236, 204,<br>0.72)|Body copy and project descriptions|
|--ink-muted|rgba(249, 236, 204,<br>0.45)|Index numbers (<br>01 ), timestamps, tags, footer<br>metadata|
|--border-hairline|rgba(249, 236, 204,<br>0.14)|1px structural dividers, grid lines, and card<br>outlines|



- Primary CTA: #F9ECCC background + #0B080C bold text → transitions to #470B11 background + #F9ECCC text on hover. 

- Secondary CTA: Transparent background + 1px solid #F9ECCC border + #F9ECCC text → transitions to #20090E fill on hover. 

ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 2 of 7 

### 3.2 Typography & Layout Grid 

- Display / Headings: Sharp, bold geometric or neo-grotesque sans-serif (e.g., Syne, Space Grotesk, or Clash Display — tight tracking -0.03em , uppercase or sentence case). 

- Body Copy: Clean, readable sans-serif (e.g., Inter or Plus Jakarta Sans, 16px–18px , line-height 1.6 ). 

- Metadata / Index Numbers: Monospace (e.g., JetBrains Mono or IBM Plex Mono, 12px–13px , uppercase) for project tags ( AI VIDEO , THUMBNAIL , WEB + SEO ) and section indices ( 01 // WORK ). 

- Grid: Max container width 1280px , generous section padding ( 96px–128px desktop, 64px mobile), crisp 0px–4px border radius (avoid bubbly pill-shaped cards). 

### 3.3 Mandatory "No AI Slop" Guardrails 

Reject any layout, visual, or copy element on this list during code review: 

- Banned Visuals: Purple/blue/cyan gradients, glowing neon drop-shadows, glassmorphism ( backdrop-filter frosted blobs), floating 3D robot/brain renders, sparkle icons, bouncing scroll indicators, or cluttered bento-box dashboards. 

- Banned Copy: Never use "Unleash the power of AI", "Elevate your brand", "Next-gen solutions", "Seamless digital transformation", or "Cutting-edge synergy." Write like a sharp studio: plain verbs, specific deliverables, zero hype. 

- Banned Fake Proof: No invented counters ("500+ Happy Clients", "10M+ Views", "99.9% Satisfaction"). Use real spec work labeled clearly as Concept or Redesign until paid case studies replace them. 

- Motion Restraint: Subtle 200ms–300ms opacity/transform transitions only. No scroll-jacking, no heavy particle backgrounds, and respect prefers-reduced-motion . 

## 4. Page Architecture & Section Requirements 

Single scrolling page with crisp anchor navigation so visitors never hit dead ends. 

### 4.1 Header / Navigation (Sticky, 72px height) 

- Left: ConvertsKraft wordmark / flat logo mark ( #F9ECCC ). 

- Center: 4 clean text links — Work , Capabilities , Process , Studio . 

- Right: 1 primary button ( Request Audit ) + subtle link ( Plans ↗ pointing to plans.convertskraft.com , hidden or marked Soon until live). 

- Mobile (< 768px): Logo + simple full-screen #0B080C menu overlay. 

ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 3 of 7 

### 4.2 Section 01 — Hero (Above the Fold) 

- Headline (H1): Short, concrete value statement (6–9 words max). Example: "AI video ads, highCTR visuals, and fast websites." 

- Subheadline: 1 sentence naming what we actually build and who it is for. 

- CTAs: Primary ( See Selected Work — scrolls to Work) + Secondary ( Request Free Audit — opens Contact section/drawer). 

- Showreel Container: Full-width 16:9 framed showreel ( #20090E frame with hairline border) featuring a 20–30 second ConvertsKraft montage. Autoplays muted & looped with a clean poster image and an explicit [ Sound On / Off ] toggle button in the bottom-right corner. 

### 4.3 Section 02 — Selected Work (Core Feature) 

The centerpiece of the website. Must make judging quality effortless. 

- Category Filter Bar: 4 client-side filter buttons: All , AI Video & Ads , Thumbnails & Posters , Web & SEO . Active pill styled in #470B11 with #F9ECCC text. 

- Grid Layout: 2-column asymmetric or clean 2-column grid on desktop (1-column mobile) so every piece has enough screen space to actually be seen (avoid cramped 4-column grids). 

- Project Card Contents: High-resolution preview (16:9 for videos/websites/thumbnails; 4:5 or 1:1 framed cleanly for posters), monospace category tag + Year/Type ( SPEC or CLIENT ), crisp title, and a 1-line outcome or technical note. 

- Interactive Detail View (Modal / Lightbox): 

   - Video / Ad Card: Opens a clean full-view player with audio controls, brief summary, and deliverables list. 

   - Thumbnail / Redesign Card: Opens an interactive Before / After comparison slider (mouse drag + touch drag + arrow keys). 

   - Web & SEO Card: Shows desktop/mobile screenshots, Lighthouse score badge (only if real), and a Visit Live Site ↗ link. 

### 4.4 Section 03 — Capabilities Index (Editorial Table, Not Icon Cards) 

Present services as a clean, scannable horizontal-ruled index ( 01 through 07 ) reflecting our launch priority—never 9 identical box cards with generic icons. 

- Core Focus (01–04): AI Video Generation, Video & AI Editing, AI Ads (Video + Static), Posters & Thumbnails. 

- High-Ticket Builds (05–07): Web Development, SEO & GEO Optimization, AI Content Writing. 

- On-Request Footnote: One quiet, understated row at the bottom in --ink-muted : "Custom Chatbots & Workflow Automations available on request for existing clients." 

- Row Structure: Index number | Service Name | 1-line concrete deliverable list. Hovering highlights the row subtly in #20090E . 

ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 4 of 7 

### 4.5 Section 04 — How We Work (3-Step Horizontal Strip) 

Three numbered columns separated by hairline vertical dividers: 

1. 01 / Audit: You send your channel, product, or site. We identify the exact bottleneck. 

2. 02 / Craft: We produce the first cut, redesign, or build using AI-assisted workflows and manual finishing. 

3. 03 / Ship: Up to 2 tight revision rounds, clean final exports, ready to publish or deploy. 

### 4.6 Section 05 — The Studio (Founders) 

Real agencies do not hide behind faceless logos. Present a crisp 3-column horizontal strip with hairline borders showing who actually does the work: 

- Rohith — AI Video, Editing, AI Ads & Brand 

- Harsha — Web Development, SEO/GEO & Tech Infrastructure 

- Paritosh — Posters, Thumbnails, AI Content & Client Growth 

### 4.7 Section 06 — Final CTA & Footer 

- CTA Band ( #470B11 background, #F9ECCC text): Strong direct headline ("Want a free 60second audit of your thumbnails, ads, or website?") + two direct buttons: Message on WhatsApp (pre-filled message) and Send an Email / Brief (opens clean inline 3-field form: Name, Link to Channel/Site, What you need). 

Footer ( #0B080C ): ConvertsKraft wordmark, Bengaluru India location tag, links to Instagram ( @convertskraft ), LinkedIn, plans.convertskraft.com (when live), and © 2026 ConvertsKraft <mark>.</mark> 

## 5. Technical Specification & Performance Budgets 

### 5.1 Recommended Stack (Zero Bloat, Easy to Own) 

- Framework: HTML5 + Modern CSS + Vanilla JS (via Vite) OR Astro (zero client JS shipped except for the filter, lightbox, and Before/After slider). Avoid spinning up a heavy Next.js/Redux stack for a static portfolio. 

- Data-Driven Architecture: Store all portfolio projects in a single src/data/projects.json (or projects.js ) file so adding or swapping case studies never requires editing page markup. 

- Form Handling: Static form submission via Web3Forms or Formspree (free tier, no custom backend server needed) plus a direct wa.me WhatsApp link. 

- Hosting & CI/CD: Dedicated GitHub repository ( convertskraft-portfolio ) connected to Cloudflare Pages or Vercel on convertskraft.com (₹0 hosting, automatic SSL, instant push-todeploy). 

ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 5 of 7 

### 5.2 Media & Performance Rules 

- Showreel: Compress with H.264/MP4 + WebM (1080p, 24/30fps, target < 5 MB, preload="metadata" ), paired with an instant-loading WebP poster frame. 

- Gallery Videos: Never autoplay videos inside grid cards. Show static WebP thumbnails ( < 120 KB each, loading="lazy" ) and only load the video stream when the user clicks to open the modal. 

- Performance Targets: Google Lighthouse Performance ≥ 95, Accessibility ≥ 95, SEO = 100; Largest Contentful Paint (LCP) < 2.0s on 4G mobile; Cumulative Layout Shift (CLS) < 0.05 (explicit width / height or aspect-ratio on every image and video frame). 

### 5.3 Baseline SEO & GEO Implementation 

- Semantic landmarks ( <header> , <main> , <section> , <article> , <footer> ) with a single <h1> . 

- Complete <title> , meta description, canonical URL ( https://convertskraft.com/ ), and OpenGraph + Twitter preview card image ( 1200×630 in #0B080C + #F9ECCC ). 

- Valid JSON-LD structured data ( Organization + Service schema) so both Google and AI search engines accurately parse ConvertsKraft's name, founders, location, and services. 

- Clean sitemap.xml and robots.txt deployed at root. 

## 6. Pre-Launch Asset Checklist (Team Dependencies) 

The code can be built with placeholders, but the site cannot go live until these real assets are handed off: 

|Asset|Qty|Specification|Owner|
|---|---|---|---|
|ConvertsKraft SVG Logo +|2|Flat vector in<br>#F9ECCC+ favicon in|Rohith|
|Favicon||#0B080C||
|Hero Showreel|1|20–30s, 16:9, MP4 (< 5 MB) + WebP poster|Rohith|
|AI Video / Ad Spec Pieces|2–3|15–30s each, compressed MP4 + cover<br>thumbnail|Rohith|
|Before/After Thumbnails &<br>Posters|3–4|Matching dimension pairs (<br>before.webp&<br>after.webp )|Paritosh|
|Final Copy (Headlines, Case<br>Blurps)|1 doc|Zero buzzwords, concise outcome lines|Paritosh|
|Demo Web + SEO Project<br>Screenshots|1–2|Desktop + mobile WebP captures + live URL|Harsha|
|Domain, DNS & Repo|1|convertskraft.comlive with SSL + OG|Harsha|
|Deployment||tags||



ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 6 of 7 

## 7. Launch Acceptance Criteria (Definition of Done) 

The portfolio is ready to publish only when every item below passes: 

1. All 4 hex colors ( #0B080C , #20090E , #470B11 , #F9ECCC ) are implemented via CSS custom properties with zero off-palette grays or gradients. 

2. Every filter tab ( All , AI Video & Ads , Thumbnails & Posters , Web & SEO ) updates the grid instantly with zero layout jump. 

3. Video lightbox plays cleanly with audio controls and stops playback immediately when closed ( Esc key or close button). 

4. Before/After slider works smoothly via mouse drag, mobile touch drag, and keyboard arrow keys. 

5. Responsive layout verified with zero horizontal overflow at 375px (mobile), 768px (tablet), and 1440px (desktop). 

6. WhatsApp link, contact form submission, Instagram link, and LinkedIn link all verified live. 

7. Lighthouse audit passes ≥ 95 Performance/Accessibility and 100 SEO on mobile emulation. 

ConvertsKraft — Portfolio Website PRD (CK-PRD-001) 

Page 7 of 7 

