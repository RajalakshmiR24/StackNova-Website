import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} (${siteConfig.domain}).`,
};

export default function PrivacyPolicyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-3 font-mono text-xs text-text-muted">
        Template notice — review and tailor to your jurisdiction before publishing.
      </p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary sm:text-base">
        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit an inquiry through {siteConfig.name}, we collect the
            information you voluntarily provide, including your name, email
            address, optional company name, selected service, estimated budget,
            and project description.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            2. How We Use Information
          </h2>
          <p className="mt-2">
            Submitted information is used strictly to respond to your project
            inquiry, prepare consultations or proposals, and communicate about
            potential engagements. We do not sell or rent personal information
            to third parties.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            3. Data Protection &amp; Retention
          </h2>
          <p className="mt-2">
            We apply reasonable technical and organizational safeguards to
            protect contact submissions. Configure your production email or CRM
            integration carefully to comply with applicable data protection
            regulations.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold text-fg">
            4. Contact
          </h2>
          <p className="mt-2">
            For privacy questions or data deletion requests, reach out via our
            contact section or the active contact email configured for{" "}
            {siteConfig.domain} ({siteConfig.contact.email}).
          </p>
        </div>
      </div>
    </section>
  );
}
