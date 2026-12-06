"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/animations/SmoothScrollProvider";
import { SOCIAL_LINKS } from "@/data/social";
import { BrandIcon } from "@/components/ui/BrandIcons";

const FOOTER_NAV = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-white/10 bg-[#080808] px-4 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#777777]">
              Developer Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F1F1F1] sm:text-4xl">
              AADITYA SHARMA
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#777777]">
              B.Tech CSE (AI &amp; ML), Geeta University · Panipat, Haryana.
              Building web interfaces, exploring data, and prototyping AI tools.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#777777]">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#777777] transition-colors hover:text-[#F1F1F1]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:text-right">
            <button
              type="button"
              onClick={() => scrollTo(0, 0)}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#171717] px-5 py-2.5 font-mono-meta text-xs uppercase tracking-[0.16em] text-[#F1F1F1] transition-colors hover:border-white/40 hover:bg-[#292929] active:scale-95"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="editorial-rule my-8" />

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono-meta text-xs text-[#777777]">
            © 2026 Aaditya Sharma. Evidence-verified content &amp; assets.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} profile`}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#171717] px-3 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[#F1F1F1] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#F1F1F1] hover:text-[#111111] active:scale-95"
              >
                <BrandIcon id={link.id} className="h-3.5 w-3.5" />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
