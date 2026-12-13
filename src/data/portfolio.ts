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
  tagline: "Plans change. I learn, adapt and still deliver.",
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

export type Milestone = { when: string; title: string; body: string };

/** The About page timeline, oldest first. */
export const journey: Milestone[] = [
  {
    when: "2017 – Present",
    title: "Started on the boats",
    body: "I joined the boat crew at Seas Spring Resort while still in high school. At sea, plans change quickly, so I learned to stay calm, communicate and look after people first.",
  },
  {
    when: "2022 – 2024",
    title: "Kitchen, computers and college",
    body: "I started my IT degree while working at Saltitude Dive & Beach Resort, as assistant chef and the person staff called when a computer broke.",
  },
  {
    when: "2025 – 2026",
    title: "Kept learning",
    body: "I trained in cloud, security and Linux, then passed two AWS certification exams within six months.",
  },
  {
    when: "Feb – May 2026",
    title: "Changed course mid-project",
    body: "As Project Lead during my internship, I saw our static site fall short of what the client needed. I led the team's move to a headless CMS. We delivered on schedule, and I finished with a 100% evaluation.",
  },
  {
    when: "2026",
    title: "Built, fixed, improved",
    body: "My capstone, ClosetX, didn't come out perfect the first time. I kept fixing bugs, tightening security and releasing better versions.",
  },
  {
    when: "Dec 2026",
    title: "Back to the boats, with code",
    body: "I built DeckSync, an offline boat and dive manifest, from problems I saw first-hand as crew.",
  },
];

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
  /** A built-in mockup, or a screenshot path in /public/projects. */
  preview: `/projects/${string}`;
  live?: string;
  /** Direct link to an Android APK download. */
  apk?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "closetx",
    title: "ClosetX",
    kind: "Capstone · Mobile / Full-Stack",
    filters: ["Mobile", "Web"],
    summary:
      "Social fashion & designer marketplace with role-based access and realtime messaging.",
    description:
      "My capstone project: a virtual wardrobe and designer marketplace built in Flutter for mobile and the web. ClosetX connects shoppers with independent designers. Guests can browse, shoppers can follow and message, and designers publish drops to their audience. Supabase powers auth, storage and realtime, with PostgreSQL row-level security enforcing who can see and change what.",
    highlights: [
      "Guest / Shopper / Designer roles, with Google sign-in and guest browsing",
      "1-to-1 realtime messaging with read receipts",
      "Brand release notifications for followed designers",
      "Row-level security policies on every table",
    ],
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "RBAC"],
    preview: "/projects/closetx.png",
    live: "https://closetxapp.vercel.app",
    apk: "https://github.com/Billyammm/ClosetX/releases/download/v1.1.8/ClosetX-v1.1.8.apk",
    repo: "https://github.com/Billyammm/ClosetX",
  },
  {
    slug: "decksync",
    title: "DeckSync",
    kind: "Web / Offline-First PWA",
    filters: ["Web"],
    summary:
      "Offline boat and dive manifest for Anilao dive shops, with QR check-in, tablet-to-tablet sync and A4 or thermal printing.",
    description:
      "A boat and dive manifest for pier-side dive shops, resorts and boat captains in Mabini / Anilao, Batangas, where there is often no signal and paper manifests slow down boarding and clearance. Crews check in divers, collect signed waivers and run a roll call for every dive. Everything is stored on the tablet, so it keeps working without internet, and two tablets can combine their manifests with no server.",
    highlights: [
      "Serverless WebRTC sync between tablets, paired by QR code. Compacting the SDP cut codes by about 54% (830 to 380 characters), so the QR shrank from 97×97 to 77×77 modules with medium error correction for easier scanning",
      "QR diver check-in by camera or pasted text, on-screen waiver signatures, and a Pier / Out / Returned roll call that blocks anyone without a signed waiver",
      "IndexedDB storage with a localStorage recovery copy, JSON backup and restore, and a service worker for offline starts",
      "One print system for A4 manifests designed for Coast Guard and tourism clearance, plus 58 mm / 80 mm thermal strips with cut-off boarding tags",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "WebRTC", "IndexedDB", "PWA", "jsQR"],
    preview: "/projects/decksync.webp",
    live: "https://decksync.vercel.app",
    repo: "https://github.com/Billyammm/decksync",
  },
  {
    slug: "sk-express-desk",
    title: "SK Express Desk",
    kind: "Web / Offline-First App",
    filters: ["Web"],
    summary:
      "Offline-ready document desk for the SK of Brgy. San Teodoro: issue, print and log barangay certificates.",
    description:
      "A front-desk app for the Sangguniang Kabataan of Brgy. San Teodoro, Mabini, Batangas. Staff issue certificates in three steps (choose the document, pick the resident, set the purpose and fee) with a live preview and auto-numbered control numbers, then print straight from the browser. Everything is stored locally in the browser, so the desk keeps working without internet.",
    highlights: [
      "3-step issuing flow for clearance, indigency, KK membership and notary endorsement",
      "PDF template vault: upload your own forms and click to place fields, with live preview and auto control numbers",
      "Residents & KK directory for repeat requests",
      "Works offline with a local vault, plus a daily log and USB backup",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Dexie", "IndexedDB", "pdf-lib", "pdf.js", "PWA"],
    preview: "/projects/sk-express-desk.webp",
    live: "https://sk-express-desk.vercel.app",
    repo: "https://github.com/Billyammm/sk-express-desk",
  },
  {
    slug: "san-teodoro-toda",
    title: "San Teodoro TODA Express",
    kind: "Web / Realtime App",
    filters: ["Web"],
    summary:
      "Live tricycle terminal queue and commuter ping system for Brgy. San Teodoro, with no install or login.",
    description:
      "A tricycle dispatch system designed for Barangay San Teodoro, Mabini, Batangas. Commuters scan a QR code at the waiting shed and tap their pickup point, and the terminal dispatcher sees the request right away and assigns the next tricycle in line. The live demo shows the commuter's phone and the dispatch board side by side and syncs between browser tabs. An optional Supabase Realtime mode syncs across devices.",
    highlights: [
      "Two-tap commuter ping with a live tricycle tracker",
      "First-in, first-out dispatch board with seat counts, wait timers and undo",
      "Tagalog / English commuter screen and printable QR poster",
      "Trip log with daily summary and CSV export",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Vitest"],
    preview: "/projects/san-teodoro-toda.webp",
    live: "https://san-teodoro-toda.vercel.app",
    repo: "https://github.com/Billyammm/san-teodoro-toda",
  },
  {
    slug: "jcchua",
    title: "JCCHUA & Associates",
    kind: "Web / Team Project",
    filters: ["Web"],
    summary: "Portfolio website for an architecture practice, built with a team as Project Lead during my internship.",
    description:
      "A website for the sustainable residential and commercial architecture practice of Arch. Joseph C. Chua, built with a development team during my internship at Digiscribe Transcription Corp., where I served as Project Lead. It presents the firm's philosophy, a categorised project portfolio and a gallery, with an admin login for managing the site.",
    highlights: [
      "Led the team and distributed tasks as Project Lead",
      "Residential and commercial project portfolio",
      "Gallery view and contact page",
      "Admin log-in backed by Firebase",
    ],
    stack: ["Next.js", "React", "Firebase"],
    preview: "/projects/jcchua-associates.webp",
    live: "https://architectrealtor.vercel.app",
    repo: "https://github.com/Abacan01/archi",
  },
  {
    slug: "buceo-anilao",
    title: "Buceo Anilao Beach & Dive Resort",
    kind: "Web",
    filters: ["Web"],
    summary: "Multilingual resort and dive centre website with a package calculator and booking inquiries.",
    description:
      "A full website for a boutique beach and dive resort in Mabini, Batangas, covering rooms, the PADI dive centre, blackwater night diving and a marine life gallery. Guests can switch between four languages, build a stay-and-dive package and send a booking inquiry straight from the page.",
    highlights: [
      "Four-language switcher (EN, ES, DE, FR)",
      "Stay & dive package calculator",
      "Interactive dive site explorer and marine life gallery",
      "Booking and availability inquiry forms",
    ],
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    preview: "/projects/buceo-anilao.webp",
    live: "https://buceo-anilao-resort.vercel.app",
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
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/certifications" },
  { label: "Skills", href: "/skills" },
];
