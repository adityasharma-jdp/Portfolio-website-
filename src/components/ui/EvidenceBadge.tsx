import React from "react";
import type { EvidenceTag, ProjectStatus } from "@/types/portfolio";

export function EvidenceBadge({
  tag,
  variant = "dark",
  className = "",
}: {
  tag: EvidenceTag;
  variant?: "dark" | "light";
  className?: string;
}) {
  const darkStyles: Record<EvidenceTag, string> = {
    VERIFIED:
      "border-white/20 bg-[#292929] text-[#F1F1F1]",
    "RESUME-REPORTED":
      "border-white/15 bg-[#171717] text-[#F1F1F1]/85",
    "OWNER-REPORTED":
      "border-white/12 bg-[#171717] text-[#777777]",
  };

  const lightStyles: Record<EvidenceTag, string> = {
    VERIFIED:
      "border-[#111111]/25 bg-[#111111] text-[#F1F1F1]",
    "RESUME-REPORTED":
      "border-[#111111]/20 bg-white text-[#111111]",
    "OWNER-REPORTED":
      "border-[#111111]/15 bg-white/80 text-[#777777]",
  };

  const map = variant === "light" ? lightStyles : darkStyles;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-meta text-[10px] uppercase tracking-[0.14em] ${map[tag]} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
      {tag}
    </span>
  );
}

export function StatusBadge({
  status,
  variant = "dark",
  className = "",
}: {
  status: ProjectStatus;
  variant?: "dark" | "light";
  className?: string;
}) {
  const darkStyles: Record<ProjectStatus, string> = {
    Live: "border-white/25 bg-[#F1F1F1] text-[#111111]",
    "Live · Partial Donation":
      "border-white/25 bg-[#292929] text-[#F1F1F1]",
    "Hackathon Prototype":
      "border-white/18 bg-[#171717] text-[#F1F1F1]/90",
    "Live Demo": "border-white/20 bg-[#292929] text-[#F1F1F1]",
    "In Development": "border-white/15 bg-[#171717] text-[#777777]",
  };

  const lightStyles: Record<ProjectStatus, string> = {
    Live: "border-[#111111] bg-[#111111] text-[#F1F1F1]",
    "Live · Partial Donation":
      "border-[#111111]/25 bg-white text-[#111111]",
    "Hackathon Prototype":
      "border-[#111111]/20 bg-[#E5E5E5] text-[#111111]",
    "Live Demo": "border-[#111111]/20 bg-white text-[#111111]",
    "In Development": "border-[#111111]/15 bg-white/80 text-[#777777]",
  };

  const map = variant === "light" ? lightStyles : darkStyles;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-meta text-[11px] uppercase tracking-[0.12em] ${map[status]} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
