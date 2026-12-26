"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Rocket,
  Terminal,
} from "lucide-react";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

const CAPABILITY_LAYERS = [
  {
    label: "Web & Full Stack",
    meta: "Next.js · Node · Python",
    icon: Globe,
    dot: "bg-purple-electric",
  },
  {
    label: "UI/UX Systems",
    meta: "Figma · Design Tokens",
    icon: Palette,
    dot: "bg-gold",
  },
  {
    label: "AI & Automation",
    meta: "LLMs · Smart Workflows",
    icon: Cpu,
    dot: "bg-blue-royal",
  },
  {
    label: "Cloud & Web3",
    meta: "AWS · Docker · CI/CD",
    icon: Layers,
    dot: "bg-purple-electric",
  },
];

export function HeroSection() {
  const visualRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Adaptive architectural grid & logo-derived ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-36 left-1/4 h-[520px] w-[520px] rounded-full bg-[#7C2AE8]/14 blur-[130px] animate-pulse-glow dark:bg-[#7C2AE8]/24" />
      <div className="pointer-events-none absolute bottom-0 right-1/6 h-[460px] w-[460px] rounded-full bg-[#345CFF]/12 blur-[130px] animate-pulse-glow dark:bg-[#345CFF]/20" />
      <div className="pointer-events-none absolute top-1/3 right-12 h-[260px] w-[260px] rounded-full bg-[#E89B2D]/14 blur-[100px] dark:bg-[#F0B042]/12" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-slate-dark/70 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_#E89B2D]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
              We Build. We Innovate. We Elevate.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE_PREMIUM }}
            className="mt-7 font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.038em] text-fg"
          >
            Your Vision.
            <br />
            <span className="text-gradient-brand">Our Technology.</span>
            <br />
            Infinite{" "}
            <span className="text-gradient-gold">Possibilities.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_PREMIUM }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            We design, develop, and deliver powerful digital experiences that
            help businesses move forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_PREMIUM }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(124,42,232,0.34)] transition-all duration-300 hover:shadow-[0_16px_42px_rgba(124,42,232,0.48)] hover:brightness-110 sm:text-base"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-slate-dark/80 px-7 py-3.5 text-sm font-semibold text-fg backdrop-blur-md transition-all duration-300 hover:border-purple-electric/50 hover:bg-slate-elevated sm:text-base"
            >
              <span>Explore Our Work</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EASE_PREMIUM }}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted"
          >
            <span>Websites</span>
            <span className="hidden h-1.5 w-1.5 rounded-full bg-gold/80 sm:inline-block" />
            <span>Full Stack Apps</span>
            <span className="hidden h-1.5 w-1.5 rounded-full bg-purple-electric/80 sm:inline-block" />
            <span>UI/UX</span>
            <span className="hidden h-1.5 w-1.5 rounded-full bg-blue-royal/80 sm:inline-block" />
            <span>AI &amp; Cloud</span>
          </motion.div>
        </div>

        {/* Right interactive 3D Tech & Product Showcase */}
        <motion.div
          ref={visualRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.16, ease: EASE_PREMIUM }}
          className="relative flex min-h-[400px] items-center justify-center sm:min-h-[470px] lg:col-span-6"
          style={{ perspective: 1200 }}
        >
          {/* Ambient glow halo echoing rocket gold & purple ribbon */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#7C2AE8]/24 via-[#345CFF]/14 to-[#E89B2D]/22 blur-3xl sm:h-96 sm:w-96" />

          {/* Orbital SVG rings */}
          <svg
            viewBox="0 0 460 460"
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]"
          >
            <defs>
              <linearGradient id="hero-orbit-tech" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C2AE8" stopOpacity="0.58" />
                <stop offset="50%" stopColor="#E89B2D" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#345CFF" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <ellipse
              cx="230"
              cy="230"
              rx="212"
              ry="92"
              fill="none"
              stroke="url(#hero-orbit-tech)"
              strokeWidth="1.15"
              transform="rotate(-22 230 230)"
            />
            <ellipse
              cx="230"
              cy="230"
              rx="186"
              ry="112"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 8"
              transform="rotate(26 230 230)"
              className="text-fg/14"
            />
            <circle cx="408" cy="156" r="4.5" fill="#E89B2D" />
            <circle cx="52" cy="296" r="3.5" fill="#7C2AE8" />
            <circle cx="330" cy="340" r="3" fill="#345CFF" />
          </svg>

          {/* 3D Tilt Layered Digital Product Console */}
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-full max-w-[490px]"
          >
            {/* Primary Frosted Browser / Product Architecture Window */}
            <div className="border-beam glass-panel-strong relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Top window chrome */}
              <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-electric/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-royal/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-line bg-slate-muted/80 px-3 py-1 font-mono text-[10px] text-text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>product-architecture</span>
                </div>
                <Code2 className="h-4 w-4 text-text-muted" />
              </div>

              {/* Console body */}
              <div className="p-5 sm:p-6">
                {/* Abstract Growth / Performance Curve Card */}
                <div className="relative overflow-hidden rounded-2xl border border-line bg-slate-muted/80 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                        System Velocity
                      </span>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="h-2.5 w-20 rounded-full bg-fg/80" />
                        <span className="h-2.5 w-8 rounded-full bg-gold/75" />
                      </div>
                    </div>
                    <span className="badge-gold inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium">
                      <Rocket className="h-3 w-3" />
                      <span>Ready</span>
                    </span>
                  </div>

                  {/* Glowing vector wave graphic */}
                  <svg
                    viewBox="0 0 360 92"
                    className="mt-4 h-20 w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="hc-wave-stroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#7C2AE8" />
                        <stop offset="52%" stopColor="#345CFF" />
                        <stop offset="100%" stopColor="#F0B042" />
                      </linearGradient>
                      <linearGradient id="hc-wave-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7C2AE8" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#7C2AE8" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="22" x2="360" y2="22" stroke="currentColor" strokeDasharray="4 6" className="text-fg/8" />
                    <line x1="0" y1="54" x2="360" y2="54" stroke="currentColor" strokeDasharray="4 6" className="text-fg/8" />
                    <path
                      d="M0 76 C 48 70, 68 46, 114 52 C 160 58, 192 26, 238 30 C 280 34, 308 14, 360 10 L 360 92 L 0 92 Z"
                      fill="url(#hc-wave-fill)"
                    />
                    <path
                      d="M0 76 C 48 70, 68 46, 114 52 C 160 58, 192 26, 238 30 C 280 34, 308 14, 360 10"
                      fill="none"
                      stroke="url(#hc-wave-stroke)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle cx="238" cy="30" r="4.5" fill="#7C2AE8" stroke="#FFFFFF" strokeWidth="1.5" />
                    <circle cx="348" cy="11" r="5" fill="#F0B042" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Live-style Capability Stack Grid */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CAPABILITY_LAYERS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl border border-line bg-slate-dark/90 p-3 transition-colors hover:border-purple-electric/45"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-slate-muted text-purple-electric">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 truncate font-display text-xs font-semibold text-fg">
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.dot}`}
                            />
                            <span>{item.label}</span>
                          </p>
                          <p className="truncate font-mono text-[10px] text-text-muted">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Floating Code Snippet Card (top-left depth layer) */}
            <div
              style={{ transform: "translateZ(42px)" }}
              className="animate-float-slow glass-panel-strong absolute -left-4 -top-7 hidden rounded-xl px-4 py-2.5 shadow-xl sm:block lg:-left-8"
            >
              <div className="flex items-center gap-2 border-b border-line pb-1.5 font-mono text-[10px] text-text-muted">
                <Terminal className="h-3 w-3 text-purple-electric" />
                <span>stack.config.ts</span>
              </div>
              <pre className="mt-1.5 font-mono text-[11px] leading-snug text-text-secondary">
                <span className="text-purple-electric">const</span>{" "}
                <span className="font-medium text-fg">delivery</span> ={" "}
                <span className="text-gold">&quot;scalable&quot;</span>;
              </pre>
            </div>

            {/* Floating Status Pill (bottom-right depth layer) */}
            <div
              style={{ transform: "translateZ(48px)" }}
              className="animate-float-slow-alt glass-panel-strong absolute -bottom-6 -right-2 hidden rounded-xl px-4 py-2.5 shadow-xl sm:block lg:-right-5"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Idea → Design → Launch</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: EASE_PREMIUM }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition-colors hover:text-fg sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
