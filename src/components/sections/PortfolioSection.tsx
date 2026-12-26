"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, Info, X } from "lucide-react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { EASE_PREMIUM } from "@/components/ui/MotionPrimitives";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    if (previewProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [previewProject]);

  return (
    <section
      id="work"
      className="relative border-t border-line bg-navy-deep/35 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-1/4 top-24 h-80 w-80 rounded-full bg-[#7C2AE8]/8 blur-[120px] dark:bg-[#7C2AE8]/14" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Work"
            title={
              <>
                Featured{" "}
                <span className="text-gradient-brand">Sample Concepts</span>
              </>
            }
            description="Explore clearly labelled concept builds demonstrating our UI/UX standards, architecture patterns, and engineering craft while real client case studies are being onboarded."
          />

          <div className="badge-gold inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>Sample concepts — no fabricated client results</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-line-strong bg-slate-dark text-text-secondary hover:border-purple-electric/50 hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] shadow-lg shadow-[#7C2AE8]/25"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                className="group border-beam flex flex-col overflow-hidden rounded-2xl border border-line bg-slate-dark shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]"
              >
                {/* Dark showcase frame stays intentionally moody & vivid in both themes */}
                <div className="relative overflow-hidden">
                  <ProjectVisual
                    visualKey={project.visualKey}
                    title={project.title}
                  />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#F0B042]/45 bg-[#080B18]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7C96D] backdrop-blur-md">
                      {project.label}
                    </span>
                  </div>
                </div>

                {/* Card Body adapts smoothly to light & dark themes */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-purple-electric">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-slate-muted px-2.5 py-1 font-mono text-[10px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex items-center gap-3 pt-6">
                    <div className="flex w-full items-center gap-3 border-t border-line pt-5">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line-strong bg-slate-muted px-4 py-2 text-xs font-semibold text-fg transition-all hover:border-purple-electric/60"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Live Demo Concept Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A18]/65 p-4 backdrop-blur-md dark:bg-black/80"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close live demo preview"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#080B18]/85 text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectVisual
                visualKey={previewProject.visualKey}
                title={previewProject.title}
              />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge-gold rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em]">
                    {previewProject.label}
                  </span>
                  <span className="font-mono text-[11px] text-text-muted">
                    {previewProject.category}
                  </span>
                </div>
                <h3
                  id="demo-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-fg"
                >
                  {previewProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {previewProject.demoStatus}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${previewProject.slug}`}
                    onClick={() => setPreviewProject(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#contact"
                    onClick={() => setPreviewProject(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg hover:bg-slate-muted"
                  >
                    <span>Build Something Similar</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
