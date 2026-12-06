"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { PROFILE } from "@/data/profile";
import { RevealText } from "@/components/ui/RevealText";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";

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
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageBoxRef.current,
              start: "top 82%",
              end: "top 30%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      gsap.fromTo(
        "[data-about-block]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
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
      className="relative border-t border-white/10 bg-[#171717] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Portrait & Education Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
                02 / About &amp; Education
              </p>

              <div
                ref={imageBoxRef}
                className="relative mt-6 aspect-[4/4.3] w-full overflow-hidden rounded-[22px] border border-white/12 bg-[#292929]"
              >
                <Image
                  src={PROFILE.photos.alternate}
                  alt={PROFILE.photos.alternateAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#F1F1F1]/70">
                    Geeta University · Panipat
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#F1F1F1]">
                    B.Tech CSE (AI &amp; ML) · 2025–2029
                  </p>
                </div>
              </div>

              {/* At a Glance Strip */}
              <div
                data-about-block
                className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-[#080808] p-5"
              >
                {PROFILE.about.atAGlance.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-white/10 pb-3 last:border-none last:pb-0"
                  >
                    <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#777777]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-[#F1F1F1]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative in Rounded Light Panel */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-[26px] bg-[#F1F1F1] p-6 text-[#111111] sm:p-10">
              <RevealText
                as="h2"
                text="Building across web interfaces, data analytics & applied AI."
                className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-[#111111] sm:text-5xl"
              />

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#777777] sm:text-lg">
                <p data-about-block className="font-medium text-[#111111]">
                  {PROFILE.about.lead}
                </p>
                {PROFILE.about.paragraphs.map((p, idx) => (
                  <p key={idx} data-about-block>
                    {p}
                  </p>
                ))}
              </div>

              {/* Education Timeline */}
              <div data-about-block className="mt-12 border-t border-[#111111]/12 pt-8">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#111111]" />
                  <h3 className="font-display text-2xl font-medium text-[#111111]">
                    Academic Background
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-[#111111]/15 bg-white p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[#777777]">
                        {PROFILE.education.current.session} · {PROFILE.education.current.status}
                      </span>
                      <EvidenceBadge tag="VERIFIED" variant="light" />
                    </div>
                    <h4 className="mt-3 font-display text-xl font-medium text-[#111111]">
                      {PROFILE.education.current.degree}
                    </h4>
                    <p className="mt-1 text-sm text-[#777777]">
                      {PROFILE.education.current.institution}
                    </p>
                    <p className="mt-2 font-mono-meta text-xs text-[#777777]">
                      {PROFILE.education.current.stage}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {PROFILE.education.school.map((item) => (
                      <div
                        key={item.qualification}
                        className="rounded-2xl border border-[#111111]/12 bg-white p-5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-meta text-xs text-[#777777]">
                            {item.year} · {item.board}
                          </span>
                          <EvidenceBadge tag="RESUME-REPORTED" variant="light" />
                        </div>
                        <h4 className="mt-3 font-display text-lg font-medium text-[#111111]">
                          {item.qualification}
                        </h4>
                        <p className="mt-1 text-sm text-[#777777]">
                          {item.school}
                        </p>
                        <p className="mt-3 font-mono-meta text-xs font-medium text-[#111111]">
                          Score: {item.result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
