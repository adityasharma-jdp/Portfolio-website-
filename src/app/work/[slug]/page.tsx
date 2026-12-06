import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { EvidenceBadge, StatusBadge } from "@/components/ui/EvidenceBadge";
import { ProjectBlueprintVisual } from "@/components/ui/ProjectBlueprintVisual";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="min-h-screen bg-[#080808] px-4 pb-24 pt-24 sm:px-8 sm:pt-32 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        {/* Sticky Sub-Header Navigation */}
        <div className="sticky top-16 z-30 -mx-4 mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 bg-[#080808]/95 px-4 py-3.5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.16em] text-[#777777] transition-colors hover:text-[#F1F1F1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs text-[#777777]">
              {project.index} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="hidden font-display text-sm font-medium text-[#F1F1F1] sm:inline">
              {project.title}
            </span>
            <StatusBadge status={project.status} />
          </div>
        </div>

        {/* Light Inner Header Panel (#F1F1F1 inside #171717 bezel) */}
        <div className="rounded-[28px] border border-white/10 bg-[#171717] p-3 sm:rounded-[34px] sm:p-4">
          <header className="rounded-[22px] bg-[#F1F1F1] p-6 text-[#111111] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#777777]">
                    {project.subtitle}
                  </span>
                  <EvidenceBadge tag={project.evidence} variant="light" />
                </div>

                <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#111111] sm:text-6xl">
                  {project.title}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#777777] sm:text-lg">
                  {project.overview}
                </p>
              </div>

              <div className="flex min-w-0 flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#F1F1F1] transition-colors hover:bg-[#292929]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Visit Live Site</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#111111]/25 bg-white px-5 py-2.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F1F1F1]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Public Repository</span>
                  </a>
                )}
              </div>
            </div>
          </header>

          {/* Primary Visual Showcase */}
          <div className="mt-4 overflow-hidden rounded-[22px] border border-white/10 bg-[#292929]">
            <div className="relative aspect-[16/10] w-full">
              {project.screenshotDesktop ? (
                <Image
                  src={project.screenshotDesktop}
                  alt={project.screenshotAlt}
                  fill
                  priority
                  sizes="(max-width: 1320px) 100vw, 1320px"
                  className="object-cover object-top"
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
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-display text-2xl font-medium text-[#F1F1F1]">
                Verified Implementation Scope
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#171717] p-4 text-sm leading-relaxed text-[#F1F1F1]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F1F1F1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-medium text-[#F1F1F1]">
                Transparency &amp; Scope Caveats
              </h2>
              <ul className="mt-5 space-y-3">
                {project.caveats.map((caveat) => (
                  <li
                    key={caveat}
                    className="flex items-start gap-3 rounded-xl border border-white/15 bg-[#292929] p-4 text-sm leading-relaxed text-[#F1F1F1]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F1F1F1]" />
                    <span>{caveat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#171717] p-6">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                Project Metadata
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#777777]">
                    Status
                  </dt>
                  <dd className="mt-1.5">
                    <StatusBadge status={project.status} />
                  </dd>
                </div>

                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#777777]">
                    Role &amp; Attribution
                  </dt>
                  <dd className="mt-1 text-[#F1F1F1]">{project.roleNote}</dd>
                </div>

                <div>
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#777777]">
                    Verified Technologies
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-[#292929] px-3 py-1 font-mono-meta text-[11px] text-[#F1F1F1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Next Project Switcher */}
        <div className="mt-20 border-t border-white/10 pt-10">
          <p className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#777777]">
            Next Case Study
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#171717] p-6 transition-colors hover:border-white/35 hover:bg-[#292929]"
          >
            <div>
              <span className="font-mono-meta text-xs text-[#777777]">
                {nextProject.index} · {nextProject.status}
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#F1F1F1] sm:text-3xl">
                {nextProject.title}
              </h3>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080808] text-[#F1F1F1] transition-colors group-hover:bg-[#F1F1F1] group-hover:text-[#111111]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
