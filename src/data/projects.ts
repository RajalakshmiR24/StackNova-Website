export type ProjectCategory =
  | "All"
  | "Web Development"
  | "UI/UX Design"
  | "AI Solutions"
  | "Full Stack Applications";

export type ProjectVisualKey =
  | "nova-commerce"
  | "pulse-ops"
  | "aura-mobile"
  | "synth-copilot"
  | "vertex-studio"
  | "chain-vault";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  label: "Sample Concept";
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architectureHighlights: string[];
  deliverables: string[];
  techStack: string[];
  visualKey: ProjectVisualKey;
  accent: "purple" | "blue" | "gold";
  demoStatus: string;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "AI Solutions",
  "Full Stack Applications",
];

/**
 * NOTE: All entries below are clearly labelled Sample Concepts created to
 * demonstrate StackNova's capabilities and visual presentation. Replace them
 * with real client engagements as your portfolio grows. No real clients,
 * testimonials, or fabricated results are claimed.
 */
export const projects: ProjectItem[] = [
  {
    slug: "nova-cloud-flagship",
    title: "NovaCloud Flagship Site",
    subtitle: "B2B Marketing & Product Showcase",
    category: "Web Development",
    label: "Sample Concept",
    shortDescription:
      "Editorial dark-mode corporate website concept designed for clarity, high-speed page loads, and lead capture.",
    overview:
      "A conceptual digital flagship built to illustrate how StackNova structures modern B2B technology websites—balancing bold editorial typography, modular product storytelling, and accessible enquiry pathways.",
    problemStatement:
      "Many technical brands struggle to translate complex infrastructure offerings into a clear, trustworthy narrative that encourages first-time visitors to request a consultation.",
    proposedSolution:
      "A structured Next.js landing architecture featuring progressive disclosure of features, clean visual rhythm, crisp metadata for organic discovery, and strategically placed conversion points.",
    architectureHighlights: [
      "Server-rendered Next.js App Router pages for rapid initial paint",
      "Modular section schemas enabling effortless content updates",
      "Accessible navigation, keyboard support, and reduced-motion fallbacks",
      "Structured SEO metadata, Open Graph cards, and XML sitemap",
    ],
    deliverables: [
      "Visual Direction & Layout System",
      "Responsive Marketing Pages",
      "Contact & Lead Capture Flow",
      "Technical SEO Foundation",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    visualKey: "nova-commerce",
    accent: "purple",
    demoStatus: "Interactive concept preview — live URL configurable when deployed.",
  },
  {
    slug: "pulse-operations-hub",
    title: "PulseOps Workspace",
    subtitle: "Full-Stack Operations Console",
    category: "Full Stack Applications",
    label: "Sample Concept",
    shortDescription:
      "Modular SaaS web application concept for managing workflows, structured records, and role-based team views.",
    overview:
      "A reference architecture demonstrating how StackNova designs and builds custom full-stack web applications with clean API boundaries, responsive data views, and maintainable backend services.",
    problemStatement:
      "Growing teams frequently rely on fragmented spreadsheets and disconnected tools, resulting in duplicated effort and limited operational visibility.",
    proposedSolution:
      "A unified React and Next.js workspace paired with a typed REST API, PostgreSQL relational modeling, and clear status workflows designed for daily usability.",
    architectureHighlights: [
      "Role-aware API routes with strict input validation schemas",
      "Normalized PostgreSQL data layer designed for clean scaling",
      "Responsive data panels with clear loading and empty states",
      "Containerized build setup ready for AWS deployment",
    ],
    deliverables: [
      "Application Architecture Blueprint",
      "Frontend Dashboard Interface",
      "REST API & Database Schema",
      "CI/CD Deployment Configuration",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "Docker"],
    visualKey: "pulse-ops",
    accent: "blue",
    demoStatus: "Sample architecture showcase — live demo link can be connected per deployment.",
  },
  {
    slug: "aura-design-system",
    title: "Aura FinTech Mobile UI",
    subtitle: "Design System & Mobile App Prototype",
    category: "UI/UX Design",
    label: "Sample Concept",
    shortDescription:
      "Sleek dark-mode mobile interface and tokenized Figma component kit built for visual consistency.",
    overview:
      "A sample UI/UX exploration showing our approach to visual hierarchy, mobile-first ergonomics, component tokens, and developer-ready Figma handoff documentation.",
    problemStatement:
      "Without a coherent design system, digital products accumulate inconsistent patterns that slow down development and erode user confidence.",
    proposedSolution:
      "A unified token palette, accessible contrast standards, modular card primitives, and interactive mobile flows that translate cleanly from Figma into React or mobile code.",
    architectureHighlights: [
      "Color, spacing, elevation, and typographic token hierarchy",
      "High-contrast dark interface tuned for readability",
      "Reusable mobile navigation and bottom-sheet patterns",
      "Interactive prototype specs aligned with frontend components",
    ],
    deliverables: [
      "Information Architecture & Wireframes",
      "Mobile App UI Screens",
      "Interactive Figma Prototype",
      "Developer Handoff Guidelines",
    ],
    techStack: ["Figma", "Design Systems", "UI/UX", "Prototyping"],
    visualKey: "aura-mobile",
    accent: "gold",
    demoStatus: "Sample UI/UX concept — Figma prototype link configurable when published.",
  },
  {
    slug: "synth-ai-copilot",
    title: "SynthAssist AI Portal",
    subtitle: "Intelligent Knowledge & Support Assistant",
    category: "AI Solutions",
    label: "Sample Concept",
    shortDescription:
      "Conversational AI workspace concept connecting structured documentation with guided workflow automation.",
    overview:
      "A conceptual AI application illustrating how StackNova crafts calm, trustworthy LLM interfaces—prioritizing transparent source context, structured prompts, and reliable backend orchestration.",
    problemStatement:
      "Businesses adopting generative AI often struggle with generic chat boxes that lack brand polish, structured context, or clear integration into real operational flows.",
    proposedSolution:
      "A tailored FastAPI + Next.js assistant interface with clean prompt templates, document retrieval pipelines, and graceful fallback handling when confidence is low.",
    architectureHighlights: [
      "Streaming response UI with clear state and error handling",
      "Python FastAPI orchestration service for LLM integrations",
      "Modular connector layer for knowledge bases and webhooks",
      "Guardrail validation and structured output formatting",
    ],
    deliverables: [
      "AI Workflow Architecture",
      "Conversational Web Interface",
      "Backend Orchestration API",
      "Integration Documentation",
    ],
    techStack: ["Python", "FastAPI", "LLMs", "Next.js", "TypeScript"],
    visualKey: "synth-copilot",
    accent: "purple",
    demoStatus: "Sample AI concept — backend endpoint intentionally decoupled until configured.",
  },
  {
    slug: "vertex-studio-web",
    title: "Vertex Creative Portfolio",
    subtitle: "Editorial Brand & Portfolio Platform",
    category: "Web Development",
    label: "Sample Concept",
    shortDescription:
      "Minimalist creative studio web experience crafted with balanced whitespace, crisp grids, and tactile motion.",
    overview:
      "A sample web design and development concept created for creative directors, architects, and boutique studios needing a distinctive showcase without heavy visual clutter.",
    problemStatement:
      "Generic portfolio templates flatten brand personality and bury storytelling inside repetitive card layouts.",
    proposedSolution:
      "An editorial grid system paired with restrained scroll choreography, bespoke case-study templates, and fast asset delivery.",
    architectureHighlights: [
      "Custom editorial typography pairing with strict vertical rhythm",
      "Zero-bloat motion primitives respecting reduced-motion preferences",
      "Reusable case study route templates via dynamic static generation",
      "Fast responsive navigation across mobile and ultrawide screens",
    ],
    deliverables: [
      "Editorial Grid & Art Direction",
      "Dynamic Project Templates",
      "Motion Choreography",
      "Responsive QA & Launch Prep",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    visualKey: "vertex-studio",
    accent: "gold",
    demoStatus: "Sample portfolio concept — ready to adapt for live showcase projects.",
  },
  {
    slug: "chain-vault-interface",
    title: "Meridian Web3 Portal",
    subtitle: "Wallet-Ready Full Stack & Blockchain UI",
    category: "Full Stack Applications",
    label: "Sample Concept",
    shortDescription:
      "Transparent Web3 application interface concept emphasizing clear transaction states and dependable architecture.",
    overview:
      "A concept exploring how blockchain integrations can feel approachable and refined—combining crisp dark UI design with clear verification feedback and modular backend indexing.",
    problemStatement:
      "Web3 interfaces frequently overwhelm everyday users with technical jargon and unclear transaction feedback.",
    proposedSolution:
      "A human-readable interface layer designed around step-by-step confirmation states, clean network status indicators, and structured activity logs.",
    architectureHighlights: [
      "Clear wallet interaction UX with explicit confirmation states",
      "Decoupled contract adapter layer for maintainability",
      "Structured API indexing concepts for responsive history views",
      "Strict environment separation between testnet and production",
    ],
    deliverables: [
      "Web3 UX Flow Design",
      "Interactive Portal Frontend",
      "Smart Contract Integration Layer",
      "Deployment Readiness Checklist",
    ],
    techStack: ["React", "TypeScript", "Web3", "Blockchain", "AWS"],
    visualKey: "chain-vault",
    accent: "blue",
    demoStatus: "Sample Web3 concept — no live blockchain transactions executed in preview.",
  },
];

