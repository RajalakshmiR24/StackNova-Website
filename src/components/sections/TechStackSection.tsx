"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { techCategories } from "@/data/techStack";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

const ACCENT_RING = {
  purple:
    "border-[#7C2AE8]/25 bg-[#7C2AE8]/10 text-[#6D28D9] dark:border-[#9353FF]/35 dark:bg-[#9353FF]/15 dark:text-[#C5A4FF]",
  blue:
    "border-[#345CFF]/25 bg-[#345CFF]/10 text-[#2544D6] dark:border-[#4F73FF]/35 dark:bg-[#4F73FF]/15 dark:text-[#94AEFF]",
  gold:
    "border-[#E89B2D]/30 bg-[#E89B2D]/12 text-[#B8690C] dark:border-[#F0B042]/35 dark:bg-[#F0B042]/15 dark:text-[#F7C96D]",
};

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? techCategories
      : techCategories.filter((cat) => cat.id === activeId);

  return (
    <section
      id="technologies"
      className="relative border-t border-line py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 bottom-12 h-80 w-80 rounded-full bg-[#345CFF]/8 blur-[120px] dark:bg-[#345CFF]/12" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technology Stack"
          title={
            <>
              Modern Tools Behind Every{" "}
              <span className="text-gradient-brand">StackNova Build</span>
            </>
          }
          description="We select reliable, well-supported technologies across frontend, backend, data, cloud, AI, and Web3 to keep every product fast and maintainable."
          align="center"
        />

        {/* Interactive category switcher */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveId("all")}
            className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              activeId === "all"
                ? "text-white"
                : "border border-line-strong bg-slate-dark text-text-secondary hover:text-fg"
            }`}
          >
            {activeId === "all" && (
              <motion.span
                layoutId="tech-filter-pill"
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF]"
              />
            )}
            All Domains
          </button>

          {techCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                activeId === cat.id
                  ? "text-white"
                  : "border border-line-strong bg-slate-dark text-text-secondary hover:text-fg"
              }`}
            >
              {activeId === cat.id && (
                <motion.span
                  layoutId="tech-filter-pill"
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF]"
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Categorized grid */}
        <motion.div layout className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                className="glass-panel rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-line pb-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-fg">
                      {category.label}
                    </h3>
                    <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                    {category.items.length} Core Technologies
                  </span>
                </div>

                <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="group flex items-center gap-3.5 rounded-xl border border-line bg-slate-muted/75 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-slate-elevated"
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold tracking-tight transition-transform duration-300 group-hover:scale-105 ${ACCENT_RING[category.accent]}`}
                      >
                        {tech.monogram}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-fg">
                          {tech.name}
                        </p>
                        <p className="truncate text-[11px] text-text-secondary">
                          {tech.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
