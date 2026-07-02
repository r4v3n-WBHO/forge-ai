# Forge AI — Website

Premium marketing site for **Forge AI**, an AI consulting & automation business.
Tagline: _"Building AI systems that pay for themselves."_

Built with **Vite + React 18 + TypeScript + Tailwind CSS 3**, `lucide-react` icons,
`react-router-dom` (ready for future pages) and `react-helmet-async` (per-page SEO).
Light/dark mode, subtle scroll animations, fully responsive, accessibility-minded.

---

## Quick start

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check (tsc) + production build to /dist
npm run preview    # preview the production build
npm run lint       # eslint (if configured)
```

Node 20+ recommended.

---

## ⚠️ Replace these placeholders before launch

All live in **`src/data/site.ts`** (search for `TODO`):

| What | Field | Current placeholder |
| --- | --- | --- |
| Booking link (Cal.com / Calendly / HubSpot) | `site.bookingUrl` | `https://cal.com/forge-ai/ai-assessment` |
| Contact email | `site.email` | `hello@forgeai.co.za` |
| LinkedIn URL | `site.socials.linkedin` | `.../company/forge-ai` |
| YouTube channel URL | `site.socials.youtube` / `site.youtube.channelUrl` | `.../@forgeai` |
| Latest YouTube video id | `site.youtube.latestVideoId` | sample id |

Other launch tasks:

- Set the real production domain in `index.html` (canonical + Open Graph URLs),
  `public/robots.txt` and `public/sitemap.xml` (currently `https://forgeai.co.za/`).
- Replace the placeholder **testimonials** in `src/data/testimonials.ts` with real ones.
- (Optional) Replace `public/og-image.svg` with a designed share image (1200×630).

---

## Project structure

```
src/
  main.tsx                 App bootstrap (Router + Theme + Helmet providers)
  App.tsx                  Routes + layout (Header / Footer / skip-link)
  index.css                Tailwind layers + theme tokens + reveal animation
  lib/
    theme.tsx              Light/dark ThemeProvider + useTheme
    reveal.tsx             <Reveal> + useReveal (IntersectionObserver scroll-in)
    utils.ts               cn(), formatCurrency(), formatNumber(), clamp()
    roi.ts                 ROI model — computeRoi(), defaults & limits
  data/                    All editable content (single source of truth)
    site.ts                Brand, nav, footer, contact, social, section ids
    trust.ts steps.ts integrations.ts industries.ts why.ts testimonials.ts
  components/
    ui/                    Design-system primitives
      Container Section SectionHeading Button Card Badge
    layout/                Header, Footer, ThemeToggle, BrandLogo
    sections/              One file per landing-page section
      Hero Trust HowItWorks RoiCalculator Integrations
      VideoSection Industries WhyForgeAI Testimonials CTA
  pages/
    HomePage.tsx           Assembles the sections (+ page SEO)
    PlaceholderPage.tsx    Scaffold for future pages
    NotFound.tsx           404
public/                    favicon.svg, og-image.svg, robots.txt, sitemap.xml
```

## Design system

- **Colours** (Tailwind + CSS variables in `index.css`):
  - `forge-*` — orange accent (the "forge" spark), `forge-500` = `#FF7A00`.
  - `navy-*` — deep navy / charcoal (primary text + dark surfaces).
  - `success-*` — green, reserved for ROI / savings figures.
  - Semantic tokens `background` / `surface` / `card` / `border` / `foreground` /
    `muted-foreground` flip automatically between light and dark.
- **Type**: Inter (body) + Sora (display headings), via Google Fonts.
- **Motion**: lightweight, dependency-free scroll reveals; respects
  `prefers-reduced-motion`.

## Editing content

Almost all copy and data lives in `src/data/*`. To change a section's words,
cards, industries, integrations or testimonials, edit the relevant data file —
the components render from it. Icons are `lucide-react` components referenced
directly in the data files.

## Adding future pages (CMS / blog / case studies)

Routes are already stubbed in `src/App.tsx` (`/about`, `/blog`, `/case-studies`,
`/pricing`, `/resources`, `/privacy`) using `PlaceholderPage`. Replace a stub with
a real page component, reuse the `ui/` primitives, and add a `<Helmet>` block for
its SEO. Nav/footer links live in `src/data/site.ts`.

## SEO

- Rich meta + Open Graph + Twitter tags and `ProfessionalService` JSON-LD in
  `index.html`; per-route `<title>`/description via `react-helmet-async`.
- `robots.txt` + `sitemap.xml` in `public/`.
- Semantic headings, anchored sections, accessible landmarks.
- Note: this is a client-rendered SPA. If crawler coverage becomes critical,
  add static pre-rendering (e.g. `vite-react-ssg`) — the app is structured for it.
