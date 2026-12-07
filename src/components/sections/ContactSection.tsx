"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Lock, MapPin, Sparkles } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { SOCIAL_LINKS } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-fade]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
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

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const linkedin = SOCIAL_LINKS.find((s) => s.id === "linkedin")!;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative border-t border-[#111111]/12 bg-[#FFDF70] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading, Info Rows & Social Links */}
          <div className="min-w-0 lg:col-span-6">
            <div data-contact-fade>
              <SectionSquiggle color="#9365E8" className="mb-3" />
              <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
                Let&apos;s Discuss
                <span className="block">Your Project</span>
              </h2>
            </div>

            <div className="mt-8 space-y-5 divide-y divide-[#111111]/15">
              {/* Availability / Privacy-respecting Contact Row */}
              <div data-contact-fade className="flex items-start gap-4 pt-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#555555]">
                    Direct Contact
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#111111]">
                    Via LinkedIn or GitHub (Private email &amp; phone withheld pending publication approval)
                  </p>
                </div>
              </div>

              {/* Location Row */}
              <div data-contact-fade className="flex items-start gap-4 pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#555555]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#111111]">
                    Panipat, Haryana / Jodhpur, Rajasthan · India
                  </p>
                </div>
              </div>

              {/* Open To Row */}
              <div data-contact-fade className="flex items-start gap-4 pt-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#555555]">
                    Collaboration Focus
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#111111]">
                    Frontend Development · Next.js / React · Applied AI &amp; Data Analytics
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links with Brand SVGs & Copy */}
            <div data-contact-fade className="mt-8 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="inline-flex items-center overflow-hidden rounded-full border border-[#111111]/20 bg-white"
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (${item.handle})`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#9365E8] hover:text-white"
                    >
                      <BrandIcon id={item.id} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item.id, item.url)}
                      aria-label={`Copy ${item.label} link`}
                      className="border-l border-[#111111]/12 px-2.5 py-2 text-[#555555] transition-colors hover:bg-[#FAFAFA] hover:text-[#111111]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Large Circular Interactive CTA ("Say Hello!") */}
          <div
            data-contact-fade
            className="flex items-center justify-center lg:col-span-6 lg:justify-end"
          >
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Aaditya Sharma on LinkedIn"
              className="group relative flex h-[280px] w-[280px] flex-col items-center justify-center rounded-full border border-[#111111]/65 p-8 transition-transform duration-300 hover:scale-[1.03] sm:h-[340px] sm:w-[340px]"
            >
              <div className="flex w-full items-center justify-between gap-4 border-b border-[#111111]/65 pb-4">
                <span className="font-display text-2xl font-bold text-[#111111] sm:text-3xl">
                  Say Hello!
                </span>
                <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#9365E8] text-white shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#7D4CE0] sm:h-20 sm:w-20">
                  <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-7 sm:w-7" />
                </span>
              </div>
              <p className="mt-4 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#444036]">
                Connect on LinkedIn
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
