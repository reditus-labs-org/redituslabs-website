# Reditus Labs — Website

![Reditus Labs](public/assets/brand/og-cover.jpg)

Official website for **Reditus Labs** (`https://reditus-labs.netlify.app/`), a creative engineering lab building digital products, intelligent systems, SaaS platforms, and interfaces.

Built with React 19, TypeScript, Vite 7, GSAP 3, Lenis, and native WebGL, with static HTML prerendering for all routes.

---

## Quick Start

Requires **Node.js 22+** and Google Chrome (for Playwright browser QA).

```sh
npm ci
npm run dev
```

### Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server at `127.0.0.1:5173` |
| `npm run build` | Run `tsc --noEmit`, Vite production build, and static prerendering (`scripts/prerender.mjs`) |
| `npm run preview` | Preview the `dist/` production build locally |
| `npm test` | Run static SSR assertions (`scripts/qa-static.mjs`) and Playwright Chromium checks (`scripts/qa-browser.mjs`) |
| `npm run inspect` | Open an isolated Chromium preview window at `reditus.test` |

---

## Project Structure

```text
├── apps-script/          # Google Apps Script handler (Code.gs) for inquiry & call-request emails/sheets
├── docs/                 # Engineering audit report and legal policy source documents
├── netlify.toml          # Netlify build, security headers (CSP, X-Frame-Options), and cache rules
├── public/
│   ├── assets/           # Optimized WebP artwork, brand SVG/OG cover, and self-hosted woff2 fonts
│   ├── robots.txt        # Crawler directives pointing to sitemap.xml
│   └── sitemap.xml       # Base sitemap (expanded during build by scripts/prerender.mjs)
├── scripts/
│   ├── prerender.mjs     # Generates static HTML for all 33 routes, 404.html, and dist/sitemap.xml
│   ├── preview-browser.mjs # Isolated Chromium preview at reditus.test
│   ├── qa-static.mjs     # SSR markup, asset existence, and prerendered output checks
│   └── qa-browser.mjs    # Playwright checks across 320px–1440px, motion, menu, forms, and routes
├── src/
│   ├── components/       # Common primitives, layout chrome, home sections, contact modals, kinetic nav
│   ├── data/             # Typed content modules (landing, about, proof, case studies, blog, SaaS)
│   ├── lib/              # Pathname router, SEO/JSON-LD builders, GSAP/Lenis motion, native WebGL, focus trap
│   ├── pages/            # Lazy-loaded route views (Home, About, AboutProof, Blog, CaseStudies, SaaS, Legal, 404)
│   ├── services/         # Contact form submission client (VITE_CONTACT_ENDPOINT)
│   ├── styles/           # Modular CSS tokens, base, layout, sections, subpages, and responsive rules
│   └── types/            # Shared TypeScript interfaces
```

---

## Routes & SEO

Subpages use clean History API pathname routing with full static HTML prerendering in `dist/`:

- `/` — Home (Hero, Capabilities, Process, Contact)
- `/about` & `/about/:capability` — Lab story, mission, team, and capability proofs
- `/case-studies` & `/case-studies/:slug` — Case study showcase and technical breakdowns
- `/blog` & `/blog/:slug` — Engineering journal and article reader
- `/projects/saas` — SaaS & product engineering portfolio
- `/privacy` & `/terms` — Privacy Policy and Terms & Conditions

Each prerendered route includes a canonical URL, Open Graph / Twitter Card metadata, and JSON-LD structured data (`Organization`, `ProfessionalService`, `BlogPosting`, `Article`, `BreadcrumbList`).

---

## Contact Form & Environment

- Inquiries and discovery call requests submit via `POST` (`text/plain`) to `VITE_CONTACT_ENDPOINT` (defaulting to the deployed Reditus Labs Google Apps Script Web App in `src/services/contactService.ts`).
- Both forms include a hidden `website` honeypot field validated server-side in `apps-script/Code.gs`.
- Re-deploy `apps-script/Code.gs` in Google Apps Script whenever modifying server-side validation.
