<div align="center">
  <img src="public/images/stacknova-logo-dark.png" alt="StackNova Logo" width="240" />

  <h1>StackNova — Digital Solutions Agency Website</h1>
  <p><strong>We Build. We Innovate. We Elevate.</strong></p>

  <p>
    A modern, responsive agency website built with <strong>Next.js 15</strong>, <strong>React 19</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS v4</strong>, and <strong>Framer Motion</strong>.
  </p>

  <p>
    <a href="https://stacknova.live"><strong>Website</strong></a> ·
    <a href="https://www.instagram.com/stacknova.live/"><strong>Instagram (@stacknova.live)</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.3-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer_Motion-12.6-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  </p>
</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Contact API Reference](#contact-api-reference)
- [Pre-Launch Customization Checklist](#pre-launch-customization-checklist)
- [Deployment](#deployment)
- [Contact & Social](#contact--social)

---

## Overview

**StackNova** is a digital solutions studio helping startups, entrepreneurs, and businesses transform ideas into modern websites, intelligent applications, and scalable digital products.

This repository contains the official marketing and portfolio website, structured around modular data files (`src/data/*`) and reusable section components (`src/components/sections/*`) so copy, services, pricing, and case studies can be updated cleanly without touching layout code.

---

## Features

- **Dark & Light Theme Support:** Defaults to dark mode with a persistent Sun/Moon toggle stored in `localStorage` (`stacknova-theme`) and an inline no-flash hydration script. Light/dark logo and mark variants swap automatically.
- **Complete Agency Landing Flow:** Composes Hero, Services, Why Choose Us, Portfolio, Process, Pricing, About, Tech Stack, CTA Band, and Contact sections.
- **Interactive Portfolio & Case Studies:** Filterable concept showcase (`All`, `Web Development`, `UI/UX Design`, `AI Solutions`, `Full Stack Applications`) with dedicated `/projects/[slug]` case study pages.
- **Transparent Pricing & UI/UX Rates:** Tiered development packages (`Starter`, `Growth`, `Scale & AI`), standalone UI/UX design rates, and pricing FAQs with service prefill support for the contact form.
- **Motion & Interactive Polish:** Powered by Framer Motion with reusable motion primitives, a custom interactive cursor (`NovaCursor`), animated backdrop (`RocketBackdrop`), and reduced-motion support.
- **Validated Contact API:** Server-side inquiry endpoint (`POST /api/contact`) with field sanitization, validation, silent honeypot spam protection, and optional webhook forwarding.
- **SEO & Resilience Built In:** Metadata & Open Graph configuration, dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, custom `not-found.tsx`, and `loading.tsx`.
- **Legal Pages:** Ready-to-customize `/privacy-policy` and `/terms` routes.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) `^15.3.0` (App Router) |
| UI Library | [React](https://react.dev/) `^19.1.0` |
| Language | [TypeScript](https://www.typescriptlang.org/) `^5.8.0` |
| Styling | [Tailwind CSS](https://tailwindcss.com/) `^4.1.0` (`@tailwindcss/postcss`) |
| Animation | [Framer Motion](https://www.framer.com/motion/) `^12.6.0` |
| Icons | [Lucide React](https://lucide.dev/) `^0.511.0` |
| Typography | Google Fonts — `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` |

---

## Getting Started

### Prerequisites

- **Node.js** `18.18+` (recommended: Node.js 20 LTS or newer)
- **npm** (included with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/RajalakshmiR24/StackNova-Website.git
   cd StackNova-Website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional):**
   Create a `.env.local` file in the project root to enable contact form webhook forwarding:
   ```env
   CONTACT_WEBHOOK_URL=https://your-webhook-endpoint.example.com
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `CONTACT_WEBHOOK_URL` | Optional | HTTP endpoint that receives validated JSON payloads from `POST /api/contact`. If omitted, the route validates inquiries and returns a confirmation message noting that delivery is not yet connected. |

> **Note:** Never commit `.env` or `.env.local` files. They are already ignored in `.gitignore`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server on port `3000`. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the compiled production server (requires `npm run build` first). |
| `npm run lint` | Runs Next.js ESLint checks across the codebase. |

---

## Project Structure

```text
StackNova-Website/
├── public/
│   └── images/                      # Light/dark logo & mark variants
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts         # Validated contact inquiry API (POST)
│   │   ├── privacy-policy/
│   │   │   └── page.tsx             # Privacy policy page
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Dynamic case study pages
│   │   ├── terms/
│   │   │   └── page.tsx             # Terms & conditions page
│   │   ├── globals.css              # Global Tailwind & theme tokens
│   │   ├── icon.png                 # App favicon / icon
│   │   ├── layout.tsx               # Root layout, fonts, metadata, providers
│   │   ├── loading.tsx              # Loading fallback UI
│   │   ├── not-found.tsx            # Custom 404 page
│   │   ├── opengraph-image.tsx      # Dynamic Open Graph preview image
│   │   ├── page.tsx                 # Main landing page
│   │   ├── robots.ts                # robots.txt route
│   │   └── sitemap.ts               # XML sitemap route
│   ├── components/
│   │   ├── layout/                  # Navbar, Footer
│   │   ├── sections/                # Hero, Services, WhyChoose, Portfolio, Process,
│   │   │                            # Pricing, About, TechStack, CtaBand, Contact
│   │   └── ui/                      # MotionPrimitives, MotionProvider, NovaCursor,
│   │                                # ProjectVisual, RocketBackdrop, SectionHeading,
│   │                                # StackNovaLogo, ThemeProvider, ThemeToggle
│   └── data/
│       ├── pricing.ts               # Tiers, UI/UX rates, disclaimer & FAQs
│       ├── process.ts               # Delivery workflow steps
│       ├── projects.ts              # Portfolio items (currently Sample Concepts)
│       ├── services.ts              # Service offerings & deliverables
│       ├── site.ts                  # Brand identity, navigation, contact & SEO keywords
│       └── techStack.ts             # Technologies showcased on the site
├── next.config.ts                   # Next.js configuration (AVIF/WebP image formats)
├── postcss.config.mjs               # PostCSS / Tailwind CSS v4 plugin config
└── tsconfig.json                    # TypeScript configuration (`@/*` -> `./src/*`)
```

---

## Contact API Reference

### `POST /api/contact`

Validates and optionally forwards project inquiry submissions.

#### Request Body (JSON)

```json
{
  "fullName": "Alex Rivera",
  "email": "alex@example.com",
  "company": "Acme Studio",
  "service": "Full Stack Development",
  "budget": "₹14,999",
  "description": "Looking to build a modern marketing site and custom web portal.",
  "website": ""
}
```

#### Validation Rules

- `fullName` — required, minimum 2 characters (max 120)
- `email` — required, valid email format (max 180)
- `company` — optional (max 140)
- `service` — required (max 120)
- `budget` — optional (max 80)
- `description` — required, minimum 15 characters (max 3000)
- `website` — honeypot field; non-empty submissions return `200 OK` silently without forwarding

#### Responses

| Status | Description |
| --- | --- |
| `200 OK` | Inquiry validated (and forwarded if `CONTACT_WEBHOOK_URL` is configured). |
| `400 Bad Request` | Missing/invalid required fields or malformed JSON payload. |
| `502 Bad Gateway` | Validation succeeded, but forwarding to `CONTACT_WEBHOOK_URL` failed. |

---

## Pre-Launch Customization Checklist

1. **Update contact details:** Edit `src/data/site.ts` to replace the placeholder email (`hello@stacknova.live`) and WhatsApp number/link (`https://wa.me/<number>`) with active business details.
2. **Connect inquiry delivery:** Set `CONTACT_WEBHOOK_URL` in your hosting environment (or integrate an email provider such as Resend or Nodemailer in `src/app/api/contact/route.ts`).
3. **Replace sample concepts:** Portfolio entries in `src/data/projects.ts` are intentionally labelled **Sample Concept** with no fabricated clients or metrics. Update them with real projects, live URLs, and screenshots as engagements ship.
4. **Review pricing & offerings:** Verify estimates and timelines in `src/data/pricing.ts` and `src/data/services.ts` before publishing.
5. **Update legal pages:** Tailor `src/app/privacy-policy/page.tsx` and `src/app/terms/page.tsx` to your operating jurisdiction.
6. **Verify domain & image config:** Confirm `siteConfig.url` in `src/data/site.ts` matches your live production domain so canonical links, Open Graph metadata, `robots.ts`, and `sitemap.ts` resolve accurately.

---

## Deployment

### Deploy on Vercel (Recommended)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add `CONTACT_WEBHOOK_URL` under **Project Settings → Environment Variables** (optional).
4. Click **Deploy** — Vercel automatically detects Next.js and runs `npm run build`.

### Self-Host with Node.js

```bash
npm install
npm run build
npm run start
```

Set `CONTACT_WEBHOOK_URL` in your server environment if you are forwarding contact form submissions.

---

## Contact & Social

- **Website:** [https://stacknova.live](https://stacknova.live)
- **Instagram:** [@stacknova.live](https://www.instagram.com/stacknova.live/)

---

<p align="center">
  © StackNova. All rights reserved.
</p>
