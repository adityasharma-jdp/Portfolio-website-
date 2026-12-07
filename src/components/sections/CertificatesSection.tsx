"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Info, X } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { CERTIFICATES } from "@/data/certificates";
import type { CertificateCategory, CertificateItem } from "@/types/portfolio";
import { SectionSquiggle } from "@/components/ui/SectionSquiggle";

const CATEGORIES: CertificateCategory[] = [
  "All",
  "AI & ML",
  "Internships",
  "Data Analytics & Power BI",
  "Technical Courses",
  "Other Achievements",
];

export function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<CertificateCategory>("All");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const featuredCerts = CERTIFICATES.filter((c) => c.featured);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlight = featuredCerts[spotlightIndex] || CERTIFICATES[0];

  const filtered =
    selectedCategory === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-cert-card]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-cert-grid]",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const nextSpotlight = () =>
    setSpotlightIndex((prev) => (prev + 1) % featuredCerts.length);
  const prevSpotlight = () =>
    setSpotlightIndex((prev) => (prev - 1 + featuredCerts.length) % featuredCerts.length);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative bg-[#FFFFFF] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header with Carousel Controls (Reference-inspired White Band) */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <SectionSquiggle color="#9365E8" className="mb-3" />
            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#111111] sm:text-5xl">
              Verified Credentials ({CERTIFICATES.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <p className="max-w-sm text-sm leading-relaxed text-[#555555]">
              All 15 certificates preserved exactly as issued — original names,
              printed dates, and direct PDF inspection.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSpotlight}
                aria-label="Previous featured certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:border-[#9365E8] hover:text-[#9365E8]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSpotlight}
                aria-label="Next featured certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#9365E8] text-white transition-colors hover:bg-[#7D4CE0]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Credential Spotlight Carousel */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#111111]/12 bg-[#FAFAFA] p-6 sm:p-8 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-32 w-32 rounded-full bg-[#9365E8]/15"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-28 w-28 rounded-full bg-[#FFDF70]/60"
            />
            <button
              type="button"
              onClick={() => setActiveCert(spotlight)}
              aria-label={`Inspect featured certificate: ${spotlight.title}`}
              className="relative z-10 block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#111111]/12 bg-white shadow-sm"
            >
              <Image
                src={spotlight.previewPath}
                alt={`${spotlight.title} issued by ${spotlight.issuer}`}
                fill
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-contain p-3"
              />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#FFDF70] px-3 py-1 font-mono-meta text-[11px] font-semibold text-[#111111]">
                {spotlight.code} · Featured
              </span>
              <span className="font-mono-meta text-xs font-medium text-[#9365E8]">
                {spotlight.category}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#111111] sm:text-3xl">
              {spotlight.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              Issued by <strong className="text-[#111111]">{spotlight.issuer}</strong> ·{" "}
              Printed Date: <strong className="text-[#111111]">{spotlight.datePrinted}</strong> ·{" "}
              Recipient Printed: &ldquo;{spotlight.recipientPrinted}&rdquo;
            </p>

            {(spotlight.dateFlag || spotlight.note) && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#111111]/12 bg-white p-3 text-xs text-[#555555]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9365E8]" />
                <span>{spotlight.dateFlag || spotlight.note}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCert(spotlight)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#9365E8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7D4CE0]"
              >
                <span>Inspect Preview</span>
              </button>
              <a
                href={spotlight.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#111111]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Open Original PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === category).length;

            const isSelected = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-[#9365E8] text-white"
                    : "border-[#111111]/15 bg-[#FAFAFA] text-[#555555] hover:border-[#111111]/40 hover:text-[#111111]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cert-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#9365E8]"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* All Certificates Grid */}
        <div
          data-cert-grid
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((cert) => (
            <article
              key={cert.id}
              data-cert-card
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9365E8]/55 hover:bg-white hover:shadow-sm"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Inspect ${cert.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#111111]/10 bg-white text-left"
                >
                  <Image
                    src={cert.previewPath}
                    alt={`${cert.title} issued by ${cert.issuer}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#FFDF70] px-2.5 py-0.5 font-mono-meta text-[10px] font-semibold text-[#111111]">
                    {cert.code}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full border border-[#111111]/12 bg-white/95 px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#555555]">
                    {cert.category}
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[11px] text-[#555555]">
                    <span>{cert.issuer}</span>
                    <span className="font-semibold text-[#111111]">
                      {cert.datePrinted}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#111111]">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 font-mono-meta text-[11px] text-[#666666]">
                    Printed recipient: &ldquo;{cert.recipientPrinted}&rdquo;
                  </p>

                  {(cert.dateFlag || cert.note) && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#111111]/10 bg-white p-2.5 text-[11px] leading-relaxed text-[#555555]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9365E8]" />
                      <span>{cert.dateFlag || cert.note}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#111111]/10 bg-white px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="text-xs font-semibold text-[#111111] transition-colors hover:text-[#9365E8]"
                >
                  View Preview
                </button>
                <a
                  href={cert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9365E8] hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111111]/55 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#111111]/15 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/12 px-5 py-4 sm:px-6">
                <div>
                  <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9365E8]">
                    {activeCert.code} · {activeCert.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-[#111111] sm:text-xl">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate modal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 text-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative min-h-[320px] flex-1 overflow-auto bg-[#FAFAFA] p-4 sm:p-6">
                <div className="relative mx-auto aspect-[4/3] w-full max-w-3xl">
                  <Image
                    src={activeCert.previewPath}
                    alt={`${activeCert.title} full preview`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 800px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12 bg-white px-5 py-4 sm:px-6">
                <div className="space-y-1 text-xs text-[#555555]">
                  <p>
                    <strong className="text-[#111111]">Issuer:</strong>{" "}
                    {activeCert.issuer} ·{" "}
                    <strong className="text-[#111111]">Date:</strong>{" "}
                    {activeCert.datePrinted} ·{" "}
                    <strong className="text-[#111111]">Printed Name:</strong>{" "}
                    &ldquo;{activeCert.recipientPrinted}&rdquo;
                  </p>
                  {(activeCert.dateFlag || activeCert.note) && (
                    <p className="font-medium text-[#9365E8]">
                      {activeCert.dateFlag || activeCert.note}
                    </p>
                  )}
                </div>

                <a
                  href={activeCert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#9365E8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7D4CE0]"
                >
                  <span>Open Original PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
