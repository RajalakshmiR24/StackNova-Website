import React from "react";
import type { ProjectVisualKey } from "@/data/projects";

interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  title: string;
  className?: string;
}

/**
 * Bespoke art-directed vector & layered CSS UI mockups crafted specifically
 * for StackNova's Sample Concept portfolio cards and case studies.
 * Zero external stock assets, razor-sharp at every DPI, instant loading.
 */
export function ProjectVisual({
  visualKey,
  title,
  className = "",
}: ProjectVisualProps) {
  return (
    <div
      role="img"
      aria-label={`${title} conceptual interface preview`}
      className={`relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E1F] ${className}`}
    >
      {/* Ambient base lighting */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45" />

      {visualKey === "nova-commerce" && (
        <>
          <div className="absolute -left-10 -top-12 h-48 w-48 rounded-full bg-purple-electric/35 blur-3xl" />
          <div className="absolute -bottom-12 right-0 h-44 w-44 rounded-full bg-blue-royal/30 blur-3xl" />
          {/* Browser window frame */}
          <div className="absolute inset-x-6 top-6 bottom-0 rounded-t-xl border border-white/15 bg-[#0E1428]/95 shadow-2xl shadow-black/50 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
            <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-gold/60" />
              </div>
              <div className="h-2.5 w-28 rounded-full bg-white/10" />
              <div className="h-2 w-6 rounded-full bg-purple-electric/45" />
            </div>
            <div className="grid grid-cols-12 gap-3 p-4">
              <div className="col-span-7 space-y-2.5 pt-2">
                <div className="h-2 w-16 rounded-full bg-gold/75" />
                <div className="h-4 w-full rounded bg-white/85" />
                <div className="h-4 w-4/5 rounded bg-gradient-to-r from-purple-electric via-blue-royal to-purple-electric/40" />
                <div className="mt-3 space-y-1.5">
                  <div className="h-2 w-11/12 rounded bg-white/20" />
                  <div className="h-2 w-3/4 rounded bg-white/15" />
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-6 w-20 rounded-md bg-gradient-to-r from-purple-electric to-blue-royal" />
                  <div className="h-6 w-16 rounded-md border border-white/15 bg-white/5" />
                </div>
              </div>
              <div className="col-span-5 flex items-center justify-center">
                <div className="relative h-28 w-full overflow-hidden rounded-lg border border-white/12 bg-gradient-to-br from-purple-electric/25 via-[#131A33] to-blue-royal/25 p-3">
                  <div className="h-full w-full rounded-md border border-white/10 bg-[#0A0E1F]/70 p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="h-2 w-8 rounded bg-white/40" />
                      <span className="h-2 w-2 rounded-full bg-gold" />
                    </div>
                    <svg viewBox="0 0 100 44" className="mt-3 h-12 w-full">
                      <path
                        d="M0 36 C 18 32, 26 16, 42 20 C 58 24, 66 8, 84 12 L 100 6"
                        fill="none"
                        stroke="url(#nc-line)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="nc-line" x1="0" y1="0" x2="100" y2="0">
                          <stop offset="0%" stopColor="#7957FF" />
                          <stop offset="65%" stopColor="#345CFF" />
                          <stop offset="100%" stopColor="#D6AD55" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {visualKey === "pulse-ops" && (
        <>
          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-blue-royal/35 blur-3xl" />
          <div className="absolute bottom-0 left-8 h-40 w-40 rounded-full bg-purple-electric/25 blur-3xl" />
          <div className="absolute inset-5 flex overflow-hidden rounded-xl border border-white/15 bg-[#0D1326]/95 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
            {/* Sidebar */}
            <div className="flex w-14 flex-col items-center gap-3 border-r border-white/8 bg-[#090D1B] py-4">
              <span className="h-5 w-5 rounded-md bg-gradient-to-br from-purple-electric to-blue-royal" />
              <span className="h-1.5 w-6 rounded bg-white/30" />
              <span className="h-1.5 w-6 rounded bg-white/12" />
              <span className="h-1.5 w-6 rounded bg-white/12" />
              <span className="mt-auto h-4 w-4 rounded-full border border-gold/50 bg-gold/15" />
            </div>
            {/* Main area */}
            <div className="flex-1 p-4">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded bg-white/75" />
                <div className="flex gap-1.5">
                  <span className="h-4 w-10 rounded bg-white/8" />
                  <span className="h-4 w-12 rounded bg-blue-royal/50" />
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {[
                  "from-blue-royal/30 to-transparent border-blue-royal/30",
                  "from-purple-electric/30 to-transparent border-purple-electric/30",
                  "from-gold/25 to-transparent border-gold/30",
                ].map((cls, i) => (
                  <div
                    key={i}
                    className={`rounded-lg border bg-gradient-to-b p-2.5 ${cls}`}
                  >
                    <div className="h-1.5 w-8 rounded bg-white/35" />
                    <div className="mt-2 h-3 w-12 rounded bg-white/80" />
                  </div>
                ))}
              </div>
              <div className="mt-3.5 rounded-lg border border-white/8 bg-white/[0.03] p-3">
                <div className="flex items-end justify-between gap-2 h-16">
                  {[38, 62, 48, 78, 56, 88, 68, 94, 72].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-t-sm ${
                        i === 7
                          ? "bg-gradient-to-t from-gold/50 to-gold"
                          : i % 2 === 0
                          ? "bg-gradient-to-t from-purple-electric/45 to-purple-electric"
                          : "bg-gradient-to-t from-blue-royal/45 to-blue-royal"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {visualKey === "aura-mobile" && (
        <>
          <div className="absolute left-1/4 top-0 h-44 w-44 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute right-1/4 bottom-0 h-44 w-44 rounded-full bg-purple-electric/30 blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center gap-5 px-6">
            {/* Left phone */}
            <div className="h-[84%] w-32 -rotate-6 rounded-[22px] border border-white/20 bg-[#0D1224] p-2 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:-rotate-3">
              <div className="h-full w-full rounded-[16px] border border-white/8 bg-gradient-to-b from-[#161E3A] to-[#090D1B] p-2.5">
                <div className="mx-auto h-1.5 w-10 rounded-full bg-white/15" />
                <div className="mt-4 h-16 rounded-xl bg-gradient-to-br from-gold/30 via-purple-electric/30 to-blue-royal/30 p-2.5 border border-white/15">
                  <div className="h-1.5 w-8 rounded bg-gold" />
                  <div className="mt-2 h-2.5 w-16 rounded bg-white/85" />
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-7 rounded-lg bg-white/6 border border-white/8" />
                  <div className="h-7 rounded-lg bg-white/6 border border-white/8" />
                </div>
              </div>
            </div>
            {/* Right phone */}
            <div className="h-[88%] w-34 rotate-6 translate-y-2 rounded-[22px] border border-purple-electric/35 bg-[#0D1224] p-2 shadow-2xl shadow-purple-electric/15 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-3">
              <div className="h-full w-full rounded-[16px] border border-white/10 bg-gradient-to-b from-[#171B36] to-[#090D1B] p-2.5">
                <div className="mx-auto h-1.5 w-10 rounded-full bg-white/20" />
                <div className="mt-4 flex items-center justify-between">
                  <span className="h-6 w-6 rounded-full bg-gradient-to-tr from-purple-electric to-blue-royal" />
                  <span className="h-2 w-10 rounded bg-white/25" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-1.5">
                  <div className="h-12 rounded-lg border border-purple-electric/30 bg-purple-electric/15" />
                  <div className="h-12 rounded-lg border border-blue-royal/30 bg-blue-royal/15" />
                  <div className="col-span-2 h-11 rounded-lg border border-gold/25 bg-gold/10" />
                </div>
                <div className="mt-3 h-5 w-full rounded-full bg-gradient-to-r from-purple-electric to-blue-royal" />
              </div>
            </div>
          </div>
        </>
      )}

      {visualKey === "synth-copilot" && (
        <>
          <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-electric/35 blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Orbital AI node graphic */}
            <svg viewBox="0 0 360 220" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
              <defs>
                <radialGradient id="ai-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#9D83FF" />
                  <stop offset="55%" stopColor="#7957FF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#345CFF" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ai-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7957FF" />
                  <stop offset="50%" stopColor="#D6AD55" />
                  <stop offset="100%" stopColor="#345CFF" />
                </linearGradient>
              </defs>
              <circle cx="180" cy="110" r="82" fill="url(#ai-core)" opacity="0.5" />
              <ellipse cx="180" cy="110" rx="112" ry="38" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" transform="rotate(-14 180 110)" />
              <ellipse cx="180" cy="110" rx="92" ry="54" fill="none" stroke="url(#ai-ring)" strokeWidth="1.2" opacity="0.65" transform="rotate(22 180 110)" />
              <ellipse cx="180" cy="110" rx="64" ry="64" fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 5" />
              {/* Center prism */}
              <polygon points="180,74 212,92 212,128 180,146 148,128 148,92" fill="rgba(17,22,41,0.88)" stroke="url(#ai-ring)" strokeWidth="1.6" />
              <polygon points="180,88 198,98 198,122 180,132 162,122 162,98" fill="rgba(121,87,255,0.28)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
              <circle cx="180" cy="110" r="5" fill="#D6AD55" />
              {/* Connected nodes */}
              <g stroke="rgba(121,87,255,0.4)" strokeWidth="1">
                <line x1="148" y1="92" x2="78" y2="62" />
                <line x1="212" y1="92" x2="286" y2="68" />
                <line x1="212" y1="128" x2="278" y2="162" />
                <line x1="148" y1="128" x2="86" y2="158" />
              </g>
              <circle cx="78" cy="62" r="5.5" fill="#7957FF" stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="286" cy="68" r="5.5" fill="#345CFF" stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="278" cy="162" r="5" fill="#D6AD55" stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="86" cy="158" r="5" fill="#7957FF" stroke="#FFFFFF" strokeWidth="1.2" />
              {/* Floating prompt cards */}
              <rect x="24" y="28" width="76" height="22" rx="6" fill="rgba(17,22,41,0.85)" stroke="rgba(255,255,255,0.14)" />
              <rect x="33" y="37" width="42" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
              <rect x="256" y="176" width="82" height="22" rx="6" fill="rgba(17,22,41,0.85)" stroke="rgba(214,173,85,0.35)" />
              <rect x="266" y="185" width="48" height="4" rx="2" fill="#D6AD55" />
            </svg>
          </div>
        </>
      )}

      {visualKey === "vertex-studio" && (
        <>
          <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-gold/22 blur-3xl" />
          <div className="absolute -left-8 bottom-0 h-44 w-44 rounded-full bg-purple-electric/25 blur-3xl" />
          <div className="absolute inset-6 rounded-xl border border-white/12 bg-[#0E1325]/90 p-4 shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
              <span className="h-2 w-14 rounded bg-white/75" />
              <div className="flex gap-2">
                <span className="h-1.5 w-6 rounded bg-white/25" />
                <span className="h-1.5 w-6 rounded bg-white/25" />
                <span className="h-1.5 w-6 rounded bg-gold/75" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-12 gap-3 h-[70%]">
              <div className="col-span-5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-white/85" />
                  <div className="h-3.5 w-4/5 rounded bg-gradient-to-r from-gold to-gold-soft/40" />
                </div>
                <div className="h-12 rounded-lg border border-white/10 bg-white/[0.04]" />
              </div>
              <div className="col-span-7 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-purple-electric/30 bg-gradient-to-br from-purple-electric/30 to-transparent" />
                <div className="rounded-lg border border-gold/30 bg-gradient-to-br from-gold/25 to-transparent" />
                <div className="col-span-2 rounded-lg border border-blue-royal/30 bg-gradient-to-r from-blue-royal/30 via-purple-electric/15 to-transparent" />
              </div>
            </div>
          </div>
        </>
      )}

      {visualKey === "chain-vault" && (
        <>
          <div className="absolute left-8 top-4 h-44 w-44 rounded-full bg-blue-royal/35 blur-3xl" />
          <div className="absolute right-8 bottom-0 h-44 w-44 rounded-full bg-purple-electric/30 blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 360 220" className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
              <defs>
                <linearGradient id="cv-edge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#345CFF" />
                  <stop offset="50%" stopColor="#7957FF" />
                  <stop offset="100%" stopColor="#D6AD55" />
                </linearGradient>
              </defs>
              {/* Connecting ledger lines */}
              <path d="M88 110 L146 72 L214 72 L272 110 L214 148 L146 148 Z" fill="none" stroke="url(#cv-edge)" strokeWidth="1.4" opacity="0.7" />
              <line x1="146" y1="72" x2="214" y2="148" stroke="rgba(255,255,255,0.12)" />
              <line x1="214" y1="72" x2="146" y2="148" stroke="rgba(255,255,255,0.12)" />
              {/* Isometric blocks */}
              {[
                { cx: 88, cy: 110, fill: "#345CFF" },
                { cx: 180, cy: 110, fill: "#7957FF" },
                { cx: 272, cy: 110, fill: "#D6AD55" },
              ].map((b, i) => (
                <g key={i} transform={`translate(${b.cx - 22}, ${b.cy - 24})`}>
                  <polygon points="22,0 44,12 22,24 0,12" fill={b.fill} fillOpacity="0.6" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
                  <polygon points="0,12 22,24 22,48 0,36" fill="rgba(17,22,41,0.9)" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
                  <polygon points="44,12 22,24 22,48 44,36" fill="rgba(10,14,31,0.95)" stroke="rgba(255,255,255,0.16)" strokeWidth="0.9" />
                </g>
              ))}
              {/* Top & bottom anchor nodes */}
              <circle cx="146" cy="72" r="5" fill="#7957FF" stroke="#fff" strokeWidth="1.2" />
              <circle cx="214" cy="72" r="5" fill="#345CFF" stroke="#fff" strokeWidth="1.2" />
              <circle cx="146" cy="148" r="5" fill="#345CFF" stroke="#fff" strokeWidth="1.2" />
              <circle cx="214" cy="148" r="5" fill="#D6AD55" stroke="#fff" strokeWidth="1.2" />
            </svg>
          </div>
        </>
      )}

      {/* Subtle bottom vignette for seamless card integration */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0D1224] to-transparent" />
    </div>
  );
}

