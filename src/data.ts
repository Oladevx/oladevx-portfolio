export type Tone = "moss" | "amber" | "cobalt";

export const TONE_HEX: Record<Tone, string> = {
  moss: "#3f8a63",
  amber: "#d9962e",
  cobalt: "#4a66d6",
};

export const NAV_LINKS = [
  { label: "Practice", href: "#practice" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export interface Discipline {
  index: string;
  title: string;
  description: string;
  builds: string[];
  products: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "Innovative Applications",
    description:
      "Cross-platform mobile and web products engineered for daily reliability — offline-capable Flutter apps, multi-tenant SaaS platforms and in-browser workspaces that hold up under real operational load.",
    builds: ["Flutter", "Next.js", "Offline-first", "Role isolation"],
    products: "EduThoram OS · HealthBase · VibeCodingCodex",
  },
  {
    index: "02",
    title: "Modern Websites",
    description:
      "Editorial, conversion-focused brand and commercial web experiences. Fast, accessible and structured around clarity — built to make a business legible the moment it loads.",
    builds: ["Next.js", "GSAP motion", "Tailwind CSS", "Core Web Vitals"],
    products: "Oladevx · LUXE LAGOS · Thoram Group corporate platform",
  },
  {
    index: "03",
    title: "Business Automation",
    description:
      "Streamlined workflows replacing manual spreadsheets and scattered operations — payment webhooks, WhatsApp alert pipelines, document tracking and structured intake that runs while you sleep.",
    builds: ["WhatsApp Business API", "Paystack webhooks", "Cloud Functions", "CSV reporting"],
    products: "D-Wealth CRM intake · EduThoram billing automation",
  },
  {
    index: "04",
    title: "Digital Solutions",
    description:
      "Practical software systems tailored around real operational constraints — scoped to the bottleneck, built with the simplest architecture that solves it, and handed over with full ownership.",
    builds: ["Supabase RLS", "Double-entry ledgers", "RBAC", "System design"],
    products: "ScaleWealth & Nissie · QYENOS · Vyza",
  },
];

export interface ProductShot {
  src: string;
  label: string;
  caption: string;
}

export interface Product {
  index: string;
  district: string;
  sector: string;
  name: string;
  status: { label: string; tone: Tone };
  accent: string;
  tagline: string;
  problem: string;
  features: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  notes: { heading: string; body: string }[];
  specs: string[];
  shots?: ProductShot[];
}

export const PRODUCTS: Product[] = [
  {
    index: "01",
    district: "THE ACADEMY",
    sector: "Software & AI Engineering Education",
    name: "VibeCodingCodex",
    status: { label: "Live", tone: "moss" },
    accent: "#ef4d1c",
    tagline:
      "An interactive software-building and AI engineering workspace where learners write, preview, and ship real code directly inside the browser.",
    problem:
      "Beginners and solo builders often stall trying to configure Node, local toolchains, and deployment servers before ever shipping their first working product.",
    features: [
      "Zero-setup in-browser multi-file IDE with live preview",
      "Guided step-by-step product engineering missions",
      "Cross-platform Flutter mobile companion app",
    ],
    stack: ["Next.js", "Monaco Editor", "TypeScript", "Firebase", "Flutter"],
    liveUrl: "https://vibecodingcodex.com",
    liveLabel: "vibecodingcodex.com",
    notes: [
      {
        heading: "Workspace architecture",
        body: "A virtual filesystem backs the Monaco editor, so learners switch between files the way they would in a local IDE. Preview panes re-render on change through a sandboxed frame, keeping untrusted code isolated from the host session while still feeling instant.",
      },
      {
        heading: "Guided missions",
        body: "Each mission is a structured sequence of checkpoints with verifiable outputs — learners can't skip the wiring step and still pass. Progress persists per account across web and the Flutter companion, so a session started on a phone finishes on a laptop.",
      },
    ],
    specs: ["Multi-file virtual FS", "Sandboxed live preview", "Cross-device session sync"],
  },
  {
    index: "02",
    district: "THE CAMPUS",
    sector: "Education Technology Platform",
    name: "EduThoram OS",
    status: { label: "Live", tone: "moss" },
    accent: "#1e5c42",
    tagline:
      "A multi-role school operating system managing tuition billing, class timetables, transport logistics, and automated report cards from one unified workspace.",
    problem:
      "Schools commonly depend on paper ledgers and disconnected spreadsheets to reconcile student fees, coordinate weekly timetables, and compile end-of-term results.",
    features: [
      "Role-isolated portals for Owners, Admins, Teachers, and Parents",
      "Automated weekly timetable builder and exam grading workflows",
      "Paystack tuition collection with instant receipts and WhatsApp alerts",
    ],
    stack: ["Next.js", "Supabase RLS", "Paystack", "WhatsApp Business API", "Vercel"],
    liveUrl: "https://eduthoramos.web.app",
    liveLabel: "eduthoramos.web.app",
    notes: [
      {
        heading: "Row-level isolation",
        body: "Every table is partitioned by school tenant and guarded by Supabase row-level security policies, so a teacher in School A can never read School B's grades — enforced at the database layer, not just the UI.",
      },
      {
        heading: "Money that accounts for itself",
        body: "Paystack webhook events write straight into a ledger with receipt numbers; parents get a WhatsApp confirmation the second payment clears. Reconciliation that used to take a bursar two days now resolves in real time.",
      },
    ],
    specs: ["Multi-tenant RLS", "Webhook → ledger pipeline", "Automated report cards"],
  },
  {
    index: "03",
    district: "THE DISTRICT",
    sector: "Real Estate Technology Platform",
    name: "ScaleWealth & Nissie",
    status: { label: "Production", tone: "amber" },
    accent: "#d9962e",
    tagline:
      "A property sales pipeline, inspection scheduler, and agent commission engine built for real estate teams operating across web and mobile.",
    problem:
      "Real estate agencies regularly lose qualified buyer leads inside fragmented WhatsApp threads and struggle to audit field inspections and partner commissions accurately.",
    features: [
      "Buyer pipeline with inspection stages and structured CSV reporting",
      "Automated referral attribution and agent commission ledgers",
      "Unified codebase compiled for Android, iOS, and Web",
    ],
    stack: ["Flutter", "Riverpod", "Node.js", "PostgreSQL", "Cloud Run"],
    notes: [
      {
        heading: "One pipeline, every device",
        body: "Agents log inspections from the field on Android while managers review the same pipeline on the web dashboard. A single Flutter codebase compiles to both targets, so feature work ships once and lands everywhere.",
      },
      {
        heading: "Commission you can audit",
        body: "Every attribution — who sourced the buyer, who ran the inspection, who closed — is recorded as an immutable ledger entry. End-of-month commission disputes collapse into a single exportable CSV.",
      },
    ],
    specs: ["Stage-based pipeline", "Referral attribution", "Commission ledger + CSV export"],
  },
  {
    index: "04",
    district: "THE SANCTUARY",
    sector: "Faith & Personal Study Mobile App",
    name: "Manna Holy Bible",
    status: { label: "Release Ready", tone: "cobalt" },
    accent: "#4a66d6",
    tagline:
      "An offline-first scripture reading and devotional app featuring a 66-book progress heatmap, daily streaks, and personal study notes.",
    problem:
      "Many scripture apps lag on unreliable mobile networks and crowd reading sessions with intrusive popups and heavy payloads.",
    features: [
      "66-book interactive Scripture Study Heatmap",
      "Instant offline verse navigation, streaks, and study notes",
      "Signed Google Play App Bundle (.aab) prepared for release",
    ],
    stack: ["Flutter", "Drift SQLite", "GoRouter", "Riverpod"],
    notes: [
      {
        heading: "Offline as the default",
        body: "The full text ships inside a Drift SQLite database, so verse navigation, search and notes work with zero connectivity. The app opens in under a second on low-end Android hardware with no network handshake.",
      },
      {
        heading: "Reading that compounds",
        body: "The 66-book heatmap turns consistency into something visible — streaks and chapter progress render as a grid the reader fills over months, making quiet daily habits feel tangible.",
      },
    ],
    specs: ["Embedded SQLite canon", "Sub-second cold start", "Signed .aab release build"],
  },
  {
    index: "05",
    district: "THE CLINIC",
    sector: "Digital Health Application",
    name: "HealthBase",
    status: { label: "Release Ready", tone: "cobalt" },
    accent: "#8a5ad6",
    tagline:
      "A privacy-first personal medical record and longitudinal vitals app built for tracking personal baselines, health history, and clinician-ready summaries.",
    problem:
      "Patients rarely have an organized, offline-accessible record of their vitals, medication adherence, and longitudinal health checks when consulting clinicians.",
    features: [
      "Encrypted offline-first Drift SQLite & WASM local storage",
      "Longitudinal vitals charting and medication adherence tracking",
      "One-tap clinician-ready vector PDF summary exports",
    ],
    stack: ["Flutter", "Drift / WASM SQLite", "Local encryption", "Vector PDF export"],
    notes: [
      {
        heading: "Your data stays on device",
        body: "Records live in an encrypted local database — no cloud account, no third-party copy. The WASM SQLite core keeps the storage engine testable and portable across mobile and desktop targets.",
      },
      {
        heading: "Built for the consultation",
        body: "One tap renders a vector PDF of trends, baselines and adherence history formatted for a clinician to scan in thirty seconds — turning a pocket of scattered lab slips into a coherent medical narrative.",
      },
    ],
    specs: ["Encrypted local store", "Trend charting engine", "Vector PDF export"],
  },
  {
    index: "06",
    district: "THE HOUSE",
    sector: "Luxury Fashion & E-Commerce",
    name: "LUXE LAGOS",
    status: { label: "Live", tone: "moss" },
    accent: "#b8894a",
    tagline:
      "A luxury bags and footwear storefront built for Lagos and Abuja shoppers — pairing an editorial hero, live video unboxing cards, and curated bag-and-shoe matching sets.",
    problem:
      "Fashion shoppers buying leather goods online hesitate when static photos hide real texture, interior space, and how pieces pair together for weddings and Owambe events.",
    features: [
      "Live video catalogue cards showing real bag texture and what fits inside",
      "Curated matching bag-and-shoe sets with automatic bundle savings",
      "Detailed product pages with colour swatches, quick-add bag actions, and care accordions",
    ],
    stack: ["Flutter", "Dart", "Flutter Web", "Firebase Hosting"],
    liveUrl: "https://demoonlinebags.web.app",
    liveLabel: "demoonlinebags.web.app",
    notes: [
      {
        heading: "Show before checkout",
        body: "Every featured piece pairs high-resolution photography with a live video showcase directly inside the catalogue grid, letting shoppers inspect stitching, gloss, and interior compartments before adding to bag.",
      },
      {
        heading: "Built for local commerce",
        body: "From Naira pricing and bundle deals to pay-on-delivery messaging across Lagos and Abuja, the storefront removes the friction between discovering an Owambe set and placing an order.",
      },
    ],
    specs: ["Live video catalogue", "Matching set bundles", "Flutter Web on Firebase"],
    shots: [
      {
        src: "/images/luxe/luxe-home-hero.jpg",
        label: "Storefront Hero",
        caption: "Editorial carousel with promo ticker, navigation, and featured 2026 collection hero.",
      },
      {
        src: "/images/luxe/luxe-style-categories.jpg",
        label: "Style Categories",
        caption: "Shop by style row across tote, crossbody, shoulder, party clutch, mini, and comfy heel collections.",
      },
      {
        src: "/images/luxe/luxe-video-catalogue.jpg",
        label: "Video Catalogue",
        caption: "Dark Watch Before You Buy showcase with live unboxing cards, pricing, and quick add-to-bag controls.",
      },
      {
        src: "/images/luxe/luxe-shop-grid.jpg",
        label: "Shop Grid",
        caption: "12-item bags and shoes catalogue grid featuring video badges, wishlist toggles, and savings tags.",
      },
      {
        src: "/images/luxe/luxe-product-detail.jpg",
        label: "Product Detail",
        caption: "Kosa Luxe Gloss Croc-Embossed Executive Tote page with colour swatches, bag actions, and care accordions.",
      },
      {
        src: "/images/luxe/luxe-matching-sets.jpg",
        label: "Matching Sets",
        caption: "Owambe & wedding pairing page bundling complementary pieces with 10–15% buy-together savings.",
      },
    ],
  },
];

export interface Platform {
  name: string;
  category: string;
  description: string;
  stack: string[];
  tone: Tone;
}

export const PLATFORMS: Platform[] = [
  {
    name: "Thoram Group",
    category: "Corporate & Digital Platform",
    description:
      "Multi-division engineering, product catalog, and client intake platform running live in production.",
    stack: ["Next.js", "Firebase Functions", "Flutter"],
    tone: "moss",
  },
  {
    name: "D-Wealth Admissions CRM",
    category: "Admissions & Student CRM",
    description:
      "Student visa, document tracking, and university application platform live in production.",
    stack: ["Next.js", "Supabase", "Stripe", "Playwright"],
    tone: "moss",
  },
  {
    name: "Vyza",
    category: "Cross-Platform Mobile App",
    description:
      "Mobile resource hub with real-time authentication, cloud storage sync, and structured navigation.",
    stack: ["Flutter", "Riverpod", "GoRouter", "Firebase"],
    tone: "moss",
  },
  {
    name: "QYENOS",
    category: "AgTech Web & Mobile",
    description:
      "Marketplace connecting farmers, buyers, logistics providers, and agricultural stakeholders.",
    stack: ["Flutter", "Next.js", "Cloud Run", "Firebase"],
    tone: "moss",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Understand the problem.",
    body: "Every engagement starts by examining how the business actually works today — where revenue leaks, where manual work piles up, and what users genuinely need to finish.",
  },
  {
    title: "Define the right solution.",
    body: "Instead of overbuilding features nobody asked for, we lock down clear scope, user roles, data boundaries, and the simplest architecture that solves the real bottleneck.",
  },
  {
    title: "Design the experience.",
    body: "Interfaces are structured around clarity, fast task completion, and visual restraint so users and operators feel confident from their very first interaction.",
  },
  {
    title: "Build the product.",
    body: "Web platforms, mobile apps, payment rails, and automation pipelines are engineered incrementally with weekly staging builds you can open and test yourself.",
  },
  {
    title: "Test, refine and deploy.",
    body: "Security rules, payment webhooks, responsive viewports, and edge cases are verified before production rollout — ensuring clean handover with full repository ownership.",
  },
  {
    title: "Improve and scale.",
    body: "Once live in front of real users, we refine workflows based on observed usage, tighten performance, and extend capabilities as operations grow.",
  },
];

export interface StackArea {
  index: string;
  name: string;
  description: string;
  tags: string[];
  applied: string;
}

export const STACK_AREAS: StackArea[] = [
  {
    index: "01",
    name: "Frontend Development",
    description: "Fast, accessible web interfaces and interactive browser workspaces.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Monaco Editor"],
    applied: "VibeCodingCodex, EduThoram OS, LUXE LAGOS, Thoram Group",
  },
  {
    index: "02",
    name: "Mobile Application Development",
    description: "Offline-capable cross-platform apps built for iOS and Android.",
    tags: ["Flutter", "Dart", "React Native", "Riverpod", "GoRouter", "Drift SQLite", "Capacitor"],
    applied: "HealthBase, Manna Holy Bible, ScaleWealth & Nissie, LUXE LAGOS",
  },
  {
    index: "03",
    name: "Backend & Databases",
    description: "Multi-tenant APIs, row-level data isolation, and payment ledgers.",
    tags: ["Node.js", "NestJS", "Express", "Python / FastAPI", "PostgreSQL", "Supabase RLS", "Firestore", "Redis"],
    applied: "EduThoram OS, ScaleWealth & Nissie, HealthBase, D-Wealth CRM",
  },
  {
    index: "04",
    name: "Cloud & Deployment",
    description: "Predictable edge hosting, containerized services, and mobile store releases.",
    tags: ["Firebase Hosting & Functions", "Google Cloud Run", "Docker", "GitHub Actions CI/CD", "Play (.aab) / App Store (.ipa)"],
    applied: "Oladevx, LUXE LAGOS, HealthBase, QYENOS, EduThoram OS",
  },
  {
    index: "05",
    name: "AI Integration & Automation",
    description: "Structured AI workflows, automated intake, and verifiable browser testing.",
    tags: ["Claude, Gemini & OpenAI APIs", "MCP Servers", "pgvector RAG", "WhatsApp Business API", "Playwright"],
    applied: "D-Wealth CRM, Vyza, Automated Client Intake",
  },
  {
    index: "06",
    name: "Product Development",
    description: "End-to-end delivery from problem framing through billing and IP handover.",
    tags: ["System Architecture", "Paystack & Stripe Billing", "Double-Entry Ledgers", "Role-Based Access Control", "Vitest / Jest QA"],
    applied: "All Oladevx Ecosystem Platforms",
  },
];

export const STATS = [
  { value: 6, suffix: "", label: "Ecosystem products" },
  { value: 4, suffix: "", label: "Client platforms" },
  { value: 6, suffix: "", label: "Practice areas" },
  { value: 10, suffix: "+", label: "Live deployments" },
];

export const TICKER_ITEMS = [
  "VibeCodingCodex",
  "EduThoram OS",
  "ScaleWealth & Nissie",
  "Manna Holy Bible",
  "HealthBase",
  "LUXE LAGOS",
  "Build",
  "Automate",
  "Scale",
];

export const TERMINAL_LINES: { prompt?: boolean; text: string; tag?: { label: string; tone: Tone } }[] = [
  { prompt: true, text: "oladevx --status --ecosystem" },
  { text: "scanning deployed platforms ... ok" },
  { text: "VibeCodingCodex", tag: { label: "LIVE", tone: "moss" } },
  { text: "EduThoram OS", tag: { label: "LIVE", tone: "moss" } },
  { text: "ScaleWealth & Nissie", tag: { label: "PRODUCTION", tone: "amber" } },
  { text: "Manna Holy Bible", tag: { label: "RELEASE READY", tone: "cobalt" } },
  { text: "HealthBase", tag: { label: "RELEASE READY", tone: "cobalt" } },
  { text: "LUXE LAGOS", tag: { label: "LIVE", tone: "moss" } },
  { text: "10 platforms tracked · ownership 100% · uptime nominal" },
];

/* ---------------- OS layer ---------------- */

export type AppId =
  | "readme"
  | "about"
  | "ecosystem"
  | "practice"
  | "process"
  | "stack"
  | "contact"
  | "terminal";

export interface AppDef {
  id: AppId;
  name: string;
  file: string;
  desc: string;
  w: number;
  h: number;
  pinned?: boolean;
}

export const APPS: AppDef[] = [
  { id: "readme", name: "ReadMe", file: "README.txt", desc: "Start here — welcome to Oladevx OS", w: 680, h: 560 },
  { id: "about", name: "About", file: "olamide.profile", desc: "Olamide Emmanuel Stephen — founder", w: 820, h: 600 },
  { id: "ecosystem", name: "Ecosystem", file: "ecosystem/", desc: "6 products · problem-first case files", w: 940, h: 620, pinned: true },
  { id: "practice", name: "Practice", file: "services.cfg", desc: "Four disciplines, one standard", w: 800, h: 580 },
  { id: "process", name: "Task Manager", file: "process.exe", desc: "The 6-step delivery kernel", w: 880, h: 620 },
  { id: "stack", name: "System Specs", file: "drivers.sys", desc: "Technologies proven in production", w: 880, h: 620 },
  { id: "contact", name: "Mail", file: "new-brief.eml", desc: "Send a project brief", w: 740, h: 640, pinned: true },
  { id: "terminal", name: "Terminal", file: "sh", desc: "Oladevx shell — try `help`", w: 740, h: 500, pinned: true },
];

export const BOOT_LINES = [
  "OLADEVX BIOS v2.6.0 — IDEAS TO IMPACT",
  "CPU ......... Olamide Emmanuel Stephen @ founder-clock",
  "MEM CHECK ... Flutter · Next.js · Supabase · Firebase · OK",
  "MOUNT /ecosystem ......... 6 products ......... OK",
  "MOUNT /clients ........... 4 platforms ........ OK",
  "MOUNT /automation ........ pipelines armed .... OK",
  "WINDOW MANAGER ........... oladevxwm v26 ...... OK",
  "BOOT SEQUENCE COMPLETE — launching desktop",
];
