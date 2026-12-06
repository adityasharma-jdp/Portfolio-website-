"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, Info, X } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/animations/gsapSetup";
import { CERTIFICATES } from "@/data/certificates";
import type { CertificateCategory, CertificateItem } from "@/types/portfolio";
import { RevealText } from "@/components/ui/RevealText";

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
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-cert-grid]",
            start: "top 82%",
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

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative border-t border-white/10 bg-[#080808] px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.22em] text-[#777777]">
              05 / Verified Credentials ({CERTIFICATES.length})
            </p>
            <RevealText
              as="h2"
              text="Certificates Archive"
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F1F1F1] sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777777]">
            All 15 certificates preserved exactly as issued — original spellings,
            printed dates (or unprinted date flags), and direct access to each
            authoritative PDF.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mt-8 flex flex-wrap gap-2"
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
                className={`relative rounded-full border px-4 py-2 font-mono-meta text-xs uppercase tracking-[0.12em] transition-colors ${
                  isSelected
                    ? "border-[#F1F1F1] text-[#111111]"
                    : "border-white/15 bg-[#171717] text-[#777777] hover:border-white/35 hover:text-[#F1F1F1]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cert-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#F1F1F1]"
                  />
                )}
                <span className="relative z-10">
                  {category} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div
          data-cert-grid
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((cert) => (
            <article
              key={cert.id}
              data-cert-card
              className="group flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/12 bg-[#171717] transition-colors hover:border-white/35"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Inspect ${cert.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#292929] text-left"
                >
                  <Image
                    src={cert.previewPath}
                    alt={`${cert.title} issued by ${cert.issuer}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#080808]/90 px-2.5 py-0.5 font-mono-meta text-[10px] font-medium text-[#F1F1F1] backdrop-blur-sm">
                    {cert.code}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-[#080808]/90 px-2.5 py-0.5 font-mono-meta text-[10px] uppercase tracking-wider text-[#777777] backdrop-blur-sm">
                    {cert.category}
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[11px] text-[#777777]">
                    <span>{cert.issuer}</span>
                    <span className="font-medium text-[#F1F1F1]">
                      {cert.datePrinted}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-[#F1F1F1]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 font-mono-meta text-[11px] text-[#777777]">
                    Printed recipient: &ldquo;{cert.recipientPrinted}&rdquo;
                  </p>

                  {(cert.dateFlag || cert.note) && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/10 bg-[#292929] p-2.5 text-[11px] leading-relaxed text-[#F1F1F1]/80">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F1F1F1]" />
                      <span>{cert.dateFlag || cert.note}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#080808]/60 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[#F1F1F1] transition-colors hover:text-[#777777]"
                >
                  View Preview
                </button>
                <a
                  href={cert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#F1F1F1] underline decoration-[#777777] underline-offset-4 transition-opacity hover:opacity-75"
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-white/15 bg-[#171717] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#777777]">
                    {activeCert.code} · {activeCert.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-medium text-[#F1F1F1] sm:text-xl">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate modal"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#F1F1F1] hover:border-white/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative min-h-[320px] flex-1 overflow-auto bg-[#080808] p-4 sm:p-6">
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

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#171717] px-5 py-4 sm:px-6">
                <div className="space-y-1 text-xs text-[#777777]">
                  <p>
                    <strong className="text-[#F1F1F1]">Issuer:</strong>{" "}
                    {activeCert.issuer} ·{" "}
                    <strong className="text-[#F1F1F1]">Date:</strong>{" "}
                    {activeCert.datePrinted} ·{" "}
                    <strong className="text-[#F1F1F1]">Printed Name:</strong>{" "}
                    &ldquo;{activeCert.recipientPrinted}&rdquo;
                  </p>
                  {(activeCert.dateFlag || activeCert.note) && (
                    <p className="text-[#F1F1F1]/85">
                      {activeCert.dateFlag || activeCert.note}
                    </p>
                  )}
                </div>

                <a
                  href={activeCert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F1F1F1] px-5 py-2.5 font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-white"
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
