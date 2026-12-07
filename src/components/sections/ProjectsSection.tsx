"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { PROJECTS } from "@/data/projects";
import { StatusBadge } from "@/components/ui/EvidenceBadge";
import { ProjectBlueprintVisual } from "@/components/ui/ProjectBlueprintVisual";
import { CircularStamp } from "@/components/ui/CircularStamp";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative border-y border-[#111111]/12 bg-[#FFDF70] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/15 pb-10 md:flex-row md:items-end">
          <div>
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
              Latest Projects
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <p className="max-w-md text-sm leading-relaxed text-[#444036]">
              Live web deployments, a source-verified hackathon prototype, and an
              in-development mobile application — audited with honest status tags.
            </p>
            <div className="hidden lg:block">
              <CircularStamp
                size="sm"
                text="ALL PROJECTS • VERIFIED • "
                href="#certificates"
                ariaLabel="Scroll to certificates archive"
              />
            </div>
          </div>
        </div>

        {/* Asymmetric Stepped Editorial Grid (Reference-inspired) */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-start">
          {PROJECTS.map((project, idx) => {
            // Subtle stepped asymmetry on 3-col desktop matching the reference
            const offsetClass =
              idx % 3 === 0
                ? "lg:mt-10"
                : idx % 3 === 1
                ? "lg:mt-4"
                : "lg:mt-0";

            return (
              <article
                key={project.slug}
                data-project-card
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#111111]/15 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_rgba(17,17,17,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#111111]/40 hover:shadow-[0_24px_48px_rgba(17,17,17,0.12)] ${offsetClass}`}
              >
                <div>
                  {/* Card Top Row: Title + Purple Circular Arrow Button */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-meta text-xs font-semibold text-[#555555]">
                          {project.index}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-[#111111] sm:text-2xl">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-[#9365E8]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#555555]">
                        {project.subtitle}
                      </p>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9365E8] text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#7D4CE0]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Preview Image / Blueprint */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative mt-4 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAFAFA]"
                  >
                    {project.screenshotDesktop ? (
                      <Image
                        src={project.screenshotDesktop}
                        alt={project.screenshotAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 31vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <ProjectBlueprintVisual
                        kind={
                          project.architectureKind === "bharat-bc-blueprint"
                            ? "bharat-bc-blueprint"
                            : "farmpulse-blueprint"
                        }
                      />
                    )}
                  </Link>

                  {/* Short Description */}
                  <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                    {project.shortDescription}
                  </p>

                  {/* Verified Tech Chips */}
                  {project.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#111111]/12 bg-[#FAFAFA] px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Honest Scope Caveat */}
                  {project.caveats[0] && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#111111]/10 bg-[#FFF9E0] p-3 text-[11px] leading-relaxed text-[#444036]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                      <span>{project.caveats[0]}</span>
                    </div>
                  )}
                </div>

                {/* Action Links */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#111111]/10 pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#111111] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9365E8]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#111111]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#9365E8] hover:text-[#9365E8]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#111111]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
