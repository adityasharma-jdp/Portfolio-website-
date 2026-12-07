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
    <footer className="border-t border-[#111111]/15 bg-[#FFDF70] px-5 py-8 text-[#111111] sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-xs font-medium text-[#111111]">
          © 2026 Aaditya Sharma. All rights reserved.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {FOOTER_NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-semibold text-[#444036] transition-colors hover:text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} profile`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:bg-[#9365E8] hover:text-white"
            >
              <BrandIcon id={link.id} className="h-3.5 w-3.5" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollTo(0, 0)}
            aria-label="Back to top"
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition-colors hover:bg-[#9365E8]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
