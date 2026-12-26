"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { StackNovaLogo } from "@/components/ui/StackNovaLogo";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-line bg-navy-deep/35 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#7C2AE8]/10 blur-[130px] dark:bg-[#7C2AE8]/16" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left creative visual composition featuring official logo */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="border-beam glass-panel-strong relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#7C2AE8]/18 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#E89B2D]/18 blur-3xl" />

              <div className="relative flex flex-col items-center text-center">
                <StackNovaLogo variant="full" size="md" />

                <div className="mt-8 grid w-full grid-cols-2 gap-3 text-left">
                  {[
                    {
                      label: "Web Engineering",
                      color:
                        "border-[#7C2AE8]/25 bg-[#7C2AE8]/10 text-[#5B21B6] dark:text-[#D1B8FF]",
                    },
                    {
                      label: "Product UI/UX",
                      color:
                        "border-[#E89B2D]/35 bg-[#E89B2D]/12 text-[#9D5D09] dark:text-[#F7C96D]",
                    },
                    {
                      label: "AI Automation",
                      color:
                        "border-[#345CFF]/25 bg-[#345CFF]/10 text-[#2544D6] dark:text-[#9CB4FF]",
                    },
                    {
                      label: "Cloud & Web3",
                      color:
                        "border-line-strong bg-slate-muted text-fg",
                    },
                  ].map((pill) => (
                    <div
                      key={pill.label}
                      className={`rounded-xl border px-3.5 py-3 font-mono text-[11px] font-medium ${pill.color}`}
                    >
                      {pill.label}
                    </div>
                  ))}
                </div>

                <div className="mt-6 w-full rounded-2xl border border-line bg-slate-muted/85 p-5 text-left">
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span className="font-mono uppercase tracking-[0.16em] text-gold">
                      Studio Ethos
                    </span>
                    <Sparkles className="h-4 w-4 text-gold" />
                  </div>
                  <p className="mt-3 font-display text-base font-medium leading-snug text-fg sm:text-lg">
                    Thoughtful design meets reliable, modern code—crafted for
                    businesses ready to launch and stand out online.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right narrative column */}
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="About StackNova"
            title={
              <>
                Technology Meets{" "}
                <span className="text-gradient-brand">Creativity.</span>
              </>
            }
            description="StackNova is a digital solutions studio focused on building modern websites, intelligent applications, and scalable digital experiences."
          />

          <Reveal delay={0.12}>
            <p className="mt-6 text-sm leading-relaxed text-text-secondary sm:text-base">
              Born from a belief that great software should feel as refined as
              it performs, StackNova partners with startups, entrepreneurs, and
              growing businesses to turn ambitious concepts into clear,
              dependable digital products. Instead of bloated templates or
              short-term fixes, we focus on clean architecture, intentional UI,
              and technology choices that support long-term momentum.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.18}>
              <div className="glass-panel h-full rounded-2xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C2AE8]/25 bg-[#7C2AE8]/10 text-[#6D28D9] dark:text-[#C09EFF]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-fg">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  To empower founders and businesses with purposeful,
                  high-performing digital products that clarify their message,
                  elevate trust, and accelerate real progress.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="glass-panel h-full rounded-2xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E89B2D]/30 bg-[#E89B2D]/12 text-[#B8690C] dark:text-[#F7C96D]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-fg">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  To be the creative technology partner teams trust when they
                  want modern web craftsmanship, intelligent automation, and
                  dependable engineering under one roof.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7C2AE8]/25 transition-all hover:brightness-110"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-fg"
            >
              <span>View Sample Concepts</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
