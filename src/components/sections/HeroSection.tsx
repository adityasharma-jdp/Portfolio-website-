"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, GraduationCap, Layers } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { useSmoothScroll } from "@/animations/SmoothScrollProvider";
import { PROFILE } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcons";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.12 });

      tl.fromTo(
        frameRef.current,
        { y: 24, opacity: 0.6 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" }
      )
        .fromTo(
          "[data-hero-meta]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.45"
        )
        .fromTo(
          portraitWrapRef.current,
          { clipPath: "inset(10% 0% 10% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: "power4.out",
          },
          "-=0.75"
        )
        .fromTo(
          "[data-hero-float]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
          "-=0.4"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const primarySocials = SOCIAL_LINKS.filter((s) =>
    ["github", "linkedin", "instagram", "youtube"].includes(s.id)
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center bg-[#080808] px-4 pb-10 pt-22 sm:px-8 sm:pt-24 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Layered Dark-Grey Outer Container (#171717 / #292929) */}
        <div
          ref={frameRef}
          className="rounded-[28px] border border-white/10 bg-[#171717] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:rounded-[36px] sm:p-4"
        >
          {/* Central Rounded Light Inner Panel (#F1F1F1) */}
          <div className="relative overflow-hidden rounded-[22px] bg-[#F1F1F1] px-5 py-7 text-[#111111] sm:rounded-[28px] sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            {/* Subtle Circular Decorative Elements */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#111111]/10 sm:h-[460px] sm:w-[460px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] top-[12%] hidden h-[300px] w-[300px] rounded-full border border-[#111111]/10 lg:block"
            />

            {/* Top Editorial Meta Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/12 pb-4">
              <div data-hero-meta className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#111111]" />
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                  B.Tech CSE (AI &amp; ML) · Geeta University · 2025–2029
                </span>
              </div>
              <span
                data-hero-meta
                className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#777777]"
              >
                Panipat / Jodhpur · India
              </span>
            </div>

            {/* Asymmetric Hero Split Composition */}
            <div className="relative z-10 mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Typography & Actions */}
              <div className="min-w-0 lg:col-span-7">
                <p
                  data-hero-meta
                  className="mb-3 font-serif-editorial text-xl italic text-[#777777] sm:text-2xl"
                >
                  Computer Science Engineering Student &amp; Developer
                </p>

                <h1 className="font-display text-[clamp(2.45rem,8.4vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.03em] text-[#111111]">
                  <span className="block overflow-hidden">
                    <span data-hero-line className="block">
                      {PROFILE.firstName}
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span data-hero-line className="block">
                      {PROFILE.lastName}
                    </span>
                  </span>
                </h1>

                <p
                  data-hero-float
                  className="mt-6 max-w-xl text-base leading-relaxed text-[#777777] sm:text-lg"
                >
                  {PROFILE.heroIntro}
                </p>

                {/* Outlined & Solid Buttons */}
                <div
                  data-hero-float
                  className="mt-7 flex flex-wrap items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo("#work", -76)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#F1F1F1] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#292929] active:scale-95"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollTo("#contact", -76)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#111111]/30 bg-transparent px-6 py-3 font-mono-meta text-xs uppercase tracking-[0.14em] text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111]/5 active:scale-95"
                  >
                    <span>Contact</span>
                  </button>
                </div>

                {/* Recognizable Brand Social Icons + Authentic Handwritten Signature */}
                <div
                  data-hero-float
                  className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#111111]/12 pt-5"
                >
                  <div className="flex items-center gap-2.5">
                    {primarySocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} profile`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-[#F1F1F1] active:scale-95"
                      >
                        <BrandIcon id={social.id} className="h-4 w-4" />
                      </a>
                    ))}
                  </div>

                  {/* Subtle Authentic Handwritten Signature Accent */}
                  <div className="w-32 opacity-85 sm:w-40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/aaditya-signature-dark.png"
                      alt="Aaditya Sharma handwritten signature"
                      width={1024}
                      height={395}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Right Framed Profile Portrait with Foreground Overlap & Floating Cards */}
              <div className="relative min-w-0 lg:col-span-5">
                <div className="relative mx-auto max-w-[390px] lg:ml-auto lg:mr-0">
                  {/* Decorative concentric rings behind portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-full border border-[#111111]/12"
                  />

                  <div
                    ref={portraitWrapRef}
                    className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[22px] border border-[#111111]/15 bg-[#E2E2E0] shadow-[0_24px_60px_rgba(17,17,17,0.16)] lg:translate-y-2"
                  >
                    <Image
                      src={PROFILE.photos.primary}
                      alt={PROFILE.photos.primaryAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 34vw"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Floating Dark Information Card 1 (Bottom-Left Foreground Overlap) */}
                  <div
                    data-hero-float
                    className="mt-4 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#171717] px-4 py-3 text-[#F1F1F1] shadow-xl sm:absolute sm:-bottom-4 sm:-left-6 sm:mt-0"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#292929] text-[#F1F1F1]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#777777]">
                        Academic Track
                      </p>
                      <p className="text-xs font-medium text-[#F1F1F1]">
                        Geeta University · AI &amp; ML
                      </p>
                    </div>
                  </div>

                  {/* Floating Dark Information Card 2 (Top-Right Foreground Overlap on Desktop) */}
                  <div
                    data-hero-float
                    className="mt-3 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#292929] px-4 py-3 text-[#F1F1F1] shadow-xl sm:absolute sm:-right-4 sm:top-6 sm:mt-0"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-[#F1F1F1]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#F1F1F1]/65">
                        Verified Archive
                      </p>
                      <p className="text-xs font-medium text-[#F1F1F1]">
                        6 Projects · 15 Certs
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outer Dark Bezel Bottom Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 pb-2 pt-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#777777]">
              {PROFILE.roles.map((role, index) => (
                <React.Fragment key={role}>
                  <span className="text-[#F1F1F1]/80">{role}</span>
                  {index < PROFILE.roles.length - 1 && (
                    <span className="text-[#777777]" aria-hidden="true">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#work", -76)}
              aria-label="Scroll to projects"
              className="group inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#777777] transition-colors hover:text-[#F1F1F1]"
            >
              <span>Scroll to explore</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#F1F1F1] transition-colors group-hover:border-white/40">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
