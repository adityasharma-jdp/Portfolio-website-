"use client";

import React, { useEffect, useRef } from "react";
import { Award, Briefcase, Info } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { ACHIEVEMENTS, EXPERIENCES } from "@/data/experience";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-exp-row]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-exp-list]",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        "[data-achievement-card]",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-achievements-grid]",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-t border-[#111111]/10 bg-[#FFFFFF] pb-20 pt-16 text-[#111111] sm:pb-28 sm:pt-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Header */}
          <div className="lg:col-span-4">
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-5xl">
              Experience
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#555555]">
              Certificate-verified internship details are distinguished clearly
              from resume-reported entries. All hackathons reflect verified
              participation or organizing roles.
            </p>
          </div>

          {/* Right Clean Editorial Timeline Rows */}
          <div data-exp-list className="lg:col-span-8">
            <div className="divide-y divide-[#111111]/20 border-t border-b border-[#111111]/20">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  data-exp-row
                  className="py-6 transition-colors hover:bg-[#FAFAFA] sm:px-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#555555]">
                        <Briefcase className="h-3.5 w-3.5 text-[#9365E8]" />
                        <span className="font-mono-meta text-[#111111]">
                          {exp.period}
                        </span>
                        <span>·</span>
                        <span>{exp.location}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#111111] sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#555555]">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <EvidenceBadge tag={exp.evidence} />
                      {exp.certificateId && (
                        <span className="rounded-full border border-[#111111]/15 bg-[#FFDF70]/50 px-2.5 py-0.5 font-mono-meta text-[10px] font-semibold text-[#111111]">
                          {exp.certificateId}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                    {exp.summary}
                  </p>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#111111]/12 bg-[#FAFAFA] px-2.5 py-0.5 font-mono-meta text-[11px] text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {exp.note && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#111111]/10 bg-[#FAFAFA] p-3 text-xs leading-relaxed text-[#555555]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9365E8]" />
                      <span>{exp.note}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Hackathons & Campus Leadership */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 border-b border-[#111111]/15 pb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl font-bold text-[#111111]">
              Hackathons, Events &amp; Organising Roles
            </h3>
          </div>

          <div
            data-achievements-grid
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                data-achievement-card
                className="flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-5 transition-colors hover:border-[#9365E8]/50 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9365E8]">
                      {item.date}
                    </span>
                    {item.certificateId && (
                      <span className="font-mono-meta text-[10px] text-[#555555]">
                        {item.certificateId}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold leading-snug text-[#111111]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#555555]">{item.organizer}</p>
                </div>

                <div className="mt-4 border-t border-[#111111]/10 pt-3">
                  <p className="font-mono-meta text-[11px] font-medium text-[#111111]">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
