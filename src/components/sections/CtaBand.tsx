"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function CtaBand() {
  return (
    <section className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="border-beam relative overflow-hidden rounded-3xl border border-line-strong bg-gradient-to-br from-[#F3EEFF] via-white to-[#FFF6E6] px-6 py-14 text-center shadow-[var(--shadow-card)] dark:from-[#161438] dark:via-[#0E1328] dark:to-[#181224] sm:px-12 lg:py-20">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#7C2AE8]/20 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#E89B2D]/20 blur-[110px]" />
            <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45" />

            <div className="relative mx-auto max-w-2xl">
              <div className="badge-gold inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                <Rocket className="h-3.5 w-3.5" />
                <span>Start Your Next Chapter</span>
              </div>

              <h2 className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl lg:text-5xl">
                Turn Your Next Digital Idea Into a{" "}
                <span className="text-gradient-gold">Standout Product</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                Book a free consultation to discuss your goals, explore the
                right technology approach, and receive a tailored project quote.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(124,42,232,0.34)] transition-all hover:brightness-110 sm:text-base"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-slate-dark px-7 py-3.5 text-sm font-semibold text-fg transition-all hover:border-purple-electric/50 sm:text-base"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
