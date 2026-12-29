/**
 * Everything the site says, in one place. The page (src/folio) reads from
 * this file, so the wording is changed here and nowhere else.
 *
 * The facts match the resume in "Resume and Work" (Ajay_Pandey_Resume.pdf).
 */

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export type FigureId = "rag" | "agent";

export interface Project {
  id: string;
  title: string;
  /** One line that says what the thing is. */
  subtitle: string;
  period: string;
  /** Short paragraph, written to be read. */
  summary: string;
  /** What was built, one item per piece of work. */
  points: { label: string; text: string }[];
  stack: string[];
  link?: { label: string; url: string };
  photos?: Photo[];
  figure?: FigureId;
}

export interface MinorProject {
  id: string;
  title: string;
  context: string;
  period?: string;
  text: string;
  stack: string[];
}

export interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  /** "Contract, remote" and the like. */
  note?: string;
  start: string;
  end: string;
  points: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const profile = {
  name: "Ajay Pandey",
  firstName: "Ajay",
  lastName: "Pandey",
  title: "Full-stack developer & AI engineer",
  location: "Ghaziabad, Uttar Pradesh, India",
  locationShort: "Ghaziabad, India",
  email: "pajay7686@gmail.com",
  github: { label: "github.com/ajaypandey21", url: "https://github.com/ajaypandey21" },
  linkedin: {
    label: "linkedin.com/in/ajaypandey21",
    url: "https://www.linkedin.com/in/ajaypandey21/",
  },
  resume: { href: "/Ajay_Resume.pdf", filename: "Ajay_Pandey_Resume.pdf" },
  /** Set to a file in public/photos (for example "/photos/portrait.jpg") to show a portrait. */
  portrait: null as string | null,
  availability: "Available now for full-stack, AI engineering and generative AI roles",
  availabilityShort: "Available now",
  /** The sentence the whole site hangs on. */
  lede: "I build web platforms end to end, and the AI features that now sit on top of them.",
  intro: [
    "For more than two years I have built production web platforms with React, Next.js, Node.js, TypeScript, MongoDB and PostgreSQL: storefronts, checkout and payments, admin systems and HR software. I deploy what I build on AWS and look after it once it is live.",
    "The largest of these is SupplyBase, a UK store for construction supplies, where I built the checkout and Stripe payments, then product search, a procurement module and an AI assistant. Alongside it I have been building the working parts of generative AI myself: a retrieval pipeline with hybrid search, and an agent that calls tools.",
    "I am looking for a full-stack, AI engineering or generative AI role, and I can start immediately.",
  ],
  facts: [
    { label: "Based in", value: "Ghaziabad, Uttar Pradesh" },
    { label: "Experience", value: "2+ years across three teams" },
    {
      label: "Sectors",
      value: "B2B e-commerce, HR technology, enterprise workflow, low-code",
    },
    { label: "Education", value: "MCA, 2024" },
    { label: "Now learning", value: "LangGraph, Model Context Protocol" },
    { label: "Status", value: "Available immediately" },
  ],
} as const;

export const projects: Project[] = [
  {
    id: "supplybase",
    title: "SupplyBase",
    subtitle: "A UK store for construction supplies: checkout, search, procurement and AI",
    period: "2025 – 2026",
    summary:
      "SupplyBase is a UK e-commerce platform for construction supplies. I built the core of the store, integrated its payments on my own, and then added the features that make it easier to buy from and to run: search that forgives typing mistakes, a procurement module for the admin team, and three pieces of applied AI.",
    points: [
      {
        label: "Store and checkout",
        text: "Authentication, the coupon engine, the checkout flow and the admin modules, on Next.js, Node.js, Express, MongoDB and PostgreSQL.",
      },
      {
        label: "Payments",
        text: "Stripe integrated end to end, independently: checkout sessions, webhooks and refunds.",
      },
      {
        label: "AI chat assistant",
        text: "Turns free-text messages and uploaded documents into structured form answers using the Claude API with structured outputs, grounding checks and a rule-based fallback.",
      },
      {
        label: "Technical submittals",
        text: "An LLM workflow that reads manufacturer PDFs and drafts technical submittals.",
      },
      {
        label: "Product search",
        text: "Typo-tolerant search with synonyms and autocomplete across products, brands and categories.",
      },
      {
        label: "AI-driven SEO",
        text: "Automation that writes titles, meta descriptions and keywords for products and brands.",
      },
      {
        label: "Procurement",
        text: "An admin module that turns customer orders into supplier purchase orders, with direct-to-site delivery, supplier price comparison and approval limits.",
      },
      {
        label: "Performance and SEO",
        text: "Technical SEO and performance work that improved Core Web Vitals (LCP, INP, CLS) and organic traffic.",
      },
      {
        label: "Operations",
        text: "Deployed and managed on AWS (EC2, S3) with Nginx, PM2, Linux and CI/CD pipelines.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Stripe",
      "Claude API",
      "Elasticsearch",
      "AWS",
    ],
    link: { label: "supplybase.co.uk", url: "https://supplybase.co.uk" },
    photos: [
      {
        src: "/photos/supplybase-storefront.webp",
        alt: "The SupplyBase home page: a search bar, a category menu and seasonal offers.",
        caption: "The storefront at supplybase.co.uk, December 2026.",
        width: 1800,
        height: 1125,
      },
      {
        src: "/photos/supplybase-search.webp",
        alt: "The SupplyBase search box with the misspelt query “insulaton board” and a list of matching insulation products.",
        caption:
          "Search forgives the typing mistake: “insulaton board” still finds the insulation boards.",
        width: 1500,
        height: 1183,
      },
      {
        src: "/photos/supplybase-submittals.webp",
        alt: "The Tech Sub Generator page on SupplyBase, listing what goes into every technical submittal.",
        caption: "The Tech Sub Generator page, where the submittal workflow is offered to trade customers.",
        width: 1800,
        height: 1125,
      },
      {
        src: "/photos/supplybase-mobile.webp",
        alt: "The SupplyBase home page on a phone.",
        caption: "The same store on a phone.",
        width: 780,
        height: 1688,
      },
    ],
  },
  {
    id: "rag",
    title: "RAG pipeline with hybrid search",
    subtitle: "Retrieval-augmented generation, with the retrieval written from scratch",
    period: "2026",
    summary:
      "A retrieval-augmented generation pipeline in TypeScript, with the hybrid search implemented from scratch. Documents are chunked, embedded and indexed; each question is then answered from passages found two different ways and merged into one ranking.",
    points: [
      {
        label: "Indexing",
        text: "Splits documents into paragraph chunks, generates 768-dimension Gemini embeddings and indexes them in a Qdrant vector database with cosine similarity.",
      },
      {
        label: "Hybrid search",
        text: "Combines semantic vector retrieval with BM25 keyword ranking through Reciprocal Rank Fusion, implemented from scratch.",
      },
      {
        label: "Grounded answers",
        text: "Generates answers from the retrieved passages and cites the source of each.",
      },
    ],
    stack: ["TypeScript", "Gemini embeddings", "Qdrant"],
    link: {
      label: "github.com/ajaypandey21/rag-learning",
      url: "https://github.com/ajaypandey21/rag-learning",
    },
    figure: "rag",
  },
  {
    id: "agent",
    title: "AI agent with tool calling",
    subtitle: "An agent that decides which tool to call, and says where its answer came from",
    period: "2026",
    summary:
      "An AI agent built with LangChain.js and Gemini. It answers questions by calling typed tools and Tavily web search, and cites the sources it used. I also implemented the same tool-calling loop directly on the Gemini API, without the framework.",
    points: [
      {
        label: "Typed tools",
        text: "Each tool declares its input with a Zod schema, so the model can only call it with arguments of the right shape.",
      },
      {
        label: "Web search",
        text: "Current facts come from Tavily web search, and the answer cites the source it relied on.",
      },
      {
        label: "The loop itself",
        text: "The same tool-calling loop implemented a second time directly on the Gemini API.",
      },
    ],
    stack: ["LangChain.js", "Gemini", "Tavily", "Zod"],
    link: {
      label: "github.com/ajaypandey21/agentic-ai",
      url: "https://github.com/ajaypandey21/agentic-ai",
    },
    figure: "agent",
  },
];

/** Earlier and smaller work, listed without a full write-up. */
export const minorProjects: MinorProject[] = [
  {
    id: "form-chaining",
    title: "Form-chaining mailing application",
    context: "Internal tool for an oil company (confidential client, Kuwait)",
    period: "2024 – 2025",
    text: "Multi-step workflows, secure REST APIs and role-based authentication.",
    stack: ["React", "Node.js", "Express"],
  },
  {
    id: "dam",
    title: "Digital asset management system",
    context: "Internal tool for the same client",
    period: "2024 – 2025",
    text: "Stores and organises media assets, with reusable UI components and secure file handling.",
    stack: ["React", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    id: "drapcode",
    title: "Collection Snapshot",
    context: "DrapCode, a low-code platform (LCNC Technologies)",
    period: "2024",
    text: "Backup and restore for NoSQL collections with Redis caching, and a Delete Permission module for role-based deletion of application resources.",
    stack: ["Node.js", "NoSQL", "Redis"],
  },
  {
    id: "lovesgoals",
    title: "LovesGoals",
    context: "Wedding e-invitation platform",
    text: "Multi-step guest invitation forms, admin-configurable event settings and an admin panel that exports guest responses.",
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
  },
];

export const jobs: Job[] = [
  {
    id: "codenia",
    role: "Web Developer",
    company: "Codenia Technologies",
    location: "Noida, Uttar Pradesh",
    start: "Feb 2025",
    end: "Aug 2026",
    points: [
      "Developed SupplyBase, a UK e-commerce platform for construction supplies, using React.js, Next.js, Node.js, Express.js, MongoDB and PostgreSQL; built authentication, the coupon engine, the checkout flow and admin modules.",
      "Independently integrated the Stripe payment gateway end to end: checkout sessions, webhooks and refunds.",
      "Optimized site performance and technical SEO, improving Core Web Vitals (LCP, INP, CLS) and organic traffic.",
      "Deployed and managed applications on AWS (EC2, S3) with Nginx, PM2, Linux and CI/CD pipelines.",
    ],
  },
  {
    id: "kuwait",
    role: "Software Developer",
    company: "Confidential client",
    location: "Ahmadi, Kuwait",
    note: "Contract, remote",
    start: "Sep 2024",
    end: "Jan 2025",
    points: [
      "Built a form-chaining mailing application for internal use at an oil company with React.js, Node.js and Express.js, implementing multi-step workflows, secure REST APIs and role-based authentication.",
      "Developed a digital asset management system for storing and organizing media assets using React.js, Tailwind CSS and Redux Toolkit, with reusable UI components and secure file handling.",
    ],
  },
  {
    id: "lcnc",
    role: "Software Developer Intern",
    company: "LCNC Technologies Pvt. Ltd.",
    location: "Noida, Uttar Pradesh",
    start: "Jan 2024",
    end: "Jul 2024",
    points: [
      "Developed Collection Snapshot on DrapCode for NoSQL database backup and restore with Redis caching.",
      "Implemented a Delete Permission module for secure, role-based deletion of application resources.",
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    id: "ai",
    label: "AI and LLM",
    items: [
      "RAG",
      "LangChain",
      "LLM integration",
      "Embeddings",
      "Vector databases",
      "AI agents",
      "AI chatbots",
      "Prompt engineering",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "Technical SEO",
      "Core Web Vitals",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "JWT",
      "Google OAuth",
      "Stripe payment gateway",
      "System design",
    ],
  },
  {
    id: "data",
    label: "Databases and search",
    items: ["MongoDB", "PostgreSQL", "Redis", "Elasticsearch", "Qdrant"],
  },
  {
    id: "cloud",
    label: "Cloud and DevOps",
    items: ["AWS EC2", "AWS S3", "Docker", "Nginx", "PM2", "Linux", "CI/CD (GitHub Actions)"],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Cursor",
      "Claude Code",
      "Postman",
      "MongoDB Compass",
      "DBeaver",
    ],
  },
  {
    id: "learning",
    label: "Currently learning",
    items: ["LangGraph", "Model Context Protocol (MCP)"],
  },
];

export const education = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    school: "UIMT, affiliated to AKTU",
    place: "Muradnagar, Uttar Pradesh",
    years: "2022 – 2024",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "ITERC, affiliated to CCS University",
    place: "Duhai, Uttar Pradesh",
    years: "2019 – 2022",
  },
] as const;

export const certifications = [
  {
    id: "namaste-node",
    name: "Namaste Node.js",
    issuer: "NamasteDev",
    year: "2025",
    url: "https://namastedev.com/pajay7686/certificates/namaste-node",
  },
] as const;

/** The caption under each diagram (see src/figures). */
export const figureCaptions: Record<FigureId, string> = {
  rag: "How a question is answered: two searches, fused into one ranking.",
  agent: "The tool-calling loop.",
};

/** The page's sections, in reading order. Their ids are the anchors the navigation links to. */
export const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
