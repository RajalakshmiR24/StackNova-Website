import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Instagram, Mail } from "lucide-react";
import { StackNovaLogo } from "@/components/ui/StackNovaLogo";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-footer-bg">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-electric/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/#home" aria-label="StackNova home">
              <StackNovaLogo size="md" showTagline />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
              {siteConfig.shortDescription}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackNova on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-slate-dark px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-purple-electric/50 hover:text-fg"
              >
                <Instagram className="h-3.5 w-3.5 text-purple-electric" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
              <a
                href={siteConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackNova website"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-slate-dark px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-blue-royal/50 hover:text-fg"
              >
                <Globe className="h-3.5 w-3.5 text-blue-royal" />
                <span>{siteConfig.domain}</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-sm font-semibold tracking-wide text-fg">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="transition-colors hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#process"
                  className="transition-colors hover:text-fg"
                >
                  Our Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-fg">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="transition-colors hover:text-fg"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact quick card */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-fg">
              Start a Project
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Ready to discuss a new website, app, or AI integration?
            </p>
            <Link
              href="/#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-purple-electric"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="mt-4 flex items-center gap-2 text-xs text-text-muted">
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{siteConfig.contact.email}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-fg"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-fg"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
