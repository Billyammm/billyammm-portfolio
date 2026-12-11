import {
  Activity,
  Atom,
  Bot,
  Braces,
  Crosshair,
  Database,
  FileCode2,
  Gamepad2,
  Gauge,
  GitBranch,
  Hexagon,
  Layers,
  MonitorSmartphone,
  Palette,
  PenTool,
  Plug,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Swords,
  Triangle,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const identity = {
  name: "Billyammm",
  fullName: "Billy Joe V. Almiro",
  igns: ["fwydrice", "billyummy"],
  github: "https://github.com/Billyammm",
  repo: "https://github.com/Billyammm/billyammm-portfolio",
  liveUrl: "https://billyammm-portfolio.vercel.app",
  // TODO: replace these three placeholders with your real contact handles.
  email: "hello@billyammm.dev",
  linkedin: "https://www.linkedin.com/in/billyammm",
  discord: "https://discord.com/users/fwydrice",
  // Drop your CV at /public/cv.pdf.
  cvUrl: "/cv.pdf",
  // Set to "/avatar.png" once the image is in /public to replace the illustration.
  avatar: "/avatar.png" as string | null,
};

export const heroRoles = [
  "Full-Stack Web & Mobile Developer",
  "Flutter & Next.js Engineer",
  "UI/UX & Liquid Glass Enthusiast",
  "Competitive Gamer // fwydrice",
];

export type Pillar = { title: string; body: string; icon: LucideIcon };

export const about: { bio: string; pillars: Pillar[] } = {
  bio: "I'm Billy Joe V. Almiro, known online as Billyammm. I build cross-platform mobile apps and modern full-stack web platforms, from the database schema to the last pixel of the interface. I care about clean architecture, realtime data that feels instant, and tactile Liquid Glass UI that people enjoy touching.",
  pillars: [
    {
      title: "Web & Mobile Apps",
      body: "Flutter for native-feeling mobile, Next.js for fast, SEO-ready web, one product mindset.",
      icon: MonitorSmartphone,
    },
    {
      title: "Liquid Glass UI/UX",
      body: "Translucent layers, specular edges and motion that explains itself. Interfaces with depth.",
      icon: Palette,
    },
    {
      title: "Full-Stack & Realtime DB",
      body: "Supabase, PostgreSQL and row-level security, with realtime channels wired end to end.",
      icon: Database,
    },
    {
      title: "Gamer Mindset (fwydrice)",
      body: "Competitive play taught me to read the meta, iterate fast and stay calm under pressure.",
      icon: Gamepad2,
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
    body: "Production Next.js apps with typed APIs, auth and databases, shipped to the edge.",
    icon: Layers,
  },
  {
    title: "Cross-Platform Mobile Apps (Flutter)",
    body: "iOS and Android from one Flutter codebase, with native feel and smooth 60fps UI.",
    icon: Smartphone,
  },
  {
    title: "Front-End & Liquid Glass UI/UX Crafting",
    body: "Design systems, glass surfaces and motion that make an interface feel premium.",
    icon: Sparkles,
  },
  {
    title: "Database & Auth Architecture (Supabase / SQL)",
    body: "Schemas, row-level security and role-based access that scale without surprises.",
    icon: ShieldCheck,
  },
  {
    title: "API & Realtime Systems Integration",
    body: "REST, webhooks and realtime channels for chat, notifications and live dashboards.",
    icon: Plug,
  },
  {
    title: "Performance & SEO Optimization",
    body: "Core Web Vitals, metadata and rendering strategy tuned for speed and discoverability.",
    icon: Gauge,
  },
  {
    title: "Custom System Development",
    body: "Internal tools and management systems built around how your team actually works.",
    icon: Wrench,
  },
  {
    title: "AI & Smart Workflow Integration",
    body: "LLM features and automations wired into your product where they genuinely help.",
    icon: Bot,
  },
  {
    title: "Gamer & Community Web Tools",
    body: "Squad hubs, stat trackers and community dashboards built by someone who plays.",
    icon: Swords,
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
    slug: "liquid-glass-portfolio",
    title: "Billyammm Liquid Glass Portfolio",
    kind: "Web",
    filters: ["Web"],
    summary:
      "This site: an iOS 26-inspired Liquid Glass portfolio with a live DEV / GAMER mode switch.",
    description:
      "A single-page portfolio built as a design-system exercise: layered translucent glass, specular edges, concentric radii and a theme engine that swaps the entire accent palette between DEV and GAMER HUD modes at runtime.",
    highlights: [
      "Reusable .liquid-glass design tokens in pure CSS",
      "Runtime accent theming via CSS custom properties",
      "Framer Motion choreography that respects reduced motion",
      "Static, SEO-ready build with sitemap and Open Graph metadata",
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
    summary: "Gaming loadout & match-tracking dashboard built for competitive squads.",
    description:
      "A squad command center: log matches, compare loadouts and watch team stats update live as teammates report results. Built on Supabase realtime so the whole squad sees the same scoreboard at the same moment.",
    highlights: [
      "Shared squad loadout library",
      "Match logging with per-player stat breakdowns",
      "Realtime scoreboard synced across the squad",
      "Responsive layout for desktop and phone",
    ],
    stack: ["Next.js", "Supabase", "Realtime"],
    preview: "fwydstats",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];
