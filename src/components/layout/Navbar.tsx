"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { StackNovaLogo } from "@/components/ui/StackNovaLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig } from "@/data/site";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const lockSpyUntilRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = siteConfig.navLinks.map((l) => l.href.replace("#", ""));

    // Sync active pill with initial hash if present
    const initialHash = window.location.hash;
    if (initialHash && siteConfig.navLinks.some((l) => l.href === initialHash)) {
      setActiveSection(initialHash);
    }

    let rafId = 0;

    const updateActiveSection = () => {
      if (Date.now() < lockSpyUntilRef.current) return;

      // Always highlight Home at the very top
      if (window.scrollY < 80) {
        setActiveSection("#home");
        return;
      }

      // Always highlight last section (Contact) when scrolled near bottom
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection(`#${sectionIds[sectionIds.length - 1]}`);
        return;
      }

      // Focal probe line at ~32% down the viewport works reliably for both short & tall sections
      const probeY = window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      setActiveSection(`#${current}`);
    };

    const onScrollSpy = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash && siteConfig.navLinks.some((l) => l.href === hash)) {
        setActiveSection(hash);
        lockSpyUntilRef.current = Date.now() + 750;
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    window.addEventListener("resize", onScrollSpy, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollSpy);
      window.removeEventListener("resize", onScrollSpy);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) return;
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    setActiveSection(href);
    // Lock scroll-spy briefly so the pill glides straight to the clicked tab
    lockSpyUntilRef.current = Date.now() + 850;
    window.history.pushState(null, "", href);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-header-bg py-3 shadow-sm backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href={resolveHref("#home")}
            onClick={(e) => handleNavClick(e, "#home")}
            aria-label="StackNova home"
            className="relative z-10 rounded-lg transition-opacity hover:opacity-90"
          >
            <StackNovaLogo size="md" priority />
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-line bg-[var(--pill-bg)] px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isHome && activeSection === item.href;
              return (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative z-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "text-fg"
                      : "text-text-secondary hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-[var(--pill-active-bg)] shadow-sm"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <Link
              href={resolveHref("#contact")}
              onClick={(e) => handleNavClick(e, "#contact")}
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#7C2AE8]/25 transition-all duration-300 hover:shadow-[#7C2AE8]/40 hover:brightness-110"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-slate-dark/80 text-fg transition-colors hover:border-purple-electric/60"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-header-bg backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              aria-label="Mobile navigation"
              className="flex h-full flex-col justify-between px-6 pt-28 pb-10"
            >
              <div className="flex flex-col gap-2">
                {siteConfig.navLinks.map((item, idx) => {
                  const active = isHome && activeSection === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={resolveHref(item.href)}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`group flex items-center justify-between border-b border-line py-4 font-display text-2xl font-medium transition-colors ${
                        active
                          ? "text-purple-electric"
                          : "text-fg hover:text-purple-electric"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-text-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="space-y-4">
                <Link
                  href={resolveHref("#contact")}
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#7C2AE8]/25"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
                  {siteConfig.tagline}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
