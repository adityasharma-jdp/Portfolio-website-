"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { useSmoothScroll } from "@/animations/SmoothScrollProvider";
import { SERVICES } from "@/data/services";
import { CircularStamp } from "@/components/ui/CircularStamp";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-service-row]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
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

  const handleRowNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollTo(href, -76);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative border-y border-[#111111]/12 bg-[#FFDF70] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Intro & Rotating Circular Stamp */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionSquiggle color="#9365E8" className="mb-3" />
              <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#111111] sm:text-5xl">
                Services I Offer
              </h2>
              <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-[#444036] sm:text-base">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-[1.5px] w-6 shrink-0 bg-[#111111]"
                />
                <p>
                  Practical capabilities backed directly by my live web
                  deployments, frontend internship, certified data analytics
                  training, and applied AI prototypes.
                </p>
              </div>
            </div>

            <div className="mt-10 hidden lg:block">
              <CircularStamp
                text="EXPLORE PROJECTS • AADITYA • "
                onClick={() => scrollTo("#work", -76)}
                ariaLabel="Explore projects"
              />
            </div>
          </div>

          {/* Right Numbered Editorial Service Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#111111]/80 border-t border-b border-[#111111]/80">
              {SERVICES.map((service) => (
                <Link
                  key={service.number}
                  href={service.targetHref}
                  onClick={(e) => handleRowNavigate(e, service.targetHref)}
                  data-service-row
                  className="group block py-7 transition-colors duration-200 hover:bg-[#111111]/[0.04] sm:px-3 sm:py-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-7">
                      <span className="font-mono-meta text-sm font-semibold text-[#111111] sm:pt-1">
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                          <span className="bg-gradient-to-r from-[#111111] to-[#111111] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                            {service.title}
                          </span>
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#444036]">
                          {service.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#111111]/20 bg-white/75 px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#111111]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-3 pt-1">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#9365E8] text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#7D4CE0]">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="hidden font-mono-meta text-[11px] font-semibold uppercase tracking-wider text-[#111111] sm:inline">
                        Explore
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
