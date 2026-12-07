import React from "react";
import type { EvidenceTag, ProjectStatus } from "@/types/portfolio";

export function EvidenceBadge({
  tag,
  className = "",
}: {
  tag: EvidenceTag;
  className?: string;
}) {
  const styles: Record<EvidenceTag, string> = {
    VERIFIED: "border-[#9365E8]/30 bg-[#9365E8]/12 text-[#5B31B5]",
    "RESUME-REPORTED": "border-[#111111]/20 bg-[#FFF7D6] text-[#111111]",
    "OWNER-REPORTED": "border-[#111111]/15 bg-[#F5F5F5] text-[#555555]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-meta text-[10px] font-medium uppercase tracking-[0.12em] ${styles[tag]} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {tag}
    </span>
  );
}

export function StatusBadge({
  status,
  className = "",
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const styles: Record<ProjectStatus, string> = {
    Live: "border-emerald-700/25 bg-emerald-50 text-emerald-900",
    "Live · Partial Donation":
      "border-amber-800/30 bg-amber-50 text-amber-950",
    "Hackathon Prototype":
      "border-[#9365E8]/35 bg-[#9365E8]/12 text-[#4B239C]",
    "Live Demo": "border-[#111111]/20 bg-white text-[#111111]",
    "In Development": "border-[#111111]/20 bg-[#F4F4F4] text-[#555555]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-meta text-[11px] font-medium uppercase tracking-[0.1em] ${styles[status]} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
