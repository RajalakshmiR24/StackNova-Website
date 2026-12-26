"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Gauge,
  Handshake,
  Network,
  Plus,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { whyChooseItems, type WhyChooseItem } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_PREMIUM, Reveal } from "@/components/ui/MotionPrimitives";

const ICON_MAP: Record<
  WhyChooseItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  cpu: Cpu,
  smartphone: Smartphone,
  gauge: Gauge,
  network: Network,
  code: Code2,
  handshake: Handshake,
};

const ACCENT_STYLES = [
  {
    icon: "text-[#6D28D9] bg-[#7C2AE8]/10 border-[#7C2AE8]/25 dark:text-[#C09EFF] dark:bg-[#9353FF]/15 dark:border-[#9353FF]/30",
    glow: "bg-[#7C2AE8]/18",
    check: "text-purple-electric",
    rail: "bg-gradient-to-b from-[#7C2AE8] to-[#345CFF]",
  },
  {
    icon: "text-[#2544D6] bg-[#345CFF]/10 border-[#345CFF]/25 dark:text-[#8AA6FF] dark:bg-[#4F73FF]/15 dark:border-[#4F73FF]/30",
    glow: "bg-[#345CFF]/18",
    check: "text-blue-royal",
    rail: "bg-gradient-to-b from-[#345CFF] to-[#7C2AE8]",
  },
  {
    icon: "text-[#B8690C] bg-[#E89B2D]/12 border-[#E89B2D]/30 dark:text-[#F7C96D] dark:bg-[#F0B042]/15 dark:border-[#F0B042]/30",
    glow: "bg-[#E89B2D]/18",
    check: "text-gold",
    rail: "bg-gradient-to-b from-[#E89B2D] to-[#F0B042]",
  },
];

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const activeItem = activeIndex !== null ? whyChooseItems[activeIndex] : null;
  const activeAccent =
    activeIndex !== null ? ACCENT_STYLES[activeIndex % 3] : ACCENT_STYLES[0];
  const ActiveIcon = activeItem ? ICON_MAP[activeItem.icon] : null;

  const handleToggle = (idx: number) => {
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  const handleStep = (direction: -1 | 1) => {
    setActiveIndex((prev) => {
      if (prev === null) return direction === 1 ? 0 : whyChooseItems.length - 1;
      return (prev + direction + whyChooseItems.length) % whyChooseItems.length;
    });
  };

  return (
    <section className="relative border-t border-line py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#345CFF]/8 blur-[120px] dark:bg-[#345CFF]/14" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Why StackNova"
            title={
              <>
                Built with Precision.{" "}
                <span className="text-gradient-gold">Designed to Last.</span>
              </>
            }
            description="Explore how we approach every build—tailored cleanly for mobile, tablet, and desktop viewing."
          />

          {/* Prev / Next & Close Controls (Tablet & Desktop) */}
          <Reveal className="hidden shrink-0 items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous pillar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-slate-dark text-fg transition-all hover:border-purple-electric/60 hover:text-purple-electric"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next pillar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-slate-dark text-fg transition-all hover:border-purple-electric/60 hover:text-purple-electric"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            {activeIndex !== null && (
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-slate-dark px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-gold/50 hover:text-fg"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
            )}
          </Reveal>
        </div>

        {/* ============================================================
            DESKTOP (lg+): Horizontal Side-Open & Close Expanding Panels
            ============================================================ */}
        <div className="mt-14 hidden h-[390px] gap-3.5 lg:flex">
          {whyChooseItems.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const accent = ACCENT_STYLES[idx % 3];
            const isOpen = activeIndex === idx;
            const anyOpen = activeIndex !== null;

            return (
              <motion.article
                key={item.index}
                layout
                transition={{ duration: 0.52, ease: EASE_PREMIUM }}
                style={{
                  flex: isOpen ? 4.4 : anyOpen ? 0.85 : 1,
                }}
                onClick={() => !isOpen && setActiveIndex(idx)}
                className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl p-6 transition-[border-color,box-shadow,background-color] duration-300 ${
                  isOpen
                    ? "border-beam glass-panel-strong shadow-[var(--shadow-card-hover)]"
                    : "glass-panel cursor-pointer hover:border-purple-electric/45"
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl transition-opacity duration-500 ${
                    accent.glow
                  } ${isOpen ? "opacity-90" : "opacity-0 group-hover:opacity-50"}`}
                />

                {/* Top row */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 ${
                      accent.icon
                    } ${isOpen ? "scale-105" : "group-hover:scale-105"}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  {isOpen ? (
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-text-muted">
                        {item.index} / 0{whyChooseItems.length}
                      </span>
                      <button
                        type="button"
                        aria-label={`Close ${item.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(null);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-slate-muted text-text-secondary transition-colors hover:border-gold/60 hover:text-fg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-xs text-text-muted">
                      {item.index}
                    </span>
                  )}
                </div>

                {/* Body */}
                {isOpen ? (
                  <motion.div
                    key={`desktop-open-${item.index}`}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.38, delay: 0.12, ease: EASE_PREMIUM }}
                    className="relative z-10 mt-auto flex flex-col pt-6"
                  >
                    <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-fg xl:text-[28px]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary xl:text-base">
                      {item.description}
                    </p>
                    <div className="mt-6 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-3">
                      {item.highlights.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2 rounded-xl border border-line bg-slate-muted/75 px-3 py-2.5 text-xs font-medium text-fg"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accent.check}`}
                          />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : anyOpen ? (
                  <div className="relative z-10 mt-auto flex flex-1 flex-col items-center justify-end pb-1">
                    <span className="mb-5 whitespace-nowrap font-display text-sm font-semibold tracking-wide text-text-secondary transition-colors [writing-mode:vertical-rl] rotate-180 group-hover:text-fg">
                      {item.title}
                    </span>
                    <button
                      type="button"
                      aria-label={`Open ${item.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-slate-muted/80 text-text-muted transition-all group-hover:border-purple-electric/60 group-hover:text-purple-electric"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="relative z-10 mt-auto flex flex-1 flex-col justify-between pt-8">
                    <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-fg">
                      {item.title}
                    </h3>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted group-hover:text-purple-electric">
                        Open
                      </span>
                      <button
                        type="button"
                        aria-label={`Open ${item.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-slate-muted/80 text-text-muted transition-all group-hover:border-purple-electric/60 group-hover:text-purple-electric"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* ============================================================
            TABLET (md to <lg): Master–Detail Split Drawer UI
            ============================================================ */}
        <div className="mt-12 hidden grid-cols-12 items-stretch gap-5 md:grid lg:hidden">
          {/* Left selector list */}
          <div className="col-span-5 flex flex-col gap-2.5">
            {whyChooseItems.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              const accent = ACCENT_STYLES[idx % 3];
              const isSelected = activeIndex === idx;

              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => handleToggle(idx)}
                  aria-pressed={isSelected}
                  className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-purple-electric/50 bg-slate-elevated shadow-[var(--shadow-card)]"
                      : "border-line bg-slate-dark/70 hover:border-line-strong"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tablet-pillar-rail"
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full ${accent.rail}`}
                    />
                  )}
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[10px] text-text-muted">
                      {item.index}
                    </span>
                    <h3 className="truncate font-display text-sm font-semibold text-fg">
                      {item.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-gold"
                        : "text-text-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right live detail panel */}
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              {activeItem && ActiveIcon ? (
                <motion.div
                  key={`tablet-detail-${activeItem.index}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                  className="border-beam glass-panel-strong relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7"
                >
                  <div
                    className={`pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full blur-3xl ${activeAccent.glow}`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${activeAccent.icon}`}
                      >
                        <ActiveIcon className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-text-muted">
                          {activeItem.index} / 0{whyChooseItems.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveIndex(null)}
                          aria-label={`Close ${activeItem.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-slate-muted text-text-secondary hover:border-gold/60 hover:text-fg"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.025em] text-fg">
                      {activeItem.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {activeItem.description}
                    </p>
                  </div>

                  <ul className="relative z-10 mt-6 space-y-2.5 border-t border-line pt-5">
                    {activeItem.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-slate-muted/80 px-3.5 py-2.5 text-xs font-medium text-fg"
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${activeAccent.check}`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key="tablet-empty"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel flex h-full flex-col items-center justify-center rounded-3xl p-8 text-center"
                >
                  <span className="badge-gold inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-fg">
                    Select a Pillar to Preview
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-text-secondary">
                    Tap any item on the left to slide open full details and key
                    engineering highlights.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ============================================================
            MOBILE (<md): Compact Thumb-Friendly Accordion Cards
            ============================================================ */}
        <div className="mt-9 space-y-3 md:hidden">
          {whyChooseItems.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const accent = ACCENT_STYLES[idx % 3];
            const isOpen = activeIndex === idx;

            return (
              <div
                key={item.index}
                className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "border-beam glass-panel-strong shadow-[var(--shadow-card-hover)]"
                    : "glass-panel"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3.5 p-4 text-left"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.icon}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-text-muted">
                        {item.index}
                      </span>
                      <h3 className="truncate font-display text-[15px] font-semibold text-fg">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-slate-muted text-fg transition-transform duration-300 ${
                      isOpen ? "rotate-45 border-gold/60 text-gold" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-line px-4 pb-4 pt-3.5">
                        <p className="text-xs leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                        <ul className="mt-3.5 space-y-2">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 rounded-lg border border-line bg-slate-muted/70 px-3 py-2 text-xs font-medium text-fg"
                            >
                              <CheckCircle2
                                className={`h-3.5 w-3.5 shrink-0 ${accent.check}`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
