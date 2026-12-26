export interface TechItem {
  name: string;
  role: string;
  monogram: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  accent: "purple" | "blue" | "gold";
  items: TechItem[];
}

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Expressive, accessible, and fast interfaces engineered for every viewport.",
    accent: "purple",
    items: [
      { name: "React", role: "Component UI Architecture", monogram: "Re" },
      { name: "Next.js", role: "App Router & SSR Framework", monogram: "Nx" },
      { name: "TypeScript", role: "End-to-End Type Safety", monogram: "TS" },
      { name: "Tailwind CSS", role: "Design Token Styling", monogram: "Tw" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Structured APIs, business logic, and dependable server-side workflows.",
    accent: "blue",
    items: [
      { name: "Node.js", role: "Event-Driven Runtime", monogram: "Nd" },
      { name: "Python", role: "APIs, Data & AI Services", monogram: "Py" },
      { name: "FastAPI", role: "High-Speed Typed APIs", monogram: "FA" },
      { name: "Flask", role: "Lightweight Web Services", monogram: "Fl" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Reliable relational and document persistence tailored to your domain.",
    accent: "gold",
    items: [
      { name: "PostgreSQL", role: "Relational Data Core", monogram: "PG" },
      { name: "MySQL", role: "Structured SQL Storage", monogram: "My" },
      { name: "MongoDB", role: "Flexible Document Store", monogram: "Mg" },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    description: "Reproducible environments, automated pipelines, and scalable infrastructure.",
    accent: "blue",
    items: [
      { name: "AWS", role: "Cloud Hosting & Services", monogram: "AW" },
      { name: "Docker", role: "Containerized Builds", monogram: "Dk" },
      { name: "GitHub Actions", role: "CI/CD Automation", monogram: "GA" },
      { name: "Terraform", role: "Infrastructure as Code", monogram: "Tf" },
    ],
  },
  {
    id: "ai-blockchain",
    label: "AI & Blockchain",
    description: "Emerging intelligence and decentralized capabilities integrated responsibly.",
    accent: "purple",
    items: [
      { name: "LLMs", role: "Conversational & Agentic AI", monogram: "LM" },
      { name: "Machine Learning", role: "Predictive Workflows", monogram: "ML" },
      { name: "Blockchain", role: "Verifiable Integrations", monogram: "BC" },
      { name: "Web3", role: "Wallet & dApp Interfaces", monogram: "W3" },
    ],
  },
];

