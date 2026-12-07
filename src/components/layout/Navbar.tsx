"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Code2, ExternalLink, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll } from "@/animations/SmoothScrollProvider";
import { PROJECTS } from "@/data/projects";
import { SOCIAL_LINKS } from "@/data/social";
import { StatusBadge } from "@/components/ui/EvidenceBadge";
import { BrandIcon } from "@/components/ui/BrandIcons";

const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "/#hero" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "work", label: "Projects", href: "/#work" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sectionIds = NAV_ITEMS.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCatalogOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (isHome) {
      e.preventDefault();
      setMobileOpen(false);
      setCatalogOpen(false);
      if (id === "hero") {
        scrollTo(0, 0);
      } else {
        scrollTo(`#${id}`, -76);
      }
    } else {
      setMobileOpen(false);
      setCatalogOpen(false);
    }
  };

  const filteredProjects = PROJECTS.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#111111]/12 bg-[#FFFFFF]/95 backdrop-blur-md"
            : "bg-[#FFFFFF]/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-18 w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Left Logo & Signature */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollTo(0, 0);
              }
            }}
            className="group flex min-w-0 items-center gap-2.5 text-[#111111]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111111]/20 bg-[#FFDF70] text-xs font-extrabold tracking-tight text-[#111111] transition-transform duration-200 group-hover:scale-105">
              AS
            </span>
            <span className="truncate font-display text-sm font-bold tracking-tight text-[#111111] sm:text-base">
              Aaditya Sharma
            </span>
          </Link>

          {/* Center/Right Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#111111]"
                      : "text-[#555555] hover:text-[#9365E8]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#9365E8]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Compact Search / Project Catalogue Pill + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCatalogOpen(true)}
              aria-label="Search projects catalogue"
              className="hidden items-center gap-2.5 rounded-full border border-[#111111]/15 bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#555555] transition-colors hover:border-[#9365E8] hover:text-[#111111] sm:inline-flex"
            >
              <span>Search projects</span>
              <Search className="h-3.5 w-3.5 text-[#111111]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:border-[#9365E8] hover:text-[#9365E8] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Projects Search & Catalogue Modal */}
      <AnimatePresence>
        {catalogOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Projects Catalogue"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111111]/45 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setCatalogOpen(false)}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#111111]/15 bg-[#FFFFFF] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#111111]/12 pb-4">
                <div>
                  <p className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9365E8]">
                    Projects Catalogue
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#111111]">
                    Explore Builds &amp; Live Sites
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCatalogOpen(false)}
                  aria-label="Close catalogue"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by project name or technology (e.g. React, Next.js, Python)..."
                    className="w-full rounded-xl border border-[#111111]/15 bg-[#FAFAFA] py-2.5 pl-10 pr-4 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#9365E8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {filteredProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAFAFA] p-5 transition-colors hover:border-[#9365E8]/60 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-meta text-xs font-medium text-[#555555]">
                          {project.index}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#555555]">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/10 pt-3">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() => setCatalogOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#9365E8] hover:underline"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 text-[11px] font-medium text-white hover:bg-[#9365E8]"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>Live</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-[#111111]/20 bg-white px-3 py-1 text-[11px] font-medium text-[#111111] hover:border-[#111111]"
                          >
                            <Code2 className="h-3 w-3" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#FFDF70] px-6 py-6 text-[#111111] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold text-[#111111]">
                Aaditya Sharma
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/25 bg-white text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="group flex items-baseline justify-between border-b border-[#111111]/15 pb-3"
                >
                  <span className="font-display text-3xl font-bold text-[#111111]">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-xs font-medium text-[#555555]">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCatalogOpen(true);
                }}
                className="mt-2 flex items-center justify-between rounded-xl bg-[#9365E8] px-4 py-3 text-left text-sm font-semibold text-white"
              >
                <span>Search Projects ({PROJECTS.length})</span>
                <Search className="h-4 w-4" />
              </button>
            </nav>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#111111]/15 pt-5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <BrandIcon id={s.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
