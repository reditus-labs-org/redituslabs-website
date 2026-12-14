# Reditus Labs — continuous landing page

A full-width, continuous landing page built with React, TypeScript (`.tsx`), Vite, Tailwind CSS, GSAP, Lenis, and Three.js using the approved cream, petrol teal, and Terminal orange identity. Sections: Hero, About, Mission, Capabilities, Process, Contact, and Footer. There is one header in the hero and no enclosing section cards.

## Project Structure

- `index.html` — Minimal HTML shell loading `/src/main.tsx`
- `src/main.tsx` — Entry spine mounting `<App />` and importing `./style.css`
- `src/App.tsx` — Application root component
- `src/pages/HomePage.tsx` — Landing page composition and motion lifecycle hook
- `src/pages/AboutProofPage.tsx` — Dedicated About Proof page (`#/about/:slug`) showcasing proof for capabilities `01`–`04`
- `src/pages/BlogPage.tsx` — Dedicated Lab Journal & article reader page (`#/blog`, `#/blog/:slug`)
- `src/pages/SaasProjectsPage.tsx` — Dedicated SaaS & Product Engineering portfolio page (`#/projects/saas`)
- `src/components/common/` — Reusable UI primitives (`ArrowIcon.tsx`, `ArtworkImage.tsx`, `BrandMark.tsx`, `Folio.tsx`, `SectionMarker.tsx`)
- `src/components/layout/` — Site chrome (`Header.tsx`, `Footer.tsx`, `SubpageLayout.tsx`)
- `src/components/sections/` — Page sections (`HeroSection.tsx`, `AboutSection.tsx`, `MissionSection.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`, `ContactSection.tsx`)
- `src/data/` — Structured landing, proof, blog, and SaaS project content (`landingData.ts`, `aboutProofData.ts`, `blogData.ts`, `projectsData.ts`)
- `src/services/contactService.ts` — Contact form API client (`VITE_CONTACT_ENDPOINT`)
- `src/lib/` — Hash routing, animation, and WebGL orchestration (`router.ts`, `motion.ts`, `heroWebgl.ts`)
- `src/styles/` — Modular CSS (`tokens.css`, `base.css`, `layout.css`, `sections.css`, `subpages.css`, `responsive.css`) imported via the `src/style.css` spine
- `src/types/content.ts` — Shared TypeScript interfaces
- `public/assets/` — Dedicated per-section high-resolution images, vector brand mark, and fonts (`brand/`, `fonts/`, `hero/`, `about/`, `mission/`, `services/`, `process/`, `contact/`)
- `apps-script/Code.gs` — Bound Google Apps Script handler for inquiry storage and email notification

## Run

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Production: `npm run build` outputs an organized static bundle into `dist/`:
- `dist/index.html`
- `dist/css/` — Bundled stylesheets
- `dist/js/` — Application and lazy WebGL chunks
- `dist/assets/` — Static images and fonts

Deploy the contents of `dist/` to a static host.

## Subject motion

The hero uses a transparent three-layer mountain sprite and an independent textured orange sun. The explorer is part of his supporting summit layer so he remains grounded. GSAP controls different movement rates and a short desktop pinned sequence. About assembles four complementary collage pieces; the eye and service illustrations have their own reveals. The Process scene pins on desktop, progresses through four stages, and moves an orange marker along the road using MotionPath. A single explorer stays centered on the road. The Contact illustration settles into place independently.

Lenis is synchronized with GSAP. SplitText animates headline lines. Three.js adds restrained scroll-responsive atmosphere. Small screens use natural flow with shorter artwork reveals. Reduced-motion mode removes the cinematic animation. Artwork is decorative; all copy, navigation, and form fields are real HTML.

## Contact

The form validates the client's name, email, and project details, then submits them directly in-page via `POST` to the configured Google Apps Script Web App endpoint (`VITE_CONTACT_ENDPOINT`, defaulting to the deployed Reditus Labs endpoint) without navigating away or opening an email client. The bound script in `apps-script/Code.gs` stores each inquiry (`Timestamp`, `Name`, `Email`, `Project Details`) in a private, restricted Google Sheet owned exclusively by **redituslabs@gmail.com** (without placing any spreadsheet link or ID on the website) and immediately sends an email notification to **redituslabs@gmail.com** with `Reply-To` set to the client's address. A direct **redituslabs@gmail.com** email link is also provided.

## Checks and preview

`npm run test` runs structural and isolated Chromium browser checks. Google Chrome must be installed for the browser checks. They cover five widths (320,375,768,1024,1440), horizontal overflow, one header, six sections, menu operation, anchor navigation, validation, actual mountain movement, two desktop pins, Process progress and JavaScript errors. Desktop/mobile and Process screenshots were visually reviewed and defects corrected.

`npm run inspect` opens a separate Chrome window via Playwright. It serves the production files through local request interception at reditus.test; this is a local preview, not a published address. Close that window to end the preview.

The design is adapted from the approved raster concept into a responsive, continuous landing page. It is not a pixel-for-pixel copy of the six-panel presentation board, nor a clone of the reference websites' proprietary effects.
