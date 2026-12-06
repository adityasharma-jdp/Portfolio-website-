import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    subtitle: "Verified across live deployments, internships & public repositories",
    items: [
      { name: "HTML", evidence: "VERIFIED", note: "CERT-02 · Terroso · HTML notes repo" },
      { name: "CSS", evidence: "VERIFIED", note: "CERT-02 · HTML/CSS notes repo" },
      { name: "JavaScript", evidence: "VERIFIED", note: "React exercises · Resume" },
      { name: "TypeScript", evidence: "VERIFIED", note: "Bhalu Ratangarh · FarmPulse AI" },
      { name: "React", evidence: "VERIFIED", note: "CERT-02 · Bhalu Ratangarh · FarmPulse AI" },
      { name: "Next.js", evidence: "VERIFIED", note: "Geeta CSE Guide · Portfolio" },
      { name: "Tailwind CSS", evidence: "VERIFIED", note: "Bhalu Ratangarh (v4) · FarmPulse AI (v3)" },
    ],
  },
  {
    id: "programming",
    title: "Programming Languages",
    subtitle: "Systems fundamentals, scripting & application logic",
    items: [
      { name: "C", evidence: "VERIFIED", note: "c-notes public repository (9 programs)" },
      { name: "C++", evidence: "VERIFIED", note: "CODESOFT & My-Cpp-notes repositories" },
      { name: "Python", evidence: "VERIFIED", note: "FastAPI backend & ML scripts in kisan-Setu" },
      { name: "Dart", evidence: "OWNER-REPORTED", note: "Bharat BC Management App (in development)" },
    ],
  },
  {
    id: "backend-platforms",
    title: "Backend, Data Platforms & Deployment",
    subtitle: "Databases, APIs, mobile tooling & cloud hosting",
    items: [
      { name: "Supabase", evidence: "VERIFIED", note: "Bhalu Ratangarh · Bharat BC (in dev)" },
      { name: "FastAPI", evidence: "VERIFIED", note: "26-route API in kisan-Setu" },
      { name: "Vercel", evidence: "VERIFIED", note: "Four deployed web projects" },
      { name: "Git & GitHub", evidence: "VERIFIED", note: "11 public repositories & CI workflows" },
      { name: "Flutter", evidence: "OWNER-REPORTED", note: "In progress · Bharat BC Management App" },
    ],
  },
  {
    id: "data-ai",
    title: "Data Analytics, AI & Fundamentals",
    subtitle: "Analytics tooling, applied ML prototyping & certified coursework",
    items: [
      { name: "Power BI", evidence: "VERIFIED", note: "CERT-05 Simplilearn · Cognifyz (resume)" },
      { name: "Microsoft Excel", evidence: "VERIFIED", note: "CERT-10 Simplilearn · Resume" },
      { name: "Data Analytics", evidence: "RESUME-REPORTED", note: "CERT-01 role · Cognifyz (resume)" },
      { name: "Applied ML (scikit-learn)", evidence: "VERIFIED", note: "kisan-Setu prototype (synthetic data)" },
      { name: "AI & Agentic Foundations", evidence: "VERIFIED", note: "CERT-06 Jio · CERT-07 Oracle" },
      { name: "Operating Systems & Design Thinking", evidence: "VERIFIED", note: "CERT-13 NPTEL · CERT-14/15 Cisco" },
    ],
  },
];
