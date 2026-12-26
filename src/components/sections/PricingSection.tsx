"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Globe,
  Info,
  LayoutDashboard,
  LayoutTemplate,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  pricingDisclaimer,
  pricingFaqs,
  pricingTiers,
  uiUxDesignRates,
  type UiUxServiceRate,
} from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  EASE_PREMIUM,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const UI_UX_ICON_MAP: Record<
  UiUxServiceRate["icon"],
  React.ComponentType<{ className?: string }>
> = {
  layout: LayoutTemplate,
  globe: Globe,
  dashboard: LayoutDashboard,
  smartphone: Smartphone,
};

export function selectPlanAndScroll(detail: {
  service: string;
  label?: string;
}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("stacknova:select-plan", { detail }));
  const el = document.getElementById("contact");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function PricingSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="pricing"
      className="relative border-t border-line py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-[#7C2AE8]/8 blur-[130px] dark:bg-[#7C2AE8]/14" />
      <div className="pointer-events-none absolute bottom-12 right-12 h-80 w-80 rounded-full bg-[#E89B2D]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Simple, Transparent{" "}
              <span className="text-gradient-gold">Introductory Pricing</span>
            </>
          }
          description="Approachable starting plans crafted for individuals, startups, and growing businesses—backed by premium design, clean engineering, and clear timelines."
          align="center"
        />

        {/* 3 Main Pricing Cards */}
        <StaggerGrid className="mt-16 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier) => {
            const isPopular = Boolean(tier.highlighted);
            const planLabel = tier.pricePrefix
              ? `${tier.name} (${tier.pricePrefix} ${tier.price})`
              : `${tier.name} (${tier.price})`;

            return (
              <StaggerItem key={tier.id} className="h-full">
                <article
                  className={`group relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300 sm:p-8 ${
                    isPopular
                      ? "border-beam glass-panel-strong shadow-[var(--shadow-card-hover)] lg:-translate-y-2 hover:lg:-translate-y-3"
                      : "glass-panel hover:-translate-y-1.5 hover:border-purple-electric/40"
                  }`}
                >
                  {/* Recommended Badge */}
                  {isPopular && tier.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#E89B2D] via-[#F0B042] to-[#E89B2D] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0B1033] shadow-lg shadow-[#E89B2D]/35">
                      <Sparkles className="h-3 w-3" />
                      <span>{tier.badge}</span>
                    </span>
                  )}

                  {/* Plan Name & Description */}
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-fg">
                      {tier.name}
                    </h3>
                    <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-text-secondary">
                      {tier.description}
                    </p>
                  </div>

                  {/* Prominent Price Block */}
                  <div className="mt-6 border-y border-line py-5">
                    <div className="min-h-[1rem]">
                      {tier.pricePrefix ? (
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-purple-electric">
                          {tier.pricePrefix}
                        </p>
                      ) : (
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                          Starting estimate
                        </p>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 font-display text-4xl font-bold tracking-[-0.035em] sm:text-[44px] ${
                        isPopular ? "text-gradient-gold" : "text-fg"
                      }`}
                    >
                      {tier.price}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-slate-muted/80 px-3 py-1 font-mono text-[11px] text-text-secondary">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      <span>Timeline: {tier.timeline}</span>
                    </div>
                  </div>

                  {/* Included Features */}
                  <ul className="mt-6 space-y-3 text-sm text-text-secondary">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPopular
                              ? "bg-gold/15 text-gold"
                              : "bg-purple-electric/12 text-purple-electric"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Aligned Bottom CTA */}
                  <div className="mt-auto pt-8">
                    <button
                      type="button"
                      onClick={() =>
                        selectPlanAndScroll({
                          service: tier.prefillService,
                          label: planLabel,
                        })
                      }
                      className={`group/btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        isPopular
                          ? "bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] text-white shadow-lg shadow-[#7C2AE8]/30 hover:shadow-[#7C2AE8]/45 hover:brightness-110"
                          : "border border-line-strong bg-slate-muted text-fg hover:border-purple-electric/60 hover:bg-slate-elevated"
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Pricing Disclaimer */}
        <Reveal delay={0.08} className="mx-auto mt-10 max-w-4xl">
          <div className="flex items-start gap-3 rounded-2xl border border-line bg-slate-muted/65 px-5 py-4 text-xs leading-relaxed text-text-secondary sm:items-center sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold sm:mt-0" />
            <p>{pricingDisclaimer}</p>
          </div>
        </Reveal>

        {/* Additional UI/UX Design Services Section */}
        <Reveal delay={0.12} className="mt-20">
          <div className="border-beam glass-panel overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="badge-gold inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <Palette className="h-3.5 w-3.5" />
                  <span>Design Add-Ons</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl">
                  Additional UI/UX Design Services
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Need standalone design before development? Pick a package below to start a quick inquiry.
                </p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                Figma Deliverables
              </span>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {uiUxDesignRates.map((item) => {
                const Icon = UI_UX_ICON_MAP[item.icon];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      selectPlanAndScroll({
                        service: item.prefillService,
                        label: `${item.title} (${item.price})`,
                      })
                    }
                    className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-slate-muted/70 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-electric/50 hover:bg-slate-elevated"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-electric/25 bg-purple-electric/10 text-purple-electric transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h4 className="mt-4 font-display text-base font-semibold leading-snug text-fg">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <span className="font-display text-xl font-bold text-gradient-gold">
                        {item.price}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted transition-colors group-hover:text-purple-electric">
                        <span>Select</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact Pricing FAQ */}
        <Reveal delay={0.16} className="mx-auto mt-16 max-w-3xl">
          <h3 className="text-center font-display text-xl font-semibold text-fg sm:text-2xl">
            Common Pricing Questions
          </h3>
          <div className="mt-6 space-y-3">
            {pricingFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-panel overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-fg sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-line px-6 py-4 text-sm leading-relaxed text-text-secondary">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
