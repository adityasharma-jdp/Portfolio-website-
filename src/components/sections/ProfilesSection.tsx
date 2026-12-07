"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { CODING_HIGHLIGHT_REPOS, SOCIAL_LINKS } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function ProfilesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const github = SOCIAL_LINKS.find((s) => s.id === "github")!;
  const leetcode = SOCIAL_LINKS.find((s) => s.id === "leetcode")!;

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-profile-card]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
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
      id="profiles"
      className="relative border-t border-[#111111]/10 bg-[#FFFFFF] pb-20 pt-14 text-[#111111] sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#111111]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
              GitHub &amp; Coding Profiles
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#555555]">
            Verified public repositories and algorithmic practice profiles.
          </p>
        </div>

        {/* Profile Primary Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            data-profile-card
            className="group flex flex-col justify-between rounded-3xl border border-[#111111]/15 bg-[#FAFAFA] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9365E8] hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-meta text-xs font-semibold uppercase tracking-[0.14em] text-[#9365E8]">
                  <BrandIcon id="github" className="h-4 w-4 text-[#111111]" />
                  GitHub Profile
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9365E8] text-white transition-transform group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                {github.handle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                {github.description}
              </p>
            </div>
            <p className="mt-5 font-mono-meta text-xs font-medium text-[#111111]">
              github.com/adityasharma-jdp
            </p>
          </a>

          <a
            href={leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            data-profile-card
            className="group flex flex-col justify-between rounded-3xl border border-[#111111]/15 bg-[#FAFAFA] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9365E8] hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-meta text-xs font-semibold uppercase tracking-[0.14em] text-[#9365E8]">
                  <BrandIcon id="leetcode" className="h-4 w-4 text-[#111111]" />
                  LeetCode Profile
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111111] text-white transition-colors group-hover:bg-[#9365E8]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                {leetcode.handle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                {leetcode.description}
              </p>
            </div>
            <p className="mt-5 font-mono-meta text-xs font-medium text-[#111111]">
              leetcode.com/u/v2S5nJeLmb/
            </p>
          </a>
        </div>

        {/* Highlighted Public Repos */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CODING_HIGHLIGHT_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              data-profile-card
              className="group flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-5 transition-colors hover:border-[#9365E8]/60 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Code2 className="h-4 w-4 text-[#9365E8]" />
                  <ArrowUpRight className="h-4 w-4 text-[#555555] transition-colors group-hover:text-[#111111]" />
                </div>
                <h4 className="mt-3 font-display text-base font-bold text-[#111111]">
                  {repo.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#111111]/10 pt-3 font-mono-meta text-[10px] text-[#555555]">
                <span>{repo.language}</span>
                <span>{repo.updated}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
