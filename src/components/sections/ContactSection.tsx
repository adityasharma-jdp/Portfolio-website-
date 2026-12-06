"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Lock } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { SOCIAL_LINKS } from "@/data/social";
import { RevealText } from "@/components/ui/RevealText";
import { BrandIcon } from "@/components/ui/BrandIcons";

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
        "[data-contact-row]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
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

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative border-t border-white/10 bg-[#080808] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="rounded-[28px] border border-white/10 bg-[#171717] p-6 sm:rounded-[34px] sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
                07 / Connect
              </p>
              <RevealText
                as="h2"
                text="Have a project, internship or collaboration in mind?"
                className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#F1F1F1] sm:text-5xl"
              />
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#777777]">
                Connect with Aaditya Sharma across verified engineering, coding,
                and social channels. Open to web development collaborations, AI &amp;
                ML learning opportunities, and frontend internships.
              </p>

              <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border border-white/12 bg-[#292929] p-4 text-xs leading-relaxed text-[#F1F1F1]/80">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#F1F1F1]" />
                <span>
                  Direct email and mobile contact details are intentionally
                  omitted from public display pending explicit owner publication
                  approval. Please reach out via LinkedIn or GitHub.
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-2xl bg-[#F1F1F1] p-4 text-[#111111] sm:p-6">
                <div className="divide-y divide-[#111111]/12">
                  {SOCIAL_LINKS.map((item) => {
                    const isCopied = copiedId === item.id;
                    return (
                      <div
                        key={item.id}
                        data-contact-row
                        className="group flex flex-wrap items-center justify-between gap-4 py-4 first:pt-1 last:pb-1"
                      >
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.label} (${item.handle})`}
                          className="flex flex-1 items-center justify-between gap-4 pr-2"
                        >
                          <div className="flex items-center gap-3.5">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#111111]/18 bg-white text-[#111111] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#111111] group-hover:text-[#F1F1F1]">
                              <BrandIcon id={item.id} className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#777777]">
                                {item.category}
                              </p>
                              <h3 className="font-display text-xl font-medium text-[#111111] transition-colors group-hover:text-[#777777] sm:text-2xl">
                                {item.label}
                              </h3>
                              <p className="font-mono-meta text-xs text-[#777777]">
                                {item.handle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-[#777777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopyUrl(item.id, item.url)}
                          aria-label={`Copy ${item.label} profile URL`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/20 bg-white px-3.5 py-2 font-mono-meta text-[11px] uppercase tracking-wider text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F1F1F1] active:scale-95"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-700" />
                              <span className="text-emerald-800">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
