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
    <article className="min-h-screen bg-[#FFFFFF] pb-24 pt-20 text-[#111111] sm:pt-24">
      {/* Sticky Sub-Header Navigation */}
      <div className="sticky top-18 z-30 border-y border-[#111111]/12 bg-[#FFFFFF]/95 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#555555] transition-colors hover:text-[#9365E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs text-[#555555]">
              {project.index} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="hidden font-display text-sm font-bold text-[#111111] sm:inline">
              {project.title}
            </span>
            <StatusBadge status={project.status} />
          </div>
        </div>
      </div>

      {/* Top Yellow Header Stage */}
      <div className="border-b border-[#111111]/12 bg-[#FFDF70] py-12 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                  {project.subtitle}
                </span>
                <EvidenceBadge tag={project.evidence} />
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#111111] sm:text-6xl">
                {project.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#444036] sm:text-lg">
                {project.overview}
              </p>
            </div>

            <div className="flex min-w-0 flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#9365E8] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#7D4CE0]"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[#111111]/25 bg-white px-5 py-3 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </header>

          {/* Primary Visual Showcase */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#111111]/15 bg-white shadow-lg">
            <div className="relative aspect-[16/10] w-full">
              {project.screenshotDesktop ? (
                <Image
                  src={project.screenshotDesktop}
                  alt={project.screenshotAlt}
                  fill
                  priority
                  sizes="(max-width: 1360px) 100vw, 1360px"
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
      </div>

      {/* Details Grid */}
      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-display text-2xl font-bold text-[#111111]">
                Verified Implementation Scope
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-4 text-sm leading-relaxed text-[#555555]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9365E8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-[#111111]">
                Transparency &amp; Scope Caveats
              </h2>
              <ul className="mt-5 space-y-3">
                {project.caveats.map((caveat) => (
                  <li
                    key={caveat}
                    className="flex items-start gap-3 rounded-2xl border border-[#111111]/15 bg-[#FFF9E0] p-4 text-sm leading-relaxed text-[#111111]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                    <span>{caveat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#111111]/12 bg-[#FAFAFA] p-6">
              <p className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9365E8]">
                Project Metadata
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="border-b border-[#111111]/10 pb-3">
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#555555]">
                    Status
                  </dt>
                  <dd className="mt-1.5">
                    <StatusBadge status={project.status} />
                  </dd>
                </div>

                <div className="border-b border-[#111111]/10 pb-3">
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#555555]">
                    Role &amp; Attribution
                  </dt>
                  <dd className="mt-1 font-medium text-[#111111]">
                    {project.roleNote}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono-meta text-[11px] uppercase tracking-wider text-[#555555]">
                    Verified Technologies
                  </dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#111111]/15 bg-white px-3 py-1 font-mono-meta text-[11px] font-medium text-[#111111]"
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
        <div className="mt-16 border-t border-[#111111]/12 pt-10">
          <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#555555]">
            Next Case Study
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-3 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#111111]/15 bg-[#FAFAFA] p-6 transition-colors hover:border-[#9365E8] hover:bg-white"
          >
            <div>
              <span className="font-mono-meta text-xs font-medium text-[#9365E8]">
                {nextProject.index} · {nextProject.status}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                {nextProject.title}
              </h3>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#9365E8] text-white transition-transform group-hover:scale-105 group-hover:bg-[#7D4CE0]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
