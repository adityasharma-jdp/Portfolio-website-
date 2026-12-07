"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Smartphone,
  Terminal,
} from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { SKILL_GROUPS } from "@/data/skills";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

function getSkillIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("html") || n.includes("css") || n.includes("tailwind")) {
    return <Layout className="h-5 w-5" />;
  }
  if (n.includes("react") || n.includes("next")) {
    return <Globe className="h-5 w-5" />;
  }
  if (n.includes("javascript") || n.includes("typescript")) {
    return <Code2 className="h-5 w-5" />;
  }
  if (n === "c" || n === "c++" || n.includes("python") || n.includes("dart")) {
    return <Terminal className="h-5 w-5" />;
  }
  if (n.includes("supabase") || n.includes("fastapi")) {
    return <Database className="h-5 w-5" />;
  }
  if (n.includes("vercel")) {
    return <Layers className="h-5 w-5" />;
  }
  if (n.includes("git")) {
    return <GitBranch className="h-5 w-5" />;
  }
  if (n.includes("flutter")) {
    return <Smartphone className="h-5 w-5" />;
  }
  if (n.includes("power bi") || n.includes("analytics")) {
    return <BarChart3 className="h-5 w-5" />;
  }
  if (n.includes("excel")) {
    return <FileSpreadsheet className="h-5 w-5" />;
  }
  if (n.includes("ml") || n.includes("ai")) {
    return <Brain className="h-5 w-5" />;
  }
  return <Cpu className="h-5 w-5" />;
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleSkills =
    activeGroup === "all"
      ? SKILL_GROUPS.flatMap((g) => g.items)
      : SKILL_GROUPS.find((g) => g.id === activeGroup)?.items ?? [];

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-item]",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-skills-grid]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [activeGroup]);

  const filterTabs = [
    { id: "all", title: "All Skills" },
    ...SKILL_GROUPS.map((g) => ({ id: g.id, title: g.title })),
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative border-t border-[#111111]/10 bg-[#FFFFFF] py-16 text-[#111111] sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl">
              Skills &amp; Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#555555]">
            Verified across public repositories, live sites, internship records,
            and coursework — without arbitrary proficiency bars.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveGroup(tab.id)}
                className={`relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-[#9365E8] text-white"
                    : "border-[#111111]/15 bg-[#FAFAFA] text-[#555555] hover:border-[#111111]/40 hover:text-[#111111]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#9365E8]"
                  />
                )}
                <span className="relative z-10">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Circular Icon Skill Grid (Reference-inspired) */}
        <div
          data-skills-grid
          className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              data-skill-item
              className="group flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9365E8]/55 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-white transition-colors duration-200 group-hover:bg-[#9365E8]">
                    {getSkillIcon(skill.name)}
                  </span>
                  <EvidenceBadge tag={skill.evidence} />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#111111]">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555555]">
                  {skill.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
