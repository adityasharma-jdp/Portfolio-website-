"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { PROJECTS } from "@/data/projects";
import { StatusBadge } from "@/components/ui/EvidenceBadge";
import { RevealText } from "@/components/ui/RevealText";
import { ProjectBlueprintVisual } from "@/components/ui/ProjectBlueprintVisual";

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
        const media = card.querySelector<HTMLElement>("[data-project-media]");
        const meta = card.querySelector<HTMLElement>("[data-project-meta]");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(8% 0% 8% 0%)", scale: 1.04, opacity: 0.5 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                end: "top 25%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (meta) {
          gsap.fromTo(
            meta,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                end: "top 25%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative border-t border-white/10 bg-[#080808] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
              01 / Selected Work
            </p>
            <RevealText
              as="h2"
              text="Projects & Technical Builds"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            Live web deployments, a source-verified hackathon prototype, and an
            in-development mobile application — each audited and labeled by
            current verification status.
          </p>
        </div>

        {/* Asymmetric Image-Led Showcase in Dark-Grey Architectural Frames */}
        <div className="mt-14 space-y-12 lg:mt-18 lg:space-y-16">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;

            return (
              <article
                key={project.slug}
                data-project-card
                className="grid items-center gap-8 rounded-[26px] border border-white/10 bg-[#171717] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Visual Frame */}
                <div
                  className={`min-w-0 lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#292929]"
                  >
                    <div
                      data-project-media
                      className="relative h-full w-full will-change-transform"
                    >
                      {project.screenshotDesktop ? (
                        <>
                          <Image
                            src={project.screenshotDesktop}
                            alt={project.screenshotAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent opacity-55 transition-opacity duration-500 group-hover:opacity-75"
                          />
                        </>
                      ) : (
                        <ProjectBlueprintVisual
                          kind={
                            project.architectureKind === "bharat-bc-blueprint"
                              ? "bharat-bc-blueprint"
                              : "farmpulse-blueprint"
                          }
                        />
                      )}
                    </div>

                    <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#080808]/85 px-3 py-1 backdrop-blur-md">
                      <span className="font-mono-meta text-[11px] text-[#F1F1F1]">
                        {project.index}
                      </span>
                      <span className="font-mono-meta text-[10px] uppercase tracking-wider text-[#777777]">
                        {project.screenshotDesktop ? "Live Capture" : "Architecture Preview"}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/90 px-3.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[#F1F1F1] backdrop-blur-md transition-all group-hover:bg-[#F1F1F1] group-hover:text-[#111111]">
                      <span>Open Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                </div>

                {/* Editorial Details Panel (#F1F1F1 Inner Card) */}
                <div
                  data-project-meta
                  className={`min-w-0 rounded-2xl bg-[#F1F1F1] p-6 text-[#111111] sm:p-7 lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-meta text-xs text-[#777777]">
                      {project.index}
                    </span>
                    <StatusBadge status={project.status} variant="light" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-[#777777]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#777777]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#777777] sm:text-base">
                    {project.shortDescription}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#111111]/15 bg-white px-2.5 py-1 font-mono-meta text-[11px] text-[#111111]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.caveats[0] && (
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#111111]/12 bg-white/80 p-3 text-xs leading-relaxed text-[#777777]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                      <span>{project.caveats[0]}</span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#F1F1F1] transition-colors hover:bg-[#292929]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#111111]/25 bg-white px-4 py-2.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F1F1F1]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Site</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#111111]/25 bg-white px-4 py-2.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F1F1F1]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
