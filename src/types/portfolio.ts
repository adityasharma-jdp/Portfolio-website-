export type EvidenceTag =
  | "VERIFIED"
  | "RESUME-REPORTED"
  | "OWNER-REPORTED";

export type ProjectStatus =
  | "Live"
  | "Live · Partial Donation"
  | "Hackathon Prototype"
  | "Live Demo"
  | "In Development";

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  evidence: EvidenceTag;
  shortDescription: string;
  overview: string;
  roleNote: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshotDesktop?: string;
  screenshotAlt: string;
  accentHex: string;
  highlights: string[];
  caveats: string[];
  architectureKind: "live-capture" | "farmpulse-blueprint" | "bharat-bc-blueprint";
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    evidence: EvidenceTag;
    note: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "Internship" | "Campus Creative";
  evidence: EvidenceTag;
  summary: string;
  technologies?: string[];
  certificateId?: string;
  note?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  date: string;
  role: string;
  evidence: EvidenceTag;
  certificateId?: string;
}

export type CertificateCategory =
  | "All"
  | "AI & ML"
  | "Data Analytics & Power BI"
  | "Internships"
  | "Technical Courses"
  | "Other Achievements";

export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  recipientPrinted: string;
  issuer: string;
  datePrinted: string;
  dateFlag?: string;
  category: Exclude<CertificateCategory, "All">;
  previewPath: string;
  pdfPath: string;
  note?: string;
  featured?: boolean;
  skills?: string[];
}

export interface SocialLinkItem {
  id: "github" | "linkedin" | "leetcode" | "youtube" | "instagram";
  label: string;
  handle: string;
  url: string;
  category: "Code" | "Social" | "Media";
  description: string;
}
