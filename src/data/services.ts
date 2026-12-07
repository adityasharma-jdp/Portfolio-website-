export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  targetHref: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01/",
    title: "Frontend & Web Development",
    description:
      "Building responsive, accessible multi-page websites and web apps with React, Next.js, TypeScript, HTML, CSS, and Tailwind CSS.",
    targetHref: "#work",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02/",
    title: "Dashboard & Data Analytics",
    description:
      "Designing interactive Power BI dashboards, Excel workflows, and structured visual reporting backed by certified coursework.",
    targetHref: "#skills",
    tags: ["Power BI", "Excel", "Data Analytics"],
  },
  {
    number: "03/",
    title: "Applied AI & ML Prototyping",
    description:
      "Prototyping FastAPI backends, SQLAlchemy schemas, and scikit-learn predictive models for hackathon & experimental concepts.",
    targetHref: "/work/farmpulse-ai",
    tags: ["Python", "FastAPI", "scikit-learn"],
  },
  {
    number: "04/",
    title: "Creative Media & UI Design",
    description:
      "Crafting clean interface layouts, Design Thinking prototypes, and promotional club graphics & video edits.",
    targetHref: "#experience",
    tags: ["Design Thinking", "UI Layouts", "TSEC Media"],
  },
];
