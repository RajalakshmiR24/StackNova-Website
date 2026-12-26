"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Cloud,
  Globe,
  Layers,
  Palette,
  Sparkles,
  X,
} from "lucide-react";
import { services, type ServiceIconKey, type ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_PREMIUM, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

const ICON_MAP: Record<ServiceIconKey, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  layers: Layers,
  palette: Palette,
  sparkles: Sparkles,
  blocks: Blocks,
  cloud: Cloud,
};

const ACCENT_STYLES = {
  purple: {
    iconWrap:
      "bg-[#7C2AE8]/10 text-[#6D28D9] border-[#7C2AE8]/25 dark:bg-[#9353FF]/15 dark:text-[#C09EFF] dark:border-[#9353FF]/30",
    glow: "group-hover:shadow-[var(--shadow-card-hover)]",
    dot: "bg-purple-electric",
  },
  blue: {
    iconWrap:
      "bg-[#345CFF]/10 text-[#2544D6] border-[#345CFF]/25 dark:bg-[#4F73FF]/15 dark:text-[#8AA6FF] dark:border-[#4F73FF]/30",
    glow: "group-hover:shadow-[var(--shadow-card-hover)]",
    dot: "bg-blue-royal",
  },
  gold: {
    iconWrap:
      "bg-[#E89B2D]/12 text-[#B8690C] border-[#E89B2D]/30 dark:bg-[#F0B042]/15 dark:text-[#F7C96D] dark:border-[#F0B042]/30",
    glow: "group-hover:shadow-[var(--shadow-card-hover)]",
    dot: "bg-gold",
  },
};

export function ServicesSection() {
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section
      id="services"
      className="relative border-t border-line bg-navy-deep/35 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#7C2AE8]/8 blur-[120px] dark:bg-[#7C2AE8]/14" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Digital Solutions Engineered for{" "}
                <span className="text-gradient-brand">Real Growth</span>
              </>
            }
            description="End-to-end design, engineering, AI, Web3, and cloud capabilities tailored to startups, founders, and ambitious businesses."
          />
          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong bg-slate-dark px-5 py-2.5 text-sm font-medium text-fg transition-all hover:border-purple-electric/60 hover:bg-slate-elevated"
          >
            <span>Get a Free Consultation</span>
            <ArrowUpRight className="h-4 w-4 text-gold" />
          </Link>
        </div>

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon];
            const accent = ACCENT_STYLES[service.accent];

            return (
              <StaggerItem key={service.id} className="h-full">
                <article
                  className={`group border-beam glass-panel flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${accent.glow}`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-text-muted">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-text-secondary">
                    {service.offerings.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelected(service)}
                    className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-fg transition-colors group-hover:text-purple-electric"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>

      {/* Interactive Learn More modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A18]/65 p-4 backdrop-blur-md dark:bg-black/75"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-slate-muted text-text-secondary transition-colors hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                Service {selected.index}
              </span>
              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl"
              >
                {selected.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                {selected.fullDescription}
              </p>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {selected.offerings.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-electric" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {selected.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-line bg-slate-muted/70 p-4">
                <p className="text-xs text-text-secondary">
                  <span className="font-semibold text-fg">Ideal for: </span>
                  {selected.idealFor}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-line-strong px-5 py-3 text-sm font-medium text-text-secondary transition-colors hover:text-fg"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
