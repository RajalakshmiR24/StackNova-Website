export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  price: string;
  pricePrefix?: string;
  timeline: string;
  highlighted?: boolean;
  ctaLabel: string;
  prefillService: string;
  features: string[];
}

export interface UiUxServiceRate {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: "layout" | "globe" | "dashboard" | "smartphone";
  prefillService: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export const pricingDisclaimer =
  "All prices are starting estimates. Final pricing depends on project requirements, features and complexity. Domain, hosting, third-party subscriptions and ongoing maintenance are charged separately unless included in the proposal.";

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description:
      "Perfect for individuals, freelancers and small businesses starting their online journey.",
    price: "₹5,999",
    timeline: "5–7 Working Days",
    ctaLabel: "Get Started",
    prefillService: "Website Development",
    features: [
      "Single-page landing website",
      "Modern responsive design",
      "Contact form integration",
      "WhatsApp integration",
      "Basic SEO optimization",
      "Deployment assistance",
      "Source code handover",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "MOST POPULAR",
    description:
      "Complete digital presence for growing businesses and startups.",
    price: "₹14,999",
    timeline: "2–3 Weeks",
    highlighted: true,
    ctaLabel: "Choose Growth",
    prefillService: "Full Stack Development",
    features: [
      "Up to 5 website pages",
      "Custom UI/UX design",
      "Full Stack development",
      "Database integration (if required)",
      "API integrations",
      "Contact forms and validations",
      "SEO optimization",
      "Deployment and source code handover",
    ],
  },
  {
    id: "scale-ai",
    name: "Scale & AI",
    description:
      "Advanced digital products and intelligent business solutions.",
    pricePrefix: "Starting from",
    price: "₹39,999",
    timeline: "Based on project scope",
    ctaLabel: "Discuss Your Project",
    prefillService: "AI Solutions",
    features: [
      "Custom web applications",
      "AI chatbot integration",
      "Admin dashboards",
      "Authentication and authorization",
      "Database architecture",
      "API development and integrations",
      "Cloud deployment",
      "Scalable application architecture",
      "Technical documentation",
    ],
  },
];

export const uiUxDesignRates: UiUxServiceRate[] = [
  {
    id: "landing-page-design",
    title: "Landing Page Design",
    description: "Conversion-focused editorial layout crafted in Figma.",
    price: "₹2,999",
    icon: "layout",
    prefillService: "UI/UX Design",
  },
  {
    id: "website-ui-ux",
    title: "Website UI/UX Design (up to 5 pages)",
    description: "Consistent design system, hierarchy & responsive screens.",
    price: "₹6,999",
    icon: "globe",
    prefillService: "UI/UX Design",
  },
  {
    id: "dashboard-ui",
    title: "Dashboard UI Design",
    description: "Clean data visualization layouts & modular workspace UI.",
    price: "₹9,999",
    icon: "dashboard",
    prefillService: "UI/UX Design",
  },
  {
    id: "mobile-app-ui",
    title: "Mobile App UI Design",
    description: "Modern mobile-first screens, navigation & flows.",
    price: "₹7,999",
    icon: "smartphone",
    prefillService: "UI/UX Design",
  },
];

export const pricingFaqs: PricingFaqItem[] = [
  {
    question: "How is my final project price calculated?",
    answer:
      "After a short discovery chat, we map out exact pages, features, API/AI integrations, design depth, and target timeline—then share a clear itemized proposal with zero hidden fees.",
  },
  {
    question: "Do you offer milestone-based payments?",
    answer:
      "Yes. Projects are typically structured around clear milestones (kickoff deposit, design/staging approval, and final launch handoff) so both sides stay aligned throughout.",
  },
  {
    question: "Are domain, hosting, and third-party subscriptions included?",
    answer:
      "Domain, hosting, third-party subscriptions, and ongoing maintenance are charged separately unless explicitly included in your proposal, so you retain full ownership of your accounts.",
  },
];
