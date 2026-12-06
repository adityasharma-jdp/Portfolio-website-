"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Code2, ExternalLink, Grid2X2, Menu, X } from "lucide-react";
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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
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
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#080808]/90 backdrop-blur-md"
            : "bg-[#080808]/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollTo(0, 0);
              }
            }}
            className="group flex min-w-0 items-center gap-2.5 text-[#F1F1F1]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#171717] font-display text-xs font-semibold tracking-wider text-[#F1F1F1] transition-colors group-hover:border-white/40 group-hover:bg-[#292929]">
              AS
            </span>
            <span className="truncate font-display text-xs font-medium tracking-[0.14em] uppercase sm:text-sm">
              Aaditya Sharma
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-1 font-mono-meta text-xs uppercase tracking-[0.15em] transition-colors ${
                    isActive
                      ? "text-[#F1F1F1]"
                      : "text-[#777777] hover:text-[#F1F1F1]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#F1F1F1]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCatalogOpen(true)}
              aria-label="Open projects catalog"
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-3.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#F1F1F1] transition-colors hover:border-white/40 hover:bg-[#292929] sm:inline-flex"
            >
              <Grid2X2 className="h-3.5 w-3.5" />
              <span>Projects ({String(PROJECTS.length).padStart(2, "0")})</span>
            </button>

            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="hidden items-center gap-1.5 rounded-full bg-[#F1F1F1] px-4 py-1.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-white sm:inline-flex"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171717] text-[#F1F1F1] transition-colors hover:border-white/40 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Projects Catalogue Quick-Jump Drawer */}
      <AnimatePresence>
        {catalogOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Projects Catalogue"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setCatalogOpen(false)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#171717] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#777777]">
                    Project Catalogue
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#F1F1F1]">
                    All Case Studies &amp; Live Links
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCatalogOpen(false)}
                  aria-label="Close catalogue"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#292929] text-[#F1F1F1] transition-colors hover:border-white/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PROJECTS.map((project) => (
                  <div
                    key={project.slug}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080808] p-5 transition-colors hover:border-white/30"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-meta text-xs text-[#777777]">
                          {project.index}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>
                      <h3 className="mt-3 font-display text-lg font-medium text-[#F1F1F1]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#777777]">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() => setCatalogOpen(false)}
                        className="inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-wider text-[#F1F1F1] hover:underline"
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
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#292929] px-2.5 py-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#F1F1F1] hover:bg-[#F1F1F1] hover:text-[#111111]"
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
                            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#171717] px-2.5 py-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#F1F1F1] hover:border-white/40"
                          >
                            <Code2 className="h-3 w-3" />
                            <span>Repo</span>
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

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#080808] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#F1F1F1]">
                Aaditya Sharma
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171717] text-[#F1F1F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="flex flex-col gap-3.5">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="group flex items-baseline justify-between border-b border-white/10 pb-3"
                >
                  <span className="font-display text-3xl font-medium text-[#F1F1F1]">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-xs text-[#777777]">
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
                className="mt-2 flex items-center justify-between rounded-xl border border-white/15 bg-[#171717] px-4 py-3 text-left font-mono-meta text-xs uppercase tracking-[0.16em] text-[#F1F1F1]"
              >
                <span>Open Project Catalogue</span>
                <Grid2X2 className="h-4 w-4" />
              </button>
            </nav>

            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171717] text-[#F1F1F1] transition-colors hover:bg-[#F1F1F1] hover:text-[#111111]"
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
