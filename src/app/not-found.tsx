import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#7C2AE8]/16 blur-[120px]" />

      <div className="relative max-w-lg text-center">
        <div className="badge-gold mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.26em] text-gold">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-fg sm:text-5xl">
          Page Not <span className="text-gradient-brand">Found</span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
          The page you&apos;re looking for may have moved or no longer exists.
          Head back to StackNova to explore our services and sample work.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-slate-dark px-6 py-3 text-sm font-semibold text-fg transition-all hover:border-purple-electric/50"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
