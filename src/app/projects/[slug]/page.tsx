import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.label}`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article className="relative overflow-hidden pt-28 pb-24 lg:pt-36">
      <div className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-[#7C2AE8]/12 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Our Work</span>
        </Link>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge-gold rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              {project.label}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-purple-electric">
              {project.category}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-text-secondary">{project.subtitle}</p>
        </div>

        <div className="badge-gold mt-8 flex items-start gap-3 rounded-2xl p-4 text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            This is a clearly labelled <strong>sample concept</strong> created to
            illustrate StackNova&apos;s architecture, UI/UX standards, and delivery
            process. No real client identities, testimonials, or fabricated
            business metrics are represented.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-line-strong shadow-2xl">
          <ProjectVisual visualKey={project.visualKey} title={project.title} />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.overview}
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-purple-electric">
              Design Challenge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.problemStatement}
            </p>
          </div>
        </div>

        <div className="glass-panel mt-8 rounded-2xl p-7 sm:p-9">
          <h2 className="font-display text-2xl font-semibold text-fg">
            Conceptual Solution &amp; Architecture
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            {project.proposedSolution}
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg">
                Architecture Highlights
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-electric" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg">
                Typical Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
              Stack Used in Concept
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line-strong bg-slate-muted px-3.5 py-1.5 font-mono text-xs text-fg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-line-strong bg-gradient-to-r from-[#7C2AE8]/10 via-slate-dark to-[#E89B2D]/12 p-8 text-center sm:p-10">
          <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
            Want to build a custom solution like this?
          </h2>
          <p className="mt-2 text-sm text-text-secondary sm:text-base">
            Let&apos;s tailor the architecture, visual design, and features around
            your exact business goals.
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7C2AE8]/30 transition-all hover:brightness-110"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-xl font-semibold text-fg">
            More Sample Concepts
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-line bg-slate-dark shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-purple-electric/50"
              >
                <ProjectVisual visualKey={item.visualKey} title={item.title} />
                <div className="p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    {item.category} · {item.label}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-fg group-hover:text-purple-electric">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
