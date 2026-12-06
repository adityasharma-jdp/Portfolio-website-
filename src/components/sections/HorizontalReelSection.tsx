"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { PROJECTS } from "@/data/projects";
import { StatusBadge } from "@/components/ui/EvidenceBadge";

export function HorizontalReelSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const distance = Math.max(0, track.scrollWidth - wrap.clientWidth + 96);
      if (distance <= 0) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 18%",
          end: () => `+=${Math.min(distance * 0.9, 1400)}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const liveProjects = PROJECTS.filter((p) => p.screenshotDesktop);

  return (
    <section
      ref={wrapRef}
      aria-label="Visual project reel"
      className="relative overflow-hidden border-t border-white/10 bg-[#171717] py-16 lg:py-20"
    >
      <div className="mx-auto mb-8 flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#F1F1F1]" />
          <span className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[#777777]">
            Live Deployment Reel · Scroll Scrubbed
          </span>
        </div>
        <span className="hidden font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#777777] lg:inline">
          Scroll down to glide · Scroll up to reverse
        </span>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:overflow-visible lg:px-12"
      >
        {liveProjects.map((project) => (
          <div
            key={project.slug}
            className="group relative flex w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-white/12 bg-[#080808] p-4 transition-colors hover:border-white/35 sm:w-[420px] lg:w-[480px]"
          >
            <Link
              href={`/work/${project.slug}`}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#171717]"
            >
              <Image
                src={project.screenshotDesktop!}
                alt={project.screenshotAlt}
                fill
                sizes="(max-width: 640px) 82vw, 480px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="mt-4 flex items-center justify-between gap-3">
              <Link href={`/work/${project.slug}`} className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono-meta text-[11px] text-[#777777]">
                    {project.index}
                  </span>
                  <h3 className="truncate font-display text-lg font-medium text-[#F1F1F1]">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-0.5 truncate text-xs text-[#777777]">
                  {project.subtitle}
                </p>
              </Link>
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge status={project.status} />
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#F1F1F1] transition-colors hover:bg-[#F1F1F1] hover:text-[#111111]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.title} case study`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#F1F1F1]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
