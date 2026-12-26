export type ServiceIconKey =
  | "globe"
  | "layers"
  | "palette"
  | "sparkles"
  | "blocks"
  | "cloud";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconKey;
  accent: "purple" | "blue" | "gold";
  offerings: string[];
  deliverables: string[];
  idealFor: string;
}

export const services: ServiceItem[] = [
  {
    id: "website-development",
    index: "01",
    title: "Website Development",
    shortDescription:
      "Editorial, high-converting websites engineered for speed, clarity, and lasting brand credibility.",
    fullDescription:
      "We craft custom marketing websites, digital flagships, and conversion-focused landing pages tailored to your brand identity—built with modern frameworks, clean semantics, and technical SEO from day one.",
    icon: "globe",
    accent: "purple",
    offerings: [
      "Business Websites",
      "Portfolio Websites",
      "Landing Pages",
      "Corporate Websites",
    ],
    deliverables: [
      "Responsive desktop, tablet & mobile layouts",
      "Technical SEO & Open Graph setup",
      "Accessibility & Core Web Vitals optimization",
      "Easy-to-update modular content structure",
    ],
    idealFor: "Startups, founders, agencies, and growing businesses establishing a premium web presence.",
  },
  {
    id: "full-stack-development",
    index: "02",
    title: "Full Stack Development",
    shortDescription:
      "Robust, scalable custom web applications engineered end-to-end from interface to database.",
    fullDescription:
      "From interactive SaaS platforms to internal operations portals, we architect reliable full-stack systems using React, Next.js, Node.js, and Python backed by clean APIs and structured data models.",
    icon: "layers",
    accent: "blue",
    offerings: [
      "Custom Web Applications",
      "React & Next.js Applications",
      "Node.js / Python Backend",
      "REST API Development",
    ],
    deliverables: [
      "Type-safe frontend & API architecture",
      "Authentication, roles & validation workflows",
      "Relational & NoSQL database schema design",
      "Maintainable, documented codebase",
    ],
    idealFor: "Product teams and entrepreneurs turning complex ideas into production-ready web software.",
  },
  {
    id: "ui-ux-design",
    index: "03",
    title: "UI/UX Design",
    shortDescription:
      "Human-centered interfaces and cohesive design systems crafted to delight users and drive action.",
    fullDescription:
      "Every pixel serves a strategic purpose. We combine clear information architecture, interactive Figma prototypes, and refined visual craft to make complex digital products feel intuitive and effortless.",
    icon: "palette",
    accent: "gold",
    offerings: [
      "Website UI Design",
      "Mobile App UI Design",
      "Figma Prototypes",
      "User Experience Optimization",
    ],
    deliverables: [
      "User flows, wireframes & layout hierarchy",
      "Interactive high-fidelity Figma prototypes",
      "Reusable color, type & component systems",
      "Conversion & usability audit recommendations",
    ],
    idealFor: "Brands seeking a distinctive visual identity and smoother, higher-converting user journeys.",
  },
  {
    id: "ai-solutions",
    index: "04",
    title: "AI Solutions",
    shortDescription:
      "Practical AI integrations, intelligent assistants, and automation tailored to real workflows.",
    fullDescription:
      "We help businesses adopt modern AI thoughtfully—building custom LLM-powered applications, conversational assistants, and automated pipelines that integrate seamlessly with your existing tools and data.",
    icon: "sparkles",
    accent: "purple",
    offerings: [
      "AI Chatbot Development",
      "AI Integration",
      "Intelligent Automation",
      "Custom AI Applications",
    ],
    deliverables: [
      "Prompt & workflow orchestration architecture",
      "Knowledge-grounded assistant interfaces",
      "API integration with business systems",
      "Safety guardrails & evaluation checkpoints",
    ],
    idealFor: "Forward-thinking teams ready to streamline repetitive processes and build intelligent products.",
  },
  {
    id: "blockchain-solutions",
    index: "05",
    title: "Blockchain Solutions",
    shortDescription:
      "Modern Web3 application interfaces, wallet flows, and dependable smart contract integration.",
    fullDescription:
      "Whether you are launching a decentralized application or connecting Web3 capabilities into a web platform, we focus on clear UX, resilient integration patterns, and transparent technical execution.",
    icon: "blocks",
    accent: "gold",
    offerings: [
      "Blockchain Integration",
      "Web3 Applications",
      "Smart Contract Integration",
    ],
    deliverables: [
      "Wallet connection & transaction state UX",
      "Frontend-to-contract integration layers",
      "Read/write indexing & verification views",
      "Security-conscious client interaction patterns",
    ],
    idealFor: "Web3 founders and businesses exploring transparent, verifiable digital workflows.",
  },
  {
    id: "cloud-deployment",
    index: "06",
    title: "Cloud & Deployment",
    shortDescription:
      "Reliable hosting setups, automated CI/CD pipelines, and performance tuning for peace of mind.",
    fullDescription:
      "Great software deserves dependable infrastructure. We configure cloud hosting, containerized workflows, automated deployments, and runtime performance enhancements so your product ships smoothly.",
    icon: "cloud",
    accent: "blue",
    offerings: [
      "AWS Deployment",
      "Website Hosting Setup",
      "CI/CD Pipelines",
      "Performance Optimization",
    ],
    deliverables: [
      "Environment & domain DNS configuration",
      "Automated GitHub Actions CI/CD workflows",
      "Dockerized reproducible builds",
      "Caching, bundle & asset optimization",
    ],
    idealFor: "Teams preparing to launch confidently or modernize manual deployment processes.",
  },
];

