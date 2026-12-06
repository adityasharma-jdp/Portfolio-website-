"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { CODING_HIGHLIGHT_REPOS, SOCIAL_LINKS } from "@/data/social";
import { RevealText } from "@/components/ui/RevealText";
import { BrandIcon } from "@/components/ui/BrandIcons";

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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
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
      className="relative border-t border-white/10 bg-[#171717] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
              06 / Code &amp; Problem Solving
            </p>
            <RevealText
              as="h2"
              text="GitHub & Coding Profiles"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            Public repositories and algorithmic practice profiles. Only public
            repositories and verified URLs are displayed.
          </p>
        </div>

        {/* Profile Primary Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            data-profile-card
            className="group flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#F1F1F1] p-7 text-[#111111] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.16em] text-[#777777]">
                  <BrandIcon id="github" className="h-4 w-4 text-[#111111]" />
                  GitHub Profile
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold text-[#111111]">
                {github.handle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                {github.description}
              </p>
            </div>
            <p className="mt-6 font-mono-meta text-xs text-[#777777] group-hover:text-[#111111]">
              github.com/adityasharma-jdp
            </p>
          </a>

          <a
            href={leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            data-profile-card
            className="group flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#292929] p-7 text-[#F1F1F1] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/35"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.16em] text-[#777777]">
                  <BrandIcon id="leetcode" className="h-4 w-4 text-[#F1F1F1]" />
                  LeetCode Profile
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F1F1F1]" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-semibold text-[#F1F1F1]">
                {leetcode.handle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F1F1F1]/75">
                {leetcode.description}
              </p>
            </div>
            <p className="mt-6 font-mono-meta text-xs text-[#777777] group-hover:text-[#F1F1F1]">
              leetcode.com/u/v2S5nJeLmb/
            </p>
          </a>
        </div>

        {/* Public Repository Highlights */}
        <div className="mt-10">
          <p className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[#777777]">
            Highlighted Public Repositories
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CODING_HIGHLIGHT_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                data-profile-card
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080808] p-5 transition-colors hover:border-white/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Code2 className="h-4 w-4 text-[#F1F1F1]" />
                    <ArrowUpRight className="h-4 w-4 text-[#777777] transition-colors group-hover:text-[#F1F1F1]" />
                  </div>
                  <h4 className="mt-3 font-display text-base font-medium text-[#F1F1F1]">
                    {repo.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#777777]">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono-meta text-[10px] text-[#777777]">
                  <span>{repo.language}</span>
                  <span>{repo.updated}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
