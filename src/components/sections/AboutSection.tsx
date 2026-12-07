"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { PROFILE } from "@/data/profile";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (imageBoxRef.current) {
        gsap.fromTo(
          imageBoxRef.current,
          { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.5 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageBoxRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      gsap.fromTo(
        "[data-about-block]",
        { y: 20, opacity: 0 },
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
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[#FFFFFF] pb-16 pt-20 text-[#111111] sm:pb-20 sm:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: About Me Intro & Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#111111] sm:text-5xl">
              About Me
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555555] sm:text-lg">
              <p data-about-block className="font-semibold text-[#111111]">
                {PROFILE.about.lead}
              </p>
              {PROFILE.about.paragraphs.map((p, idx) => (
                <p key={idx} data-about-block>
                  {p}
                </p>
              ))}
            </div>

            {/* Education Timeline */}
            <div data-about-block className="mt-10 border-t border-[#111111]/15 pt-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-white">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="font-display text-2xl font-bold text-[#111111]">
                  Education
                </h3>
              </div>

              <div className="mt-5 divide-y divide-[#111111]/15 border-b border-[#111111]/15">
                <div className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-meta text-xs font-semibold text-[#9365E8]">
                      {PROFILE.education.current.session} · {PROFILE.education.current.status}
                    </span>
                    <EvidenceBadge tag="VERIFIED" />
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#111111]">
                    {PROFILE.education.current.degree}
                  </h4>
                  <p className="mt-0.5 text-sm text-[#555555]">
                    {PROFILE.education.current.institution}
                  </p>
                  <p className="mt-1 font-mono-meta text-xs text-[#666666]">
                    {PROFILE.education.current.stage}
                  </p>
                </div>

                {PROFILE.education.school.map((item) => (
                  <div key={item.qualification} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-xs font-medium text-[#555555]">
                        {item.year} · {item.board}
                      </span>
                      <EvidenceBadge tag="RESUME-REPORTED" />
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#111111]">
                        {item.qualification} — {item.school}
                      </h4>
                      <span className="font-mono-meta text-xs font-semibold text-[#111111]">
                        {item.result}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Soft Pastel Framed Campus Portrait + At a Glance */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-36 w-36 rounded-full bg-[#9365E8]/15"
              />
              <div
                ref={imageBoxRef}
                className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[28px] border border-[#111111]/12 bg-[#EAE8E1]"
              >
                <Image
                  src={PROFILE.photos.alternate}
                  alt={PROFILE.photos.alternateAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 36vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#FFDF70]">
                    Geeta University · Panipat
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">
                    B.Tech CSE (AI &amp; ML) · 2025–2029
                  </p>
                </div>
              </div>

              <div
                data-about-block
                className="mt-5 grid gap-3 rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-5"
              >
                {PROFILE.about.atAGlance.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-[#111111]/10 pb-2.5 last:border-none last:pb-0"
                  >
                    <p className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9365E8]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#111111]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
