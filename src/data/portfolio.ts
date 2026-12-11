import {
  Activity,
  Atom,
  Bot,
  Braces,
  Bug,
  Crosshair,
  Database,
  FileCode2,
  Gauge,
  GitBranch,
  Hexagon,
  Layers,
  MonitorSmartphone,
  Palette,
  PenTool,
  Plug,
  Presentation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Triangle,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const identity = {
  name: "Billyammm",
  fullName: "Billy Joe V. Almiro",
  credly: "https://www.credly.com/users/billy-joe-almiro",
  igns: ["fwydrice", "billyummy"],
  github: "https://github.com/Billyammm",
  repo: "https://github.com/Billyammm/billyammm-portfolio",
  liveUrl: "https://billyammm-portfolio.vercel.app",
  email: "almirobillyjoev@gmail.com",
  phone: "+63 945 692 1515",
  // Discord has no username-based profile URL, so the site copies this handle on click.
  discord: "fwydrice_",
  // Built from cv/cv.html (see README).
  cvUrl: "/cv.pdf",
  // Path to the hero photo in /public; set to null to show the drawn illustration instead.
  avatar: "/profile.png" as string | null,
};

export const heroRoles = [
  "Full-Stack Web & Mobile Developer",
  "Flutter & Next.js Engineer",
  "Front-End & UI/UX Developer",
  "Backend & Database Engineer",
];

export type Pillar = { title: string; body: string; icon: LucideIcon };

export const about: { bio: string; pillars: Pillar[] } = {
  bio: "I'm Billy Joe V. Almiro, a full-stack web and mobile developer known online as Billyammm. I design and build production-ready applications end to end: Flutter apps for iOS and Android, Next.js web platforms, and the APIs and databases behind them. I focus on clean, maintainable architecture, secure data handling and interfaces that are fast and easy to use. During my internship at Digiscribe Transcription Corp., I led a team in moving a client website to a headless CMS and handled hands-on IT support.",
  pillars: [
    {
      title: "Web & Mobile Development",
      body: "Cross-platform Flutter apps and Next.js web platforms, taken from first requirement to production release.",
      icon: MonitorSmartphone,
    },
    {
      title: "UI/UX & Front-End",
      body: "Responsive, accessible interfaces built on consistent design systems, with close attention to detail and performance.",
      icon: Palette,
    },
    {
      title: "Backend & Databases",
      body: "PostgreSQL schemas, authentication, role-based access and realtime features designed to stay reliable as products grow.",
      icon: Database,
    },
    {
      title: "Problem Solving & Delivery",
      body: "Clear priorities, steady communication and fast iteration, so projects ship on time and keep improving after launch.",
      icon: Crosshair,
    },
  ],
};

export type Skill = { name: string; icon: LucideIcon; color: string };

export const skills: Skill[] = [
  { name: "Flutter", icon: Smartphone, color: "#54C5F8" },
  { name: "Dart", icon: Crosshair, color: "#00B4AB" },
  { name: "Next.js", icon: Triangle, color: "#FFFFFF" },
  { name: "React", icon: Atom, color: "#61DAFB" },
  { name: "TypeScript", icon: FileCode2, color: "#3178C6" },
  { name: "Tailwind CSS", icon: Wind, color: "#38BDF8" },
  { name: "Supabase", icon: Zap, color: "#3ECF8E" },
  { name: "PostgreSQL", icon: Database, color: "#6B8FF0" },
  { name: "Node.js", icon: Hexagon, color: "#5FA04E" },
  { name: "PHP / Laravel", icon: Braces, color: "#FF2D20" },
  { name: "Git & GitHub", icon: GitBranch, color: "#F05032" },
  { name: "Figma", icon: PenTool, color: "#A259FF" },
  { name: "Framer Motion", icon: Activity, color: "#E7298A" },
];

export type Service = { title: string; body: string; icon: LucideIcon };

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    body: "End-to-end web applications with Next.js and TypeScript, covering authentication, APIs, databases and deployment.",
    icon: Layers,
  },
  {
    title: "Cross-Platform Mobile Apps (Flutter)",
    body: "iOS and Android apps from a single Flutter codebase, with native performance and a consistent user experience.",
    icon: Smartphone,
  },
  {
    title: "Front-End & UI/UX Development",
    body: "Responsive, accessible interfaces and reusable component systems, from Figma design to production code.",
    icon: Sparkles,
  },
  {
    title: "Database & Auth Architecture (Supabase / SQL)",
    body: "Relational schemas, authentication flows and row-level security policies that keep data accurate and protected.",
    icon: ShieldCheck,
  },
  {
    title: "API & Realtime Systems Integration",
    body: "REST APIs, third-party integrations and realtime features such as messaging, notifications and live dashboards.",
    icon: Plug,
  },
  {
    title: "Performance & SEO Optimization",
    body: "Audits and improvements to Core Web Vitals, rendering strategy and metadata for faster, more discoverable sites.",
    icon: Gauge,
  },
  {
    title: "Custom System Development",
    body: "Tailored internal tools and management systems built around your team's actual workflow.",
    icon: Wrench,
  },
  {
    title: "AI & Smart Workflow Integration",
    body: "Practical AI features and automations that reduce manual work and fit naturally into your product.",
    icon: Bot,
  },
  {
    title: "Community & Gaming Platforms",
    body: "Community hubs, stat trackers and dashboards built for active, engaged user bases.",
    icon: Users,
  },
];

export type ProjectFilter = "Mobile" | "Web";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  filters: ProjectFilter[];
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  preview: "closetx" | "portfolio" | "fwydstats";
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "closetx",
    title: "ClosetX",
    kind: "Mobile / Full-Stack",
    filters: ["Mobile"],
    summary:
      "Social fashion & designer marketplace with role-based access and realtime messaging.",
    description:
      "ClosetX connects shoppers with independent designers. Guests can browse, shoppers can follow and message, and designers publish drops to their audience. Supabase powers auth, storage and realtime, with PostgreSQL row-level security enforcing who can see and change what.",
    highlights: [
      "Guest / Shopper / Designer roles with role-based access control",
      "1-to-1 realtime messaging with read receipts",
      "Brand release notifications for followed designers",
      "Row-level security policies on every table",
    ],
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "RBAC"],
    preview: "closetx",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    kind: "Web",
    filters: ["Web"],
    summary:
      "A responsive, SEO-ready portfolio with a runtime theme switcher and smooth, accessible animation.",
    description:
      "Designed and developed from scratch as a single-page application. It runs on a reusable design system built with CSS custom properties, a theme engine that switches the full colour palette at runtime, and scroll-based animation that respects reduced-motion settings, all served as a fast static build.",
    highlights: [
      "Reusable design tokens and component system",
      "Runtime theming with CSS custom properties",
      "Accessible animation with reduced-motion support",
      "Static rendering with sitemap and Open Graph metadata",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    preview: "portfolio",
    live: "https://billyammm-portfolio.vercel.app",
    repo: "https://github.com/Billyammm/billyammm-portfolio",
  },
  {
    slug: "fwydstats",
    title: "FwydStats Squad Hub",
    kind: "Web & App Concept",
    filters: ["Web", "Mobile"],
    summary: "Team performance dashboard for tracking matches, loadouts and player statistics in real time.",
    description:
      "A dashboard for competitive teams to log matches, manage shared loadouts and review player statistics. Supabase realtime keeps every teammate's view in sync the moment new results are recorded.",
    highlights: [
      "Shared team loadout library",
      "Match logging with per-player statistics",
      "Realtime scoreboard synced across all users",
      "Responsive layout for desktop and mobile",
    ],
    stack: ["Next.js", "Supabase", "Realtime"],
    preview: "fwydstats",
  },
];

/**
 * Credentials, ranked: tiers render top to bottom in this order.
 * `date` is shown as written. `verify` is the badge's Credly page (credly.com/badges/<id>),
 * `certificate` a PDF in /public/certificates. `skills` are the skills Credly lists for the badge,
 * minus generic brand tags. `image` is a badge in /public/badges; without one `icon` is shown.
 */
export type Credential = {
  name: string;
  issuer: string;
  date: string;
  image?: string;
  icon?: LucideIcon;
  level?: string;
  verify?: string;
  certificate?: string;
  skills?: string[];
};

const credlyBadge = (id: string) => `https://www.credly.com/badges/${id}`;

export type CredentialTier = {
  title: string;
  caption: string;
  layout: "feature" | "card" | "tile" | "row";
  items: Credential[];
};

export const credentialTiers: CredentialTier[] = [
  {
    title: "Professional Certifications",
    caption: "Industry certification exams",
    layout: "feature",
    items: [
      {
        name: "AWS Certified AI Practitioner",
        issuer: "Amazon Web Services",
        date: "Issued May 2026 · Valid until May 2029",
        level: "Foundational",
        image: "/badges/aws-certified-ai-practitioner.png",
        verify: credlyBadge("789fa520-38c2-4be0-9073-07b62b596a3c"),
        skills: ["Artificial Intelligence (AI)", "Machine Learning (ML)", "Generative AI", "Foundation Models", "AI and ML on AWS"],
      },
      {
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        date: "Issued Dec 2025 · Valid until Dec 2028",
        level: "Foundational",
        image: "/badges/aws-certified-cloud-practitioner.png",
        verify: credlyBadge("105e2e1d-db89-4a5c-bac4-b0c45df2858e"),
        skills: ["Cloud Computing", "Cloud Platform", "Cloud Services"],
      },
    ],
  },
  {
    title: "Course Certificates",
    caption: "Completed courses with a verified badge and certificate",
    layout: "card",
    items: [
      {
        name: "Cyber Threat Management",
        issuer: "Cisco Networking Academy",
        date: "Completed Jul 2025",
        image: "/badges/cisco-cyber-threat-management.png",
        verify: credlyBadge("315c9ed4-dc7d-4289-9f2c-e00f719608bd"),
        certificate: "/certificates/cisco-cyber-threat-management.pdf",
        skills: [
          "Incident Response",
          "Penetration Testing",
          "Risk Assessment",
          "Risk Management",
          "Security Assessments",
          "Security Controls",
          "Threat Intelligence Services",
          "Governance",
          "Disaster Recovery",
          "Network And Server Profiling",
          "Secure Device Management",
          "Common Vulnerability Scoring System (CVSS)",
          "Evidence Handling And Attack Attribution",
          "The Cyber Kill Chain",
          "The Diamond Model Of Intrusion Analysis",
        ],
      },
      {
        name: "Linux Unhatched",
        issuer: "Cisco Networking Academy · University of Batangas",
        date: "Completed Jul 2025",
        image: "/badges/cisco-linux-unhatched.png",
        verify: credlyBadge("b5e3367d-1b4c-457e-837d-6b6c322ef93d"),
        certificate: "/certificates/cisco-linux-unhatched.pdf",
        skills: [
          "Command Line Syntax",
          "Files",
          "Directories",
          "Permissions",
          "Processes",
          "Absolute Paths",
          "Relative Paths",
          "Basic Regular Expressions",
          "Common Text Editors",
          "Root Users",
          "System Users",
        ],
      },
    ],
  },
  {
    title: "Badges & Achievements",
    caption: "Hands-on training programs and course modules",
    layout: "tile",
    items: [
      {
        name: "AWS Cloud Quest: Generative AI Practitioner",
        issuer: "AWS Training & Certification",
        date: "Apr 2026",
        image: "/badges/aws-cloud-quest-generative-ai-practitioner.png",
        verify: credlyBadge("24c0477d-495a-4ab6-94b5-893069f7b79a"),
        skills: ["Generative AI", "Prompt Engineering", "Machine Learning (ML)", "AI"],
      },
      {
        name: "AWS Cloud Quest: Cloud Practitioner",
        issuer: "AWS Training & Certification",
        date: "Oct 2025",
        image: "/badges/aws-cloud-quest-cloud-practitioner.png",
        verify: credlyBadge("dca54c9d-a623-4fd3-ad48-685a07db70e0"),
        skills: ["AWS Cloud Computing", "AWS Cloud Foundations", "Cloud Platform"],
      },
      {
        name: "AWS Academy Graduate: Cloud Architecting",
        issuer: "AWS Training & Certification",
        date: "Sep 2025",
        image: "/badges/aws-academy-cloud-architecting.png",
        verify: credlyBadge("30dc6e9c-3357-4cf2-8934-6de0833b0c05"),
        skills: ["Architecting Solutions On AWS", "Building Infrastructure On AWS", "AWS Cloud Best Practices"],
      },
      {
        name: "Vulnerability Assessment and Risk Management",
        issuer: "Cisco Networking Academy",
        date: "Jul 2025",
        icon: Bug,
      },
      {
        name: "AWS Academy Graduate: Cloud Foundations",
        issuer: "AWS Training & Certification",
        date: "May 2025",
        image: "/badges/aws-academy-cloud-foundations.png",
        verify: credlyBadge("000ad4e9-78ad-4860-b51d-1f6dd8b92c38"),
        skills: ["AWS Architecture", "AWS Core Services", "AWS Pricing", "AWS Support"],
      },
    ],
  },
  {
    title: "Seminars & Professional Development",
    caption: "University of Batangas Career Fair 2026",
    layout: "row",
    items: [
      {
        name: "From Campus to Company: Real-World Preparation for Your First Job",
        issuer: "Industry & alumni dialogue · University of Batangas",
        date: "Jun 2026",
        icon: Presentation,
        certificate: "/certificates/ub-campus-to-company.pdf",
      },
      {
        name: "Winning Your First Job: Personal Branding through Resumes, Interviews, and Professional Etiquette",
        issuer: "Seminar · University of Batangas",
        date: "Jun 2026",
        icon: Presentation,
        certificate: "/certificates/ub-winning-your-first-job.pdf",
      },
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Skills", href: "#skills" },
];
