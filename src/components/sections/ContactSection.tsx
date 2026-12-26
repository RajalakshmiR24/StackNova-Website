"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface FormState {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};

const BUDGET_OPTIONS = [
  "Under $1,500",
  "$1,500 – $3,500",
  "$3,500 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
  "Not sure yet",
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [selectedPlanLabel, setSelectedPlanLabel] = useState<string | null>(null);

  useEffect(() => {
    const onSelectPlan = (event: Event) => {
      const custom = event as CustomEvent<{
        service?: string;
        budget?: string;
        label?: string;
      }>;
      const { service, budget, label } = custom.detail || {};
      setForm((prev) => ({
        ...prev,
        service: service || prev.service,
        budget: budget || prev.budget,
        description:
          prev.description.trim().length > 0
            ? prev.description
            : label
            ? `Hi StackNova! I'm interested in the ${label} option. Here are a few details about my project: `
            : prev.description,
      }));
      if (label) setSelectedPlanLabel(label);
      setErrors((prev) => ({
        ...prev,
        service: undefined,
        description: undefined,
      }));
    };

    window.addEventListener("stacknova:select-plan", onSelectPlan);
    return () =>
      window.removeEventListener("stacknova:select-plan", onSelectPlan);
  }, []);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.service) {
      next.service = "Please select a service.";
    }
    if (form.description.trim().length < 15) {
      next.description = "Please share at least a brief description (15+ characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data?.message ||
            "Something went wrong while submitting your inquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Thank you! Your project inquiry has been validated and received."
      );
      setForm(INITIAL_FORM);
      setSelectedPlanLabel(null);
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to reach the submission endpoint right now. Please check your connection or message us directly."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-input-bg px-4 py-3 text-sm text-fg placeholder:text-text-muted transition-colors focus:border-purple-electric focus:outline-none";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-navy-deep/40 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#7C2AE8]/10 blur-[130px] dark:bg-[#7C2AE8]/16" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#E89B2D]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Have an Idea? Let&apos;s Build Something{" "}
                  <span className="text-gradient-gold">Amazing.</span>
                </>
              }
              description="Tell us about your website, web app, UI/UX redesign, or AI initiative. We will review your brief and follow up with clear next steps."
            />

            <Reveal delay={0.14} className="mt-10 space-y-4">
              <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C2AE8]/25 bg-[#7C2AE8]/10 text-[#6D28D9] dark:text-[#C09EFF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Email {siteConfig.contact.emailIsPlaceholder ? "(Placeholder)" : ""}
                  </p>
                  <p className="mt-1 truncate font-display text-base font-semibold text-fg">
                    {siteConfig.contact.email}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    Update inside{" "}
                    <code className="font-mono text-gold">src/data/site.ts</code>{" "}
                    before launch.
                  </p>
                </div>
              </div>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex items-start gap-4 rounded-2xl p-5 transition-all hover:border-purple-electric/50"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#345CFF]/25 bg-[#345CFF]/10 text-[#2544D6] dark:text-[#8AA6FF]">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Instagram
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-fg transition-colors group-hover:text-purple-electric">
                    {siteConfig.instagramHandle}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    Connect with StackNova on Instagram.
                  </p>
                </div>
              </a>

              <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E89B2D]/30 bg-[#E89B2D]/12 text-[#B8690C] dark:text-[#F7C96D]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    WhatsApp (Placeholder)
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-fg">
                    {siteConfig.contact.whatsappLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    Configurable business WhatsApp link.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="mt-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-600/25 bg-emerald-500/[0.08] px-4 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{siteConfig.contact.availabilityLabel}</span>
              </div>
            </Reveal>
          </div>

          {/* Right form column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border-beam glass-panel-strong rounded-3xl p-6 shadow-2xl sm:p-9"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => handleChange("website", e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {selectedPlanLabel && (
                <div className="badge-gold mb-5 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium">
                  <span>
                    Pre-filled from pricing: <strong>{selectedPlanLabel}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPlanLabel(null)}
                    className="underline opacity-80 transition-opacity hover:opacity-100"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Full Name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Your name"
                    className={`${inputBase} ${
                      errors.fullName ? "border-rose-500" : "border-line-strong"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-300">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Email Address <span className="text-gold">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    className={`${inputBase} ${
                      errors.email ? "border-rose-500" : "border-line-strong"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Company / Business Name
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={form.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    placeholder="Optional"
                    className={`${inputBase} border-line-strong`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Service Required <span className="text-gold">*</span>
                  </label>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) => handleChange("service", e.target.value)}
                    className={`${inputBase} ${
                      errors.service ? "border-rose-500" : "border-line-strong"
                    }`}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Multiple / Custom Solution">
                      Multiple / Custom Solution
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-300">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="budget"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Project Budget
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => handleChange("budget", e.target.value)}
                    className={`${inputBase} border-line-strong`}
                  >
                    <option value="">Select an estimated range (optional)</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-2 block text-xs font-medium text-text-secondary"
                  >
                    Project Description <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={5}
                    required
                    value={form.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Share your goals, key features, timeline, or any reference links..."
                    className={`${inputBase} resize-none ${
                      errors.description ? "border-rose-500" : "border-line-strong"
                    }`}
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-rose-500 dark:text-rose-300">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:border-emerald-400/35 dark:text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <p>{feedback}</p>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:border-rose-400/35 dark:text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500 dark:text-rose-400" />
                  <p>{feedback}</p>
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-text-muted">
                  Ready to connect SMTP, Resend, or your preferred CRM webhook.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C2AE8] to-[#345CFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7C2AE8]/30 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
