import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "bhalu-ratangarh-digital-village",
    index: "01",
    title: "Bhalu Ratangarh Digital Village",
    subtitle: "Community & Cultural Portal · Chamu, Jodhpur",
    status: "Live · Partial Donation",
    evidence: "VERIFIED",
    shortDescription:
      "A multi-page digital portal for Bhalu Ratangarh village featuring an interactive Leaflet map, local directories, gallery, videos, and Supabase-backed community forms.",
    overview:
      "Built for Bhalu Ratangarh (Chamu, Jodhpur, Rajasthan) under the bilingual title 'Bhalu Ratangarh Digital Village | म्हारी माटी, म्हारो मान'. The repository contains 16 page files across cultural, directory, media, and admin routes, integrating OpenStreetMap via Leaflet and community forms wired to Supabase.",
    roleNote: "Public repository under Aaditya Sharma's GitHub; solo vs. team split not documented.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "Leaflet",
      "Framer Motion",
      "Vercel",
    ],
    liveUrl: "https://bhalu-ratangarh-website.vercel.app/",
    githubUrl: "https://github.com/adityasharma-jdp/Bhalu-Ratangarh-website",
    screenshotDesktop: "/images/projects/bhalu-ratangarh.png",
    screenshotAlt: "Bhalu Ratangarh Digital Village live website preview",
    accentHex: "#B85C5C",
    highlights: [
      "Multi-page architecture covering about, explore, interactive map, shops, temples, areas, institutions, gallery, videos, and community pages.",
      "Interactive village mapping implemented with Leaflet and React-Leaflet.",
      "Community and contact persistence integrated with Supabase and serverless API routes on Vercel.",
    ],
    caveats: [
      "Donation workflow (Donate, DonateStatus, and webhook API routes) is partially functional / in development — not a complete payment system.",
      "Not presented as an officially authorized government portal.",
    ],
    architectureKind: "live-capture",
  },
  {
    slug: "farmpulse-ai",
    index: "02",
    title: "FarmPulse AI",
    subtitle: "Predictive Maintenance Digital Twin · kisan-Setu",
    status: "Hackathon Prototype",
    evidence: "VERIFIED",
    shortDescription:
      "Hackathon prototype (NexHack 2.0) combining a React/TypeScript dashboard, a 26-route FastAPI backend, and scikit-learn models to assess farm machinery failure risk on simulated telemetry.",
    overview:
      "Developed for NexHack 2.0 (Problem Statement 08: AI in Agriculture) at Geeta University. The source repository (`kisan-Setu`) implements a full multi-tier prototype: a React 18 + Recharts frontend with 15 routes (including an English/Hindi Farmer Portal), a FastAPI + SQLAlchemy backend with 12 database tables, and scikit-learn Random Forest classifiers and regressors trained on generated fleet telemetry.",
    roleNote: "Owner-confirmed repository (`kisan-Setu`); solo vs. team contribution not stated.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "FastAPI",
      "SQLAlchemy",
      "scikit-learn",
    ],
    githubUrl: "https://github.com/adityasharma-jdp/kisan-Setu",
    screenshotAlt: "FarmPulse AI predictive maintenance architecture schematic",
    accentHex: "#7FB069",
    highlights: [
      "FastAPI backend (`backend/main.py`) exposing 26 routes for telemetry, predictions, alerts, technicians, spare parts, work orders, and CSV export.",
      "SQLAlchemy schema spanning 12 relational tables backed by SQLite and synthetic telemetry generators.",
      "Bilingual English and Hindi interface support (`translations.ts`) with baseline vs. predictive maintenance comparison.",
    ],
    caveats: [
      "Hackathon prototype only — not deployed to a live production URL.",
      "All telemetry datasets and model metrics are computed on synthetic/simulated machine data, not real-world tractors.",
    ],
    architectureKind: "farmpulse-blueprint",
  },
  {
    slug: "edunex-erp",
    index: "03",
    title: "EduNex ERP",
    subtitle: "Multi-School Management Entry Platform",
    status: "Live",
    evidence: "VERIFIED",
    shortDescription:
      "A multi-school SaaS ERP web platform featuring dedicated entry portals and registration flows for Administrators, Teachers, and Students.",
    overview:
      "Live deployment presenting a multi-school school-management platform ('Smart School Management. Simplified.'). Features Home, About, Services, and Contact navigation alongside a role-selection interface routing users into Administrator, Teacher, and Student portals plus school and student registration flows.",
    roleNote: "Live deployment verified; repository not public and module internals unverified.",
    technologies: ["Vercel"],
    liveUrl: "https://edunex-erp-tau.vercel.app/",
    screenshotDesktop: "/images/projects/edunex-erp.png",
    screenshotAlt: "EduNex ERP live landing and role-selection website preview",
    accentHex: "#6B9AC4",
    highlights: [
      "Role-selection hub separating Administrator, Teacher, and Student entry experiences.",
      "Verified live onboarding routes: `/`, `/register-school`, `/student/register`, and `/forgot-password`.",
    ],
    caveats: [
      "External navigation links `/about`, `/services`, and `/contact` on the deployed site currently return HTTP 404 (external deployment; source repository not public).",
      "Public landing and registration entry flows are live; underlying ERP modules are not independently verified as production-ready.",
    ],
    architectureKind: "live-capture",
  },
  {
    slug: "geeta-cse-guide",
    index: "04",
    title: "Geeta CSE Guide",
    subtitle: "Independent CSE Education Guide 2026–27",
    status: "Live",
    evidence: "VERIFIED",
    shortDescription:
      "An independent, student-built Next.js guide helping prospective students explore CSE programmes, specializations, eligibility, fees, and FAQs at Geeta University.",
    overview:
      "Built with Next.js and deployed on Vercel to organize prospective student information for Geeta University's computing degrees — covering B.Tech CSE, CSE AI & ML, Cyber Security, Data Science, Full Stack, and BCA Hons. Includes course search, dedicated programme detail pages, FAQs, and a transparent unofficial-site disclaimer.",
    roleNote: "Student-built independent informational website.",
    technologies: ["Next.js", "Vercel"],
    liveUrl: "https://geeta-cse-guide.vercel.app/",
    screenshotDesktop: "/images/projects/geeta-cse-guide.png",
    screenshotAlt: "Geeta CSE Guide Next.js website preview",
    accentHex: "#D4A373",
    highlights: [
      "Interactive course search and six structured programme detail pages.",
      "Dedicated sections for specializations, admissions, eligibility, fees & scholarships, resources, and FAQs.",
    ],
    caveats: [
      "Explicitly an independent, unofficial student guide — not affiliated with or endorsed as the official Geeta University website.",
      "Tech stack beyond Next.js and Vercel is not independently verified.",
    ],
    architectureKind: "live-capture",
  },
  {
    slug: "terroso-cafe-and-bake-house",
    index: "05",
    title: "Terroso Cafe & Bake House",
    subtitle: "Bakery & Cafe Showcase Demo · Panipat",
    status: "Live Demo",
    evidence: "VERIFIED",
    shortDescription:
      "A multi-page static bakery showcase website featuring a category shop, interactive shopping-bag drawer, search overlay, and WhatsApp enquiry integration.",
    overview:
      "A multi-page static website (`Home`, `About`, `Menu`, `Shop`, `Blog`, `FAQ`, `Contact`) crafted for a Panipat cafe & bake house concept. Includes category filtering across Cakes, Pastries, Cupcakes, Cookies, Brownies, and Fresh Breads, a slide-out cart drawer with subtotal calculation, and pre-filled WhatsApp enquiry buttons.",
    roleNote: "Live demo website; commercial relationship not claimed.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel"],
    liveUrl: "https://terroso-cafe-and-bake-house.vercel.app/",
    screenshotDesktop: "/images/projects/terroso-cafe.png",
    screenshotAlt: "Terroso Cafe and Bake House live demo website preview",
    accentHex: "#C98A5B",
    highlights: [
      "Six-category storefront layout with interactive shopping-bag drawer and live subtotal UI.",
      "Search overlay, brand story sections, and pre-filled WhatsApp enquiry action.",
    ],
    caveats: [
      "Demo / showcase only: checkout explicitly displays 'Sample checkout — payment integration required' with no live payment processing.",
      "Customer reviews on the site are labeled sample content, and product imagery comes from stock sources.",
    ],
    architectureKind: "live-capture",
  },
  {
    slug: "bharat-bc-management-app",
    index: "06",
    title: "Bharat BC Management App",
    subtitle: "Personal & Family Collection Tracker (Mobile)",
    status: "In Development",
    evidence: "OWNER-REPORTED",
    shortDescription:
      "An in-development Flutter and Supabase mobile app designed for managing BC collections, due dates, Hindi reminder preparation, and PDF receipts.",
    overview:
      "Currently in active development for personal and family use (administerable by Aaditya and his father). The planned application scope organizes ₹1,000 and ₹2,000 BC collection tiers, member and payment tracking, due-date schedules, Hindi/Devanagari reminder preparation, and white-and-blue PDF receipt generation.",
    roleNote: "Owner-reported mobile build in progress; no public repository or build released yet.",
    technologies: ["Flutter", "Dart", "Supabase"],
    screenshotAlt: "Bharat BC Management App in-development architecture preview",
    accentHex: "#5B8DEF",
    highlights: [
      "Planned support for ₹1,000 and ₹2,000 collection cycles with member and payment ledger tracking.",
      "Designed for Hindi / Devanagari typography, due-date reminders, and PDF receipt generation.",
    ],
    caveats: [
      "In development — not publicly launched, and no source repository or live build is published.",
      "All 10 scoped features remain in development; no real member data or private signatures are displayed.",
    ],
    architectureKind: "bharat-bc-blueprint",
  },
];
