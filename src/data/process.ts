export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
  highlights: string[];
  icon: "cpu" | "smartphone" | "gauge" | "network" | "code" | "handshake";
  span: "wide" | "normal";
}

export const whyChooseItems: WhyChooseItem[] = [
  {
    index: "01",
    title: "Modern Technology Stack",
    description:
      "We build with proven, future-ready frameworks—Next.js, React, TypeScript, Python, Node.js, and AWS—so your product stays fast, maintainable, and easy to evolve.",
    highlights: [
      "Next.js App Router & React",
      "Typed APIs with Node.js & Python",
      "Cloud-ready AWS deployments",
    ],
    icon: "cpu",
    span: "wide",
  },
  {
    index: "02",
    title: "Responsive & Mobile-First Design",
    description:
      "Every layout is crafted and tested across phones, tablets, laptops, and large monitors for a seamless experience wherever visitors arrive.",
    highlights: [
      "Fluid mobile-to-desktop grids",
      "Touch-friendly navigation & CTAs",
      "Consistent typography scaling",
    ],
    icon: "smartphone",
    span: "normal",
  },
  {
    index: "03",
    title: "Performance-Focused Development",
    description:
      "Lean bundles, optimized assets, semantic HTML, and thoughtful rendering strategies keep load times snappy and experiences fluid.",
    highlights: [
      "Server-rendered fast initial paint",
      "Optimized images & web fonts",
      "Accessible, semantic markup",
    ],
    icon: "gauge",
    span: "normal",
  },
  {
    index: "04",
    title: "Scalable Architecture",
    description:
      "Clean separation of concerns, modular components, and flexible API design allow your platform to grow smoothly alongside your business goals.",
    highlights: [
      "Reusable component systems",
      "Modular data & service layers",
      "Structured API boundaries",
    ],
    icon: "network",
    span: "wide",
  },
  {
    index: "05",
    title: "Clean and Maintainable Code",
    description:
      "Strict TypeScript typing, readable conventions, and documented structures make handoff and future enhancements effortless for any engineering team.",
    highlights: [
      "Strict TypeScript safety",
      "Clear folder & naming standards",
      "Clean source code handover",
    ],
    icon: "code",
    span: "normal",
  },
  {
    index: "06",
    title: "Client-Focused Approach",
    description:
      "Direct communication, transparent milestones, and practical recommendations ensure every design and technical decision aligns with your vision.",
    highlights: [
      "Clear milestone walkthroughs",
      "Practical scope guidance",
      "Dedicated launch support",
    ],
    icon: "handshake",
    span: "normal",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  output: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    tagline: "Understand client requirements.",
    description:
      "We dive into your goals, target audience, core challenges, and functional requirements to establish a crystal-clear shared direction.",
    output: "Project Brief & Scope Alignment",
  },
  {
    number: "02",
    title: "Strategize",
    tagline: "Plan the solution.",
    description:
      "We map out user journeys, site architecture, technology stack selection, and milestone timelines tailored to your budget and roadmap.",
    output: "Technical Architecture & Roadmap",
  },
  {
    number: "03",
    title: "Design",
    tagline: "Create beautiful UI/UX.",
    description:
      "We craft wireframes, visual design systems, and interactive Figma prototypes that reflect your brand identity and prioritize usability.",
    output: "High-Fidelity Prototypes & Design Kit",
  },
  {
    number: "04",
    title: "Develop",
    tagline: "Build the application.",
    description:
      "We engineer clean frontend interfaces, reliable backend APIs, integrations, and responsive interactions using modern engineering standards.",
    output: "Working Staging Application",
  },
  {
    number: "05",
    title: "Deliver",
    tagline: "Test, launch and support.",
    description:
      "We verify responsiveness, accessibility, performance, and deployment pipelines before launching smoothly—with optional ongoing support.",
    output: "Production Launch & Handoff",
  },
];

