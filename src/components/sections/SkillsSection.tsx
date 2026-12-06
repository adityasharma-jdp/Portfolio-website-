"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { SKILL_GROUPS } from "@/data/skills";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { RevealText } from "@/components/ui/RevealText";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleGroups =
    activeGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroup);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-card]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [activeGroup]);

  const filterTabs = [
    { id: "all", title: "All Domains" },
    ...SKILL_GROUPS.map((g) => ({ id: g.id, title: g.title })),
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative border-t border-white/10 bg-[#080808] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
              03 / Capabilities
            </p>
            <RevealText
              as="h2"
              text="Technical Stack & Tools"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl"
            />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            Grounded strictly in repository code, live deployments, certificates,
            and documented coursework — without arbitrary proficiency bars or
            inflated ratings.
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
                className={`relative rounded-full border px-4 py-2 font-mono-meta text-xs uppercase tracking-[0.14em] transition-colors ${
                  isSelected
                    ? "border-[#F1F1F1] text-[#111111]"
                    : "border-white/15 bg-[#171717] text-[#777777] hover:border-white/35 hover:text-[#F1F1F1]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#F1F1F1]"
                  />
                )}
                <span className="relative z-10">{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Matrix */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-skill-card
              className="rounded-[24px] border border-white/10 bg-[#171717] p-6 sm:p-8"
            >
              <div className="border-b border-white/10 pb-4">
                <h3 className="font-display text-2xl font-medium text-[#F1F1F1]">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-[#777777]">{group.subtitle}</p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#292929] p-4 transition-colors hover:border-white/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-medium text-[#F1F1F1]">
                        {skill.name}
                      </span>
                      <EvidenceBadge tag={skill.evidence} />
                    </div>
                    <p className="mt-2 font-mono-meta text-[11px] leading-snug text-[#F1F1F1]/70">
                      {skill.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
