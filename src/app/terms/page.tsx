import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.name} (${siteConfig.domain}).`,
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>

      <h1 className="mt-8 font-display text-3xl font-bold tracking-[-0.03em] text-fg sm:text-5xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 font-mono text-xs text-text-muted">
        Template notice — review with qualified counsel before commercial launch.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary sm:text-base">
        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            1. Use of Website
          </h2>
          <p className="mt-2">
            This website showcases {siteConfig.name}&apos;s digital solutions,
            capabilities, and sample concepts. By browsing {siteConfig.domain},
            you agree to use the site lawfully and respectfully.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            2. Sample Concepts
          </h2>
          <p className="mt-2">
            Projects marked as &ldquo;Sample Concept&rdquo; are illustrative
            demonstrations of design and technical capability. They do not
            represent live third-party client endorsements or guaranteed
            outcomes.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            3. Project Engagements
          </h2>
          <p className="mt-2">
            Submitting an inquiry form does not form a binding contract. Scope,
            timelines, pricing, and intellectual property terms are defined in a
            separate written agreement signed by both parties.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            4. Intellectual Property
          </h2>
          <p className="mt-2">
            Unless otherwise stated, the branding, original visual assets,
            layout, and source code presented on this site belong to{" "}
            {siteConfig.name}.
          </p>
        </div>
      </div>
    </section>
  );
}
