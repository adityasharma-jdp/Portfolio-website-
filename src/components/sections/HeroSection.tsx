"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Send } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { useSmoothScroll } from "@/animations/SmoothScrollProvider";
import { PROFILE } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { PortfolioButton } from "@/components/ui/Button";
import { CircularStamp } from "@/components/ui/CircularStamp";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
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
        "[data-hero-stagger]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      ).fromTo(
        portraitWrapRef.current,
        { scale: 0.94, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.55"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const checkOutLinks = SOCIAL_LINKS.filter((s) =>
    ["github", "linkedin", "instagram", "youtube"].includes(s.id)
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden bg-[#FFFFFF] pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-6">
            <div data-hero-stagger className="mb-3 flex items-center gap-3">
              <SectionSquiggle color="#9365E8" />
              <span className="font-mono-meta text-xs font-medium uppercase tracking-[0.16em] text-[#555555]">
                B.Tech CSE (AI &amp; ML) · Geeta University
              </span>
            </div>

            <h1
              data-hero-stagger
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#111111]"
            >
              Aaditya Sharma
              <span className="mt-1 block text-[#111111]">
                Builds Clean Web &amp; AI Projects
              </span>
            </h1>

            <div
              data-hero-stagger
              className="mt-6 flex items-start gap-3.5 text-base leading-relaxed text-[#555555] sm:text-lg"
            >
              <span
                aria-hidden="true"
                className="mt-3 h-[1.5px] w-7 shrink-0 bg-[#111111]"
              />
              <p className="max-w-lg">{PROFILE.heroIntro}</p>
            </div>

            {/* Primary Purple CTA + Text Arrow Link */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <PortfolioButton
                variant="primary"
                onClick={() => scrollTo("#contact", -76)}
              >
                <span>Let&apos;s Talk</span>
                <Send className="h-4 w-4" />
              </PortfolioButton>

              <PortfolioButton
                variant="text"
                onClick={() => scrollTo("#work", -76)}
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </PortfolioButton>
            </div>

            {/* Social Row ("Check Out Me") */}
            <div
              data-hero-stagger
              className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#111111]/10 pt-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                Check Out
              </span>
              <div className="flex items-center gap-2.5">
                {checkOutLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/15 bg-[#FAFAFA] text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9365E8] hover:bg-[#9365E8] hover:text-white active:scale-95"
                  >
                    <BrandIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Organic Yellow Backdrop + Portrait + Floating Quote & Stamp */}
          <div className="relative min-w-0 lg:col-span-6">
            <div className="relative mx-auto max-w-[480px] py-4 sm:py-6 lg:ml-auto lg:mr-0">
              {/* Floating Quote Top Right */}
              <div
                data-hero-stagger
                className="mb-5 ml-auto max-w-[230px] text-right text-xs font-medium leading-relaxed text-[#555555] sm:absolute sm:-right-2 sm:top-0 sm:z-20 sm:mb-0"
              >
                &ldquo;Code, data and design — turning ideas into clean, usable
                interfaces.&rdquo;
              </div>

              <div className="relative">
                {/* Organic Yellow Shape Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-4 top-4 rounded-[42%_58%_48%_52%/46%_42%_58%_54%] bg-[#FFDF70] sm:inset-x-6 sm:top-10"
                />

                {/* Subtle Decorative Dots (Top Left) */}
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 top-16 hidden h-20 w-20 text-[#111111]/60 sm:block"
                >
                  {[12, 28, 44, 60].map((y, row) =>
                    [14, 32, 50].map((x, col) => (
                      <circle
                        key={`${row}-${col}`}
                        cx={x + (row % 2) * 6}
                        cy={y}
                        r="2.4"
                        fill="currentColor"
                      />
                    ))
                  )}
                </svg>

                {/* Subtle Decorative Accent Scribble (Bottom Right) */}
                <svg
                  viewBox="0 0 90 50"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-12 right-0 z-20 hidden h-12 w-20 text-[#9365E8] sm:block"
                >
                  <path
                    d="M6 38L24 12L30 34L50 10L56 36L82 14"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Real Portrait Container */}
                <div
                  ref={portraitWrapRef}
                  className="relative z-10 mx-auto aspect-[4/4.35] w-[86%] overflow-hidden rounded-[36%_64%_42%_58%/38%_40%_60%_62%] border-2 border-[#111111]/12 bg-[#EAE8E1] shadow-[0_24px_56px_rgba(17,17,17,0.1)]"
                >
                  <Image
                    src={PROFILE.photos.primary}
                    alt={PROFILE.photos.primaryAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 86vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>

                {/* Circular Stamp Interactive Element */}
                <div
                  data-hero-stagger
                  className="relative z-20 -mt-10 flex justify-center sm:absolute sm:bottom-2 sm:left-4 sm:mt-0"
                >
                  <div className="rounded-full bg-white/90 p-1 shadow-md backdrop-blur-sm">
                    <CircularStamp
                      size="sm"
                      text="VIEW PORTFOLIO • AADITYA SHARMA • "
                      onClick={() => scrollTo("#work", -76)}
                      ariaLabel="Jump to Latest Projects"
                    />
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
