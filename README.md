# Aaditya Sharma — Developer Portfolio

A dark cinematic developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, **Framer Motion**, and **Lucide Icons**.

## Architecture Overview

```text
src/
├── animations/        # GSAP + ScrollTrigger setup & Lenis smooth scroll provider
├── app/               # App Router layout, home page, /work/[slug] case studies, SEO & OG routes
├── components/
│   ├── layout/        # Preloader, Navbar + Projects Catalog drawer, CustomCursor, Footer
│   ├── sections/      # Hero, HorizontalReel, Projects, About, Skills, Experience, Certificates, Profiles, Contact
│   └── ui/            # EvidenceBadge, StatusBadge, MagneticButton, RevealText, ProjectBlueprintVisual
├── data/              # Typed, evidence-tagged content sourced strictly from AADITYA-PORTFOLIO-ASSETS
└── types/             # TypeScript interfaces for projects, skills, experience, certificates, social links
public/
├── images/            # Verified portrait photos & live project screenshots
└── certificates/      # 15 verified certificate preview images & individual authoritative PDFs
```

## Content & Privacy Compliance

- All text, dates, project statuses, and certificate details reflect verified records from `AADITYA-PORTFOLIO-ASSETS`.
- Private contact details (`email` and `mobile number`) and the unredacted resume PDF are excluded from public pages and static assets pending explicit publication approval.
- Unverified items (`Saiket Systems`, `Bootstrap`) are excluded per asset-kit verification rules.
- Resume-reported and owner-reported entries (`Cognifyz Technologies`, `CodSoft`, `TSEC Club`, `Bharat BC Management App`) are labeled transparently.

## Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub (keep `AADITYA-PORTFOLIO-ASSETS/` ignored or remove before pushing if you do not want internal notes or private originals in git history).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set the optional environment variable:
   - `NEXT_PUBLIC_SITE_URL`: your production domain (for canonical Open Graph & `sitemap.xml` URLs), e.g. `https://aaditya-sharma.vercel.app`.
4. Leave Build Command as `npm run build` and Output Directory as `.next`.
5. Click **Deploy**.
