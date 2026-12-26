"use client";

import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/data/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative border-t border-line py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 rounded-full bg-[#E89B2D]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              A Clear Five-Step Path from{" "}
              <span className="text-gradient-gold">Idea to Launch</span>
            </>
          }
          description="Structured collaboration that removes guesswork—so you always know what is being crafted, why it matters, and what ships next."
          align="center"
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-purple-electric/45 to-transparent lg:block"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: EASE_PREMIUM,
                }}
                className="group relative flex flex-col"
              >
                <div className="relative z-10 flex items-center gap-3 lg:flex-col lg:items-start">
                  <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-line-strong bg-slate-dark font-mono text-lg font-semibold shadow-[var(--shadow-card)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-purple-electric/60">
                    <span className="text-gradient-gold">{step.number}</span>
                  </div>
                </div>

                <div className="glass-panel mt-5 flex flex-1 flex-col rounded-2xl p-5 transition-all duration-300 group-hover:border-line-strong">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-medium text-purple-electric">
                    {step.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>
                  <div className="mt-auto pt-4">
                    <span className="inline-block rounded-md border border-line bg-slate-muted px-2.5 py-1 font-mono text-[10px] text-text-muted">
                      Output: {step.output}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
