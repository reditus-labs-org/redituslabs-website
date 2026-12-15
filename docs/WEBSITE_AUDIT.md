# Reditus Labs — Production Website Optimization & Engineering Audit

**Audit Date:** December 15, 2026  
**Repository:** `reditus-creative-lab` (`v1.0.0`)  
**Stack:** React 19, TypeScript 5.9, Vite 7, Tailwind CSS v4, GSAP 3, Lenis, Three.js, Google Apps Script  

---

## 1. Executive Assessment & Engineering Maturity

**Overall Engineering Maturity: Early-Stage Prototype / Pre-Production (4.5 / 10)**

The visual craft, motion choreography, and editorial direction of this website are strong. However, beneath the surface, the codebase is **not production-ready**. It ships **32.61 MB** in `dist/` (driven by **31.35 MB** of uncompressed PNG/JPG assets, including **8.06 MB** of mountain PNGs loaded above the fold on the home page), relies on **hash-based SPA routing (`#/about`, `#/blog`, `#/case-studies`)** that renders every subpage, blog post, and case study invisible to search engines and AI crawlers, has a **broken end-to-end test suite** (`npm test` crashes in `qa-browser.mjs`), and collects PII (name, email, phone) under a **"Terms & Conditions and Privacy Policy"** checkbox that links to **no legal pages**.

### Verification Baseline (Observed Tool Output)
- `npm run build` (`tsc --noEmit && vite build`): **Exited 0**, but emitted a Vite chunk-size warning (`dist/js/index-BszZthIh.js` = **551.13 kB** / 187.09 kB gzip; `dist/js/heroWebgl-BkUSWmPN.js` = **469.12 kB** / 118.32 kB gzip; `dist/css/index-BNExhbpO.css` = **99.98 kB** / 21.37 kB gzip; total `dist/` = **32.61 MB** across 37 files).
- `node qa-static.mjs`: **Passed**, validating SSR markup for 4 home sections and subpage renders.
- `node qa-browser.mjs` (part of `npm test`): **Failed (Exit Code 1)** with `ENOENT: no such file or directory, open 'C:\Users\SISARonnieJeffrey\work\current-desktop.png'`, and contains stale assertions (`sections === 6`, `#about`, `#mission`, `#project-form` in initial DOM, `.header-cta`) that no longer match the application.
- **Linting:** No ESLint, Prettier, or Stylelint configuration exists in `package.json`.

---

## 2. Critical Vulnerabilities & Production Blockers

### [BL-01] Hash-Based Client Routing Destroys Organic & AI Search Indexing
- **Severity:** Critical
- **Evidence:** `src/lib/router.ts#L18-L51`, `src/App.tsx#L11-L56`, `src/data/landingData.ts#L13-L21`, `index.html#L1-L18`
- **Why it matters:** All subpages (`#/about`, `#/about/:slug`, `#/blog`, `#/blog/:slug`, `#/case-studies`, `#/case-studies/:slug`, `#/projects/saas`) live behind URL hash fragments (`#/`). Googlebot, Bingbot, and AI crawlers (GPTBot, PerplexityBot, ClaudeBot) ignore hash fragments and treat the entire site as a single URL (`/`) with an empty `<div id="app"></div>` shell. None of your 10 case studies, blog articles, or capability proof pages can be indexed or cited in search/AEO/GEO.
- **Exact recommended fix:** Migrate from hash routing to standard Pathname routing (`History` API or React Router / TanStack Router) with Vite SSG/prerendering (e.g., `vite-ssg` or a static prerender script using `renderToStaticMarkup` which `qa-static.mjs` already proves works) so every route outputs a crawlable HTML file (`/about/index.html`, `/blog/<slug>/index.html`, `/case-studies/<slug>/index.html`). Change `base: './'` in `vite.config.ts#L8` to `base: '/'` and switch `./assets/...` paths to `/assets/...`.
- **Estimated effort:** 1–2 days

### [BL-02] 32.61 MB Build Output & 8.06 MB Above-the-Fold Hero Images
- **Severity:** Critical
- **Evidence:** `public/assets/hero/mountain-front.png` (3,167.9 KB), `public/assets/hero/mountain-summit.png` (2,614.5 KB), `public/assets/hero/mountain-back.png` (2,281.1 KB), `public/assets/process/process-road.png` (1,923.7 KB), `public/assets/case-studies/cs-mountain-*.png` (8.01 MB combined), `src/components/sections/HeroSection.tsx#L10-L24`
- **Why it matters:** On a 4G mobile connection (~10 Mbps), downloading 8.06 MB of hero PNGs alone takes **6.5+ seconds** before LCP can complete, plus massive memory pressure on mobile browsers. Every page visit also loads images without `width`/`height`, `decoding="async"`, or modern AVIF/WebP formats.
- **Exact recommended fix:** Convert all raster assets to WebP and AVIF with responsive `srcset` (`800w`, `1440w`, `2000w`), targeting `<150 KB` per hero layer and `<80 KB` per service/team image. Add `fetchPriority="high"` on the primary hero layer and `loading="lazy" decoding="async"` on below-the-fold images (`ArtworkImage.tsx`). Deduplicate `cs-mountain-*` and `hero/mountain-*`.
- **Estimated effort:** 0.5–1 day

### [BL-03] Missing Legal Pages Behind Mandatory Consent Checkbox
- **Severity:** Critical
- **Evidence:** `src/components/contact/BookCallModal.tsx#L459-L488`
- **Why it matters:** The booking modal collects PII (full name, email, phone number) and requires checking `"I accept the Terms & Conditions and Privacy Policy"`, yet neither "Terms & Conditions" nor "Privacy Policy" is a link—they are plain `<strong>` tags, and no Privacy Policy or Terms page exists anywhere in the repository. This violates GDPR/CCPA transparency requirements and erodes enterprise buyer trust.
- **Exact recommended fix:** Create dedicated `/privacy` and `/terms` routes (and footer links), and link the checkbox labels directly to them (`target="_blank" rel="noopener noreferrer"`).
- **Estimated effort:** 0.5 day

### [BL-04] Broken Browser QA Suite (`npm test` Fails)
- **Severity:** High
- **Evidence:** `package.json#L10`, `qa-browser.mjs#L5-L16`
- **Why it matters:** `npm test` fails on line 9 of `qa-browser.mjs` due to a hardcoded external path (`../../work/current-desktop.png`) and asserts obsolete DOM structures (`sections === 6`, `#about`, `#mission`, `#project-form` on initial load, `.header-cta`). There is no working automated verification against regressions.
- **Exact recommended fix:** Update `qa-browser.mjs` to write screenshots to a gitignored local folder (e.g., `fs.mkdir('test-artifacts', { recursive: true })`), update assertions to match the 4-section home page and modal triggers (`#open-inquiry-btn`, `#open-booking-btn`), and add route checks for `/about`, `/blog`, and `/case-studies`.
- **Estimated effort:** 2–3 hours

---

## 3. Technical SEO & Discoverability Audit

### [SEO-01] Missing `robots.txt`, `sitemap.xml`, and `site.webmanifest`
- **Severity:** High
- **Evidence:** `public/` contains only `public/assets/` (`Get-ChildItem -Force public`).
- **Why it matters:** Search engines have no crawl directives (`robots.txt`) or URL inventory (`sitemap.xml`) to discover the home page, About, Case Studies, SaaS Projects, or Blog articles.
- **Exact recommended fix:** Add `public/robots.txt` (allowing crawlers and pointing to `Sitemap: https://redituslabs.com/sitemap.xml`) and generate `public/sitemap.xml` covering all canonical routes.
- **Estimated effort:** 1 hour

### [SEO-02] Missing Canonical URL, Open Graph, Twitter Cards, and Social Preview Image
- **Severity:** High
- **Evidence:** `index.html#L1-L18`
- **Why it matters:** Sharing any Reditus Labs link on LinkedIn, X, Slack, or iMessage yields no preview image, no `og:title`, no `og:description`, and no Twitter card. Lack of `<link rel="canonical">` risks duplicate-content dilution across `www`/apex/query-param variants.
- **Exact recommended fix:** Add `<link rel="canonical">`, `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` (1200×630 raster PNG/JPG in `public/assets/brand/og-cover.png`), and `twitter:card` (`summary_large_image`) tags in `index.html` and per prerendered route. Also align `<meta name="theme-color" content="#ede7d7">` (`index.html#L6`) with `--paper: #f5f1e5` (`src/styles/tokens.css#L14`).
- **Estimated effort:** 2 hours

### [SEO-03] Static `<title>` and `<meta name="description">` Across All Routes
- **Severity:** High
- **Evidence:** `index.html#L8-L12`, `src/App.tsx` (no `document.title` or meta tag updates anywhere in `src/`).
- **Why it matters:** Every page—whether a technical blog post or Case Study #04—reports the exact same title `"Reditus — Creative Engineering Lab"`. This hurts click-through rate, browser tab usability, and page-level topical relevance.
- **Exact recommended fix:** Update `<title>`, `<meta name="description">`, and `<link rel="canonical">` per route (via prerendered HTML + a lightweight `useDocumentHead` effect on client navigation).
- **Estimated effort:** 2 hours

### [SEO-04] Zero Structured Data (JSON-LD) for Google Search, AEO, and GEO
- **Severity:** High
- **Evidence:** `index.html#L1-L18`, `src/` (0 occurrences of `application/ld+json`).
- **Why it matters:** AI answer engines (ChatGPT Search, Perplexity, Google AI Overviews) and rich snippets rely heavily on JSON-LD to verify entity identity, authorship, services, and case study outcomes.
- **Exact recommended fix:** Inject JSON-LD schemas:
  - `Organization` + `ProfessionalService` on `/` (with `sameAs` linking Instagram, LinkedIn, X from `SOCIAL_LINKS`).
  - `Article` / `BlogPosting` on blog detail pages (author, role, datePublished, headline, description).
  - `BreadcrumbList` on all subpages.
- **Estimated effort:** 3 hours

### [SEO-05] Semantic HTML & Heading Hierarchy Issues
- **Severity:** Medium
- **Evidence:**
  - `src/pages/AboutPage.tsx#L69-L88`: The `<h1>` splits `"ABOUT US"` into `<span aria-hidden="true">` SVG `U` + `<span className="sr-only">U</span>` + `ABO` / `T` / `S`, which causes screen readers and some parsers to read `"ABO U T S"` with spaces.
  - `src/components/sections/ServicesSection.tsx#L44-L57`: `<h2>` is a decorative giant backdrop (`REDITUS CORE STUDIO CAPABILITIES BUILD(7)`), while the actual section heading is hidden behind visual styling; card headings use `<h3>` in all-caps.
  - `src/pages/CaseStudiesPage.tsx#L86-L100`: Repeats `<h2>Challenge</h2>`, `<h2>System Built</h2>`, `<h2>Outcome</h2>` 10 times across 10 cards instead of giving each case study title a proper `<h2>` heading (`<strong>{study.title}.</strong>` is used inside `<p>`).
- **Exact recommended fix:** Use `aria-label="About Us"` on the `<h1>` with inner `aria-hidden="true"` visual spans in `AboutPage.tsx`. In `CaseStudiesPage.tsx`, make `{study.title}` the `<h2>` and use `<h3>` (or styled `<p className="mono">`) for Challenge/System Built/Outcome.
- **Estimated effort:** 2 hours

### [SEO-06] Missing `404` Handling & Orphaned / Unlinked Routes
- **Severity:** Medium
- **Evidence:** `src/lib/router.ts#L50`, `src/data/landingData.ts#L13-L21`
- **Why it matters:** Unknown URLs silently render the home page (`return { page: 'home' }`), creating soft-404s. Additionally, `#/projects/saas` and `#/about/:slug` are only reachable from deep inside a single service card or the bottom of the About page—never from the main navigation or footer.
- **Exact recommended fix:** Return a dedicated `{ page: 'not-found' }` route with a clear 404 page and links back to core sections; add key subpages (`SaaS Projects`, `Capabilities Proof`) to the footer navigation.
- **Estimated effort:** 2 hours

---

## 4. Performance & Core Web Vitals Audit

| Metric | Current Risk / Bottleneck | Evidence | Target |
| :--- | :--- | :--- | :--- |
| **LCP** | **Severe.** 8.06 MB of PNGs in Hero + 551 kB main JS + GSAP `SplitText` delaying headline paint (`opacity: 0` / `yPercent: 112`) | `HeroSection.tsx#L10-L24`, `motion.ts#L71-L100`, `dist/js/index-BszZthIh.js` | `< 2.5s` |
| **INP** | **Moderate-High.** Lenis RAF loop + GSAP ticker + Three.js render loop + `mousemove`/`pointermove` listeners on hero & service cards | `motion.ts#L54-L66`, `heroWebgl.ts#L88-L110` | `< 200ms` |
| **CLS** | **Moderate.** All `<img>` tags lack `width` and `height` attributes; `SplitText` wraps lines post-mount | `ArtworkImage.tsx#L8`, `HeroSection.tsx#L10-L24` | `< 0.05` |
| **FCP** | **Moderate-High.** 551 kB render-blocking entry JS + 99.98 kB CSS + 7 woff2 font files | `dist/js/index-BszZthIh.js`, `dist/css/index-BNExhbpO.css` | `< 1.8s` |
| **TTFB** | Dependent on static host; no `Cache-Control` / compression config in repo | No `_headers`, `vercel.json`, or `netlify.toml` | `< 400ms` |

### Key Performance Findings

#### [PERF-01] 469 kB Three.js Bundle Used Only for a 2D Noise Shader
- **Severity:** High
- **Evidence:** `src/lib/heroWebgl.ts#L1-L48`, `vite build` output (`dist/js/heroWebgl-BkUSWmPN.js = 469.12 kB`, `118.32 kB` gzip).
- **Why it matters:** You import `WebGLRenderer, Scene, OrthographicCamera, PlaneGeometry, ShaderMaterial, Mesh, Vector2` from `three` solely to render a 2D fullscreen quad with procedural Perlin-like cloud noise at 18% opacity (`density = smoothstep(...) * 0.18`). That costs **469 kB** of JS parse/compile time for an effect achievable in **~2.5 kB** of raw WebGL2/WebGL1 or a lightweight CSS gradient/SVG filter.
- **Exact recommended fix:** Replace Three.js in `heroWebgl.ts` with a ~60-line native WebGL shader helper (0 dependencies) and remove `three` + `@types/three` from `package.json`.
- **Estimated effort:** 2–3 hours

#### [PERF-02] Zero Route-Based Code Splitting (551 kB Entry Bundle)
- **Severity:** High
- **Evidence:** `src/App.tsx#L3-L9`, `vite build` output (`dist/js/index-BszZthIh.js = 551.13 kB`).
- **Why it matters:** A visitor landing on `/` downloads the entire code and data for `BlogPage` (23.9 KB + 14 KB data), `CaseStudiesPage` + `CaseStudyDetailPage` (11.4 KB + 16.7 KB data), `AboutPage` + `AboutProofPage` (16.1 KB + 10.3 KB data), `SaasProjectsPage`, and `BookCallModal` (17.2 KB) upfront.
- **Exact recommended fix:** Wrap all subpages and modals (`AboutPage`, `AboutProofPage`, `BlogPage`, `CaseStudiesPage`, `CaseStudyDetailPage`, `SaasProjectsPage`, `BookCallModal`, `SendInquiryModal`) in `React.lazy()` + `<Suspense>`.
- **Estimated effort:** 2 hours

#### [PERF-03] Duplicate Binary Images Across Directories
- **Severity:** High
- **Evidence:** SHA-256 hash comparison of `public/assets/`:
  - `public/assets/case-studies/cs-mountain-front.png` === `public/assets/hero/mountain-front.png` (**3,167.9 KB each**)
  - `public/assets/case-studies/cs-mountain-back.png` === `public/assets/hero/mountain-back.png` (**2,281.1 KB each**)
  - `public/assets/case-studies/cs-detail-peak.png` === `public/assets/contact/contact-peak.png` (**1,199.9 KB each**)
- **Why it matters:** **6.65 MB** of `dist/assets/` is wasted on byte-for-byte duplicate PNGs, plus `cs-mountain-summit.png` (2,565.0 KB) is nearly identical to `mountain-summit.png` (2,614.5 KB).
- **Exact recommended fix:** Consolidate shared mountain plates into `public/assets/shared/` (or `hero/`) and remove duplicates.
- **Estimated effort:** 30 minutes

#### [PERF-04] Unbounded Font Subsets & Unused Font Packages
- **Severity:** Medium
- **Evidence:** `src/main.tsx#L3` (`import '@fontsource-variable/roboto-condensed';`), `vite build` output (`dist/assets/roboto-condensed-*.woff2` = 7 files totaling **202.75 KB**, including Greek, Cyrillic, and Vietnamese subsets).
- **Why it matters:** `Roboto Condensed Variable` is only used in `src/styles/aboutPage.css#L101` and `#L289`, yet all 7 language subsets are bundled into `dist/assets/`.
- **Exact recommended fix:** Import only `@fontsource-variable/roboto-condensed/latin.css` (or load it dynamically in `AboutPage.tsx`) to eliminate 6 unused font files (~151 KB).
- **Estimated effort:** 15 minutes

#### [PERF-05] Missing Image Dimensions (`width`/`height`) and Lazy Loading
- **Severity:** Medium
- **Evidence:** `src/components/common/ArtworkImage.tsx#L7-L9`, `src/components/sections/ContactSection.tsx#L57-L71`, `src/pages/AboutPage.tsx#L40-L45`
- **Why it matters:** Off-screen images (including `ContactSection` loading 8 MB of mountain PNGs at page bottom) are fetched eagerly on initial page load, competing with hero assets for bandwidth.
- **Exact recommended fix:** Add `loading="lazy"` and `decoding="async"` to all below-the-fold images, and provide explicit `width`/`height` attributes to reserve layout space before decode.
- **Estimated effort:** 1 hour

---

## 5. Dead Code & Dependency Cleanup Report

### Unused / Dead Source Files
1. `src/components/sections/AboutSection.tsx` — **Unused.** Replaced by `AboutPage.tsx`; referenced nowhere in `src/`.
2. `src/components/ui/demo.tsx` — **Unused.** Component showcase demo file; imported nowhere.
3. `src/components/ui/menu-toggle-icon-demo.tsx` — **Unused.** Demo wrapper; imported nowhere.
4. `src/components/ui/sterling-gate-kinetic-navigation-demo.tsx` — **Unused.** Demo wrapper; imported nowhere.
5. `src/components/ui/wordmark-footer.tsx` — **Transitively dead.** Only imported by the unused `src/components/ui/demo.tsx`.

### Unused Imports & Assets
- `src/components/sections/ContactSection.tsx#L3`: `import { SectionMarker } from '../common/SectionMarker';` — **Unused import.**
- `src/components/sections/ProcessSection.tsx#L4`: `import { SectionMarker } from '../common/SectionMarker';` — **Unused import.**
- `public/assets/contact/contact-peak.png` (**1,199.9 KB**): **Unreferenced anywhere** in `src/` or `index.html`. (`ContactSection.tsx` uses `./assets/hero/mountain-*.png` instead.)

### Unused / Overweight Dependencies (`package.json`)
- `@fontsource-variable/manrope` (`^5.3.0`) — **Completely unused.** Manrope is loaded via `@font-face` from `/assets/fonts/manrope-latin-wght-normal.woff2` in `src/styles/tokens.css#L1-L7`.
- `@fontsource-variable/roboto` (`^5.2.0`) — **Completely unused.** Only `roboto-condensed` is imported.
- `three` (`^0.180.0`) + `@types/three` (`^0.180.0`) — **Overkill.** Replace with 60 lines of raw WebGL.
- `tailwindcss` (`^4.1.0`), `@tailwindcss/vite` (`^4.1.0`), `tw-animate-css` (`^1.4.0`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.7.3`), `components.json` — **Massive bloat.** After removing the dead `wordmark-footer.tsx` and `demo.tsx`, Tailwind utility classes are only used in `src/components/ui/menu-toggle-icon.tsx` (1 SVG component!). Replacing those 3 utility classes with standard CSS removes 5 npm packages and shrinks `dist/css/` significantly.

---

## 6. Architecture & Code Quality Assessment

### [ARCH-01] Non-Zero-Config Static Hosting & Deployment Readiness
- **Severity:** Medium
- **Evidence:** No `eslint.config.*`, no `.prettierrc`, no CI workflow (`.github/workflows/`), no security/caching header config (`_headers` / `vercel.json` / `netlify.toml`), and no `404.html` fallback.
- **Why it matters:** Without CI running typecheck, lint, build, and browser QA, broken tests (`qa-browser.mjs`) go unnoticed. Without cache headers, `dist/js/*-[hash].js` and `dist/css/*-[hash].css` may not get immutable long-term caching (`max-age=31536000, immutable`), while `index.html` must never be aggressively cached.
- **Exact recommended fix:** Add ESLint (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`), fix `qa-browser.mjs`, add a GitHub Actions CI workflow, and include host cache/security headers.
- **Estimated effort:** 0.5 day

### [ARCH-02] Duplicated Smooth-Scroll & Motion Boilerplate
- **Severity:** Medium
- **Evidence:** `src/lib/motion.ts` (696 lines), `src/lib/caseStudiesMotion.ts` (156 lines), `src/lib/aboutMotion.ts`, `src/lib/blogMotion.ts`.
- **Why it matters:** `Lenis` + `gsap.ticker` + `ScrollTrigger` setup is re-implemented separately in `motion.ts` and `caseStudiesMotion.ts`, increasing maintenance surface and risk of leaked RAF loops or inconsistent reduced-motion behavior.
- **Exact recommended fix:** Extract a shared `createLenisController()` utility in `src/lib/lenis.ts` reused across pages.
- **Estimated effort:** 2 hours

### [ARCH-03] `BookCallModal` Simulates Real-Time Scheduling Without Calendar Integration
- **Severity:** High
- **Evidence:** `src/components/contact/BookCallModal.tsx#L17-L26`, `#L187-L195`, `src/components/sections/ContactSection.tsx#L156-L160`
- **Why it matters:** `TIME_SLOTS` is a static client-side array with zero backend availability checking. When submitted, it posts a plain-text inquiry to Google Apps Script and displays `"Your call (...) is confirmed"`, even though no calendar invite was created and multiple users can book the same slot simultaneously.
- **Exact recommended fix:** Either integrate a real scheduling API (Cal.com / Google Calendar API) or change the copy to accurately state `"Call request received — we will send a calendar invite shortly"` rather than `"confirmed"`.
- **Estimated effort:** 2 hours (copy fix) / 1 day (Cal.com integration)

---

## 7. Security & Accessibility Findings

### Security

#### [SEC-01] Unprotected Public Contact Endpoint & Free Gmail Quota Risk
- **Severity:** High
- **Evidence:** `src/services/contactService.ts#L3-L4`, `apps-script/Code.gs#L3`, `#L87-L125`
- **Why it matters:** The Google Apps Script URL is hardcoded in client JS and accepts arbitrary `POST` requests with `text/plain` (no CORS preflight, no CAPTCHA/Turnstile, no rate limiting, no honeypot). An automated bot can spam the endpoint, exhausting the 100-email/day `MailApp` quota on `redituslabs@gmail.com` and filling the Google Sheet.
- **Exact recommended fix:** Add a hidden honeypot field + Cloudflare Turnstile (or equivalent) verified server-side, or proxy through a lightweight edge function with rate limiting. (Note: `apps-script/Code.gs` *does* properly sanitize spreadsheet formula injection via `sanitizeCell` and email header injection via `stripHeaderBreaks`, which is good.)
- **Estimated effort:** 0.5 day

#### [SEC-02] Missing HTTP Security Headers
- **Severity:** Medium
- **Evidence:** Repository root & `index.html` (no CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, or `X-Content-Type-Options`).
- **Why it matters:** Leaves the site exposed to clickjacking and lacks defense-in-depth against XSS.
- **Exact recommended fix:** Configure `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` in your hosting config (or `<meta>` CSP as a fallback).
- **Estimated effort:** 1 hour

### Accessibility (WCAG 2.2 AA)

#### [A11Y-01] Missing Focus Trap & Focus Restoration in Modals and Navigation Drawer
- **Severity:** High
- **Evidence:**
  - `src/components/contact/SendInquiryModal.tsx#L35-L47`
  - `src/components/contact/BookCallModal.tsx#L83-L110`
  - `src/components/ui/sterling-gate-kinetic-navigation.tsx#L246-L280`
- **Why it matters:**
  1. In both contact modals, pressing `Tab` moves focus behind the modal backdrop onto obscured page elements, and closing the modal does not restore focus to `#open-inquiry-btn` or `#open-booking-btn` (WCAG 2.4.3 Focus Order).
  2. In `SterlingGateKineticNavigation`, opening the menu sets `inert={true}` and `aria-hidden="true"` on `#menu-toggle` **while focus is still on `#menu-toggle`**, leaving keyboard focus stranded on an inert element instead of moving focus to the drawer close button or first nav link.
- **Exact recommended fix:** Implement a shared `useFocusTrap(isOpen, containerRef, triggerRef)` hook for both modals and the navigation drawer, moving focus inside on open and restoring focus to the trigger element on close.
- **Estimated effort:** 3–4 hours

#### [A11Y-02] `<div role="tablist">` Used for Navigation Links (`AboutProofPage`)
- **Severity:** Medium
- **Evidence:** `src/pages/AboutProofPage.tsx#L51-L73`
- **Why it matters:** Links (`<a href="#/about/...">`) are given `role="tab"` inside `role="tablist"` without `aria-controls` or arrow-key tab navigation (WCAG 4.1.2 / ARIA Authoring Practices).
- **Exact recommended fix:** Use a `<nav aria-label="Capability proof filter">` with `aria-current="page"` on the active link instead of `role="tablist"` / `role="tab"`.
- **Estimated effort:** 30 minutes

#### [A11Y-03] Hidden Header Brand on Scroll & Monospace Contrast Check
- **Severity:** Low
- **Evidence:** `src/components/ui/sterling-gate-kinetic-navigation.tsx#L70-L87`, `src/styles/base.css#L82-L89`
- **Why it matters:** Scrolling 8px hides the brand header (`is-scroll-hidden`), leaving only a floating hamburger icon. Also verify `--body: #586b74` and `#779199` rules on `--paper: #f5f1e5` meet 4.5:1 text contrast (`#586b74` on `#f5f1e5` is ~4.9:1, borderline for small text).
- **Exact recommended fix:** Keep a compact sticky bar or ensure all body/mono text meets >= 4.5:1 contrast.
- **Estimated effort:** 1 hour

---

## 8. UI/UX & Conversion Optimization

1. **Discoverability of Key Pages:** `Case Studies`, `Blog`, and `About Us` are buried inside the hamburger menu (which isn't even visible until you scroll 8px on the home page!). Desktop visitors arriving at `/` see only `"Explore the lab ↗"` and no visible top-level nav links. Expose primary navigation links (`About`, `Case Studies`, `Blog`, `Contact`) cleanly on desktop viewports.
2. **Conversion Path Friction:** On the home page, the primary CTA (`Contact` / `Book a call`) only appears at the very bottom of the 4-section scroll journey (`#contact`). Adding a subtle `"Book a call"` / `"Start a project"` CTA in the top header (note `ctaHref`/`ctaLabel` props already exist in `SterlingGateKineticNavigation`!) will immediately lift above-the-fold conversion.
3. **Contact Email Professionalism:** `redituslabs@gmail.com` (`src/data/landingData.ts#L11`, `apps-script/Code.gs#L3`) signals an early hobby project rather than an engineering lab. Migrate to a custom domain email (e.g., `hello@redituslabs.com`) before launch.
4. **Horizontal Case Studies (`CaseStudiesPage`):** Pinning a 10-column horizontal scroller requires `getPinDistance() >= 900px` of vertical scrolling; ensure mobile/touch users have clear horizontal swipe affordances and visible pagination cues.

---

## 9. Prioritized Remediation Roadmap

### Phase 1 — Quick Wins (Day 1)
1. Delete dead files (`AboutSection.tsx`, `demo.tsx`, `menu-toggle-icon-demo.tsx`, `sterling-gate-kinetic-navigation-demo.tsx`, `wordmark-footer.tsx`), unused imports (`SectionMarker` in `ContactSection.tsx` & `ProcessSection.tsx`), and unused `contact-peak.png` (1.2 MB).
2. Remove unused dependencies (`@fontsource-variable/manrope`, `@fontsource-variable/roboto`) and restrict `roboto-condensed` to `/latin.css`.
3. Deduplicate `cs-mountain-*` and `hero/mountain-*` PNGs (saves 6.65 MB immediately).
4. Add `public/robots.txt`, `public/sitemap.xml`, Open Graph / Twitter meta tags, `<link rel="canonical">`, and fix `theme-color` (`#f5f1e5`).
5. Fix `qa-browser.mjs` so `npm test` passes cleanly.

### Phase 2 — Performance & Accessibility (Days 2–3)
1. Compress and convert all `public/assets/` images to WebP/AVIF + responsive `srcset`; add `loading="lazy"`, `decoding="async"`, `width`/`height`, and `fetchPriority="high"` on the hero LCP image.
2. Replace `three` (`469 kB`) in `heroWebgl.ts` with raw WebGL2/1 (~2.5 kB) and remove `three` / `@types/three`.
3. Add `React.lazy()` code splitting for all 6 subpages and both contact modals.
4. Remove Tailwind v4 / `tw-animate-css` / `clsx` / `tailwind-merge` by converting `MenuToggleIcon.tsx` to plain CSS.
5. Implement `useFocusTrap` + focus restoration in `SendInquiryModal`, `BookCallModal`, and `SterlingGateKineticNavigation`; fix `role="tablist"` in `AboutProofPage`.

### Phase 3 — SEO, Legal & Production Hardening (Days 4–5)
1. Migrate from `#/` hash routing to Pathname routing + static HTML prerendering for all routes (`/`, `/about`, `/about/:slug`, `/blog`, `/blog/:slug`, `/case-studies`, `/case-studies/:slug`, `/projects/saas`, `/privacy`, `/terms`).
2. Add JSON-LD structured data (`Organization`, `ProfessionalService`, `BlogPosting`, `BreadcrumbList`) and dynamic per-route `<title>` / `<meta name="description">`.
3. Create `/privacy` and `/terms` pages and link them from `BookCallModal` and `Footer`.
4. Protect the contact endpoint (honeypot + Turnstile or edge proxy), configure `hello@redituslabs.com`, and add real calendar availability or honest request-confirmation copy.
5. Add ESLint, security/caching headers (`_headers` / host config), and a CI workflow.

---

## 10. Final Verdict

### Top 10 Issues That Must Be Fixed
1. **Hash-based routing (`#/`) + empty `<div id="app">`** prevents Google and AI search engines from indexing any subpage, blog post, or case study.
2. **32.61 MB `dist/` bundle** with **8.06 MB** of unoptimized hero PNGs destroys mobile LCP.
3. **Mandatory Privacy Policy & Terms checkbox** in `BookCallModal.tsx` has no linked legal pages anywhere on the site.
4. **`npm test` (`qa-browser.mjs`) is broken** and tests an obsolete 6-section DOM.
5. **469 kB `three` bundle** used solely for a 2D noise shader, plus **551 kB** unsplit main JS bundle.
6. **Missing `robots.txt`, `sitemap.xml`, canonical URL, Open Graph/Twitter cards, and JSON-LD**.
7. **Broken keyboard focus management** in both modals (no focus trap/restoration) and the navigation drawer (focus stranded on an `inert` toggle button).
8. **Fake calendar availability** in `BookCallModal` claiming bookings are `"confirmed"` without calendar integration.
9. **Unprotected public Apps Script endpoint** using a free `@gmail.com` address (100 emails/day limit) with no bot/spam protection.
10. **Dead code & unused dependencies** (`AboutSection.tsx`, 4 unused UI/demo files, 1.2 MB unused `contact-peak.png`, 6.65 MB duplicate mountain PNGs, Tailwind stack used for 1 SVG icon).

### Quick Wins (< 1 Day)
- Delete dead files, unused imports, duplicate PNGs, and unused font packages.
- Add `robots.txt`, `sitemap.xml`, OG/Twitter meta tags, and fix `qa-browser.mjs`.
- Add `loading="lazy"`, `decoding="async"`, and `React.lazy()` route splitting.

### High-Impact Deeper Work
- Convert all raster images to WebP/AVIF with `srcset` (reduces `dist/` from ~32.6 MB to < 3 MB).
- Migrate `#/` hash routing to Pathname routing + static prerendering + JSON-LD.
- Replace `three` with raw WebGL and strip out Tailwind for 1 SVG icon.
- Add real focus traps, `/privacy` & `/terms`, Turnstile/rate-limiting, and ESLint + CI.

### Delete / Refactor / Optimize / Redesign
- **Delete:** `src/components/sections/AboutSection.tsx`, `src/components/ui/demo.tsx`, `src/components/ui/menu-toggle-icon-demo.tsx`, `src/components/ui/sterling-gate-kinetic-navigation-demo.tsx`, `src/components/ui/wordmark-footer.tsx`, `public/assets/contact/contact-peak.png`, duplicate `cs-mountain-*.png` files, `@fontsource-variable/manrope`, `@fontsource-variable/roboto`.
- **Refactor:** `src/lib/router.ts` (to Pathname routing), `src/lib/heroWebgl.ts` (drop `three`), `src/components/ui/menu-toggle-icon.tsx` (drop Tailwind), shared `useFocusTrap` and `createLenisController`.
- **Optimize:** Compress all PNG/JPG assets to WebP/AVIF; lazy-load subpages and modals; restrict `roboto-condensed` to Latin subset.
- **Redesign:** Expose desktop header navigation & above-the-fold CTA instead of hiding the header after 8px of scroll; align `BookCallModal` copy/API with real scheduling; add `/privacy`, `/terms`, and `404` pages.

### Is This Website Genuinely Production-Ready?
**No.** While the visual design and motion engineering are polished, shipping a **32.6 MB** bundle with **unindexable `#/` routes**, **broken automated tests**, **missing legal pages behind a consent checkbox**, **keyboard focus traps missing on modals/menus**, and **an unprotected free-Gmail contact endpoint** would fail real-world SEO, performance, accessibility, and legal standards. Completing Phases 1–3 of the roadmap will bring it to true production quality.
