"use client";

import React, { useEffect, useRef } from "react";
import { Award, Briefcase, Info } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { ACHIEVEMENTS, EXPERIENCES } from "@/data/experience";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { RevealText } from "@/components/ui/RevealText";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-timeline-wrap]",
              start: "top 75%",
              end: "bottom 65%",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        "[data-exp-item]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-timeline-wrap]",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        "[data-achievement-row]",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-achievements-grid]",
            start: "top 82%",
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
      className="relative border-t border-white/10 bg-[#171717] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
              04 / Experience &amp; Hackathons
            </p>
            <RevealText
              as="h2"
              text="Internships & Campus Activity"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            Certificate-verified internship records are separated clearly from
            resume-reported entries. All hackathon records reflect verified
            participation or organizing contributions.
          </p>
        </div>

        {/* Internships & Roles Timeline */}
        <div data-timeline-wrap className="relative mt-14 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-1.5 top-2 w-[1px] bg-white/15 sm:left-3"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute bottom-2 left-1.5 top-2 w-[2px] bg-[#F1F1F1] sm:left-3"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                data-exp-item
                className="relative rounded-[22px] border border-white/12 bg-[#F1F1F1] p-6 text-[#111111] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-8 h-3 w-3 rounded-full border-2 sm:-left-[35px] ${
                    exp.evidence === "VERIFIED"
                      ? "border-[#F1F1F1] bg-[#F1F1F1]"
                      : "border-white/50 bg-[#171717]"
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#111111]">
                        <Briefcase className="h-3.5 w-3.5 text-[#777777]" />
                        {exp.period}
                      </span>
                      <span className="text-[#777777]">·</span>
                      <span className="font-mono-meta text-xs text-[#777777]">
                        {exp.location}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#111111]">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#777777]">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <EvidenceBadge tag={exp.evidence} variant="light" />
                    {exp.certificateId && (
                      <span className="rounded-full border border-[#111111]/20 bg-white px-2.5 py-0.5 font-mono-meta text-[10px] text-[#111111]">
                        {exp.certificateId}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#777777] sm:text-base">
                  {exp.summary}
                </p>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#111111]/15 bg-white px-3 py-1 font-mono-meta text-[11px] text-[#111111]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {exp.note && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#111111]/12 bg-white/85 p-3 text-xs leading-relaxed text-[#777777]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                    <span>{exp.note}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Hackathons & Campus Leadership */}
        <div className="mt-20">
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-5">
            <Award className="h-5 w-5 text-[#F1F1F1]" />
            <h3 className="font-display text-2xl font-medium text-[#F1F1F1] sm:text-3xl">
              Hackathons, Events &amp; Organising Roles
            </h3>
          </div>

          <div
            data-achievements-grid
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                data-achievement-row
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#080808] p-5 transition-colors hover:border-white/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#777777]">
                      {item.date}
                    </span>
                    {item.certificateId && (
                      <span className="font-mono-meta text-[10px] text-[#777777]">
                        {item.certificateId}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2.5 font-display text-lg font-medium leading-snug text-[#F1F1F1]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#777777]">{item.organizer}</p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="font-mono-meta text-[11px] text-[#F1F1F1]/90">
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
