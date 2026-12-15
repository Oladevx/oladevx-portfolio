export interface FlagshipProject {
  slug: string;
  index: string;
  title: string;
  category: string;
  filterGroup: "Web & SaaS" | "Mobile" | "Education & AI" | "Health";
  platforms: string;
  status: "Live" | "Production" | "Release Ready" | "In Active Build";
  year: string;
  summary: string;
  problem: string;
  solution: string;
  capabilities: string[];
  architecture: string[];
  deliverables: string[];
  image?: string;
  secondaryImage?: string;
  imageLayout: "landscape" | "mobile-pair" | "blueprint";
  blueprintModules?: { label: string; detail: string }[];
  liveUrl?: string;
  liveLabel?: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "vibe-coding-codex",
    index: "01",
    title: "VibeCodingCodex",
    category: "Software & AI Engineering Education",
    filterGroup: "Education & AI",
    platforms: "Web App · Companion Mobile App",
    status: "Live",
    year: "2026",
    summary:
      "An interactive software building and AI engineering workspace where learners write, preview, and ship real code directly inside the browser.",
    problem:
      "Beginners and solo builders often stall trying to configure Node, local toolchains, and deployment servers before ever shipping their first working product.",
    solution:
      "Built a full browser coding studio powered by Monaco Editor and WebContainers, paired with offline-capable IndexedDB persistence via Dexie, Firebase auth, and a Flutter companion mobile app.",
    capabilities: [
      "Zero-setup in-browser multi-file IDE and live preview",
      "Guided step-by-step product engineering missions",
      "Cross-platform Flutter mobile companion",
    ],
    architecture: [
      "Next.js",
      "Monaco Editor",
      "WebContainers API",
      "Dexie IndexedDB",
      "Firebase",
      "Flutter",
    ],
    deliverables: [
      "In-browser multi-file code editor and live preview",
      "Step-by-step guided project missions",
      "Flutter companion mobile app",
    ],
    image: "/work/vcc-home.png",
    imageLayout: "landscape",
    liveUrl: "https://vibecodingcodex.com",
    liveLabel: "vibecodingcodex.com",
  },
  {
    slug: "eduthoram-os",
    index: "02",
    title: "EduThoram OS",
    category: "Education Technology Platform",
    filterGroup: "Education & AI",
    platforms: "Web Portal · Android App",
    status: "Live",
    year: "2026",
    summary:
      "A multi-role school operating system built to manage tuition billing, class timetables, transport logistics, and automated report cards from one unified workspace.",
    problem:
      "Schools commonly depend on paper ledgers and disconnected spreadsheets to reconcile student fees, coordinate weekly timetables, and compile end-of-term results.",
    solution:
      "Engineered a Next.js administrative portal and Flutter mobile app backed by Supabase Row-Level Security, giving owners, bursars, teachers, and parents distinct workspaces with Paystack tuition payments.",
    capabilities: [
      "Role-isolated portals for Owners, Admins, Teachers, and Parents",
      "Automated weekly timetable builder and exam grading workflows",
      "Paystack tuition collection with instant receipts and WhatsApp alerts",
    ],
    architecture: [
      "Next.js",
      "React",
      "Flutter",
      "Riverpod",
      "Supabase",
      "Paystack",
    ],
    deliverables: [
      "Separate portals for Owners, Admins, Teachers, and Parents",
      "Weekly timetable builder and exam grading",
      "Online fee collection with Paystack and WhatsApp alerts",
    ],
    image: "/work/eduthoram-timetable.png",
    secondaryImage: "/work/eduthoram-dashboard.png",
    imageLayout: "landscape",
    liveUrl: "https://eduthoramos.web.app",
    liveLabel: "eduthoramos.web.app",
  },
  {
    slug: "scalewealth-nissie",
    index: "03",
    title: "ScaleWealth & Nissie",
    category: "Real Estate Technology Platform",
    filterGroup: "Web & SaaS",
    platforms: "Web · Android · iOS",
    status: "Production",
    year: "2026",
    summary:
      "A property sales pipeline, inspection scheduler, and agent commission engine built for real estate teams operating across web and mobile.",
    problem:
      "Real estate agencies regularly lose qualified buyer leads inside fragmented WhatsApp threads and struggle to audit field inspections and partner commissions accurately.",
    solution:
      "Delivered cross-platform Flutter applications for Android, iOS, and Web connected to PostgreSQL Row-Level Security rules, inspection scheduling, and structured WhatsApp lead routing.",
    capabilities: [
      "Buyer pipeline with inspection stages and structured CSV reporting",
      "Automated referral attribution and agent commission ledgers",
      "Unified codebase compiled for Android, iOS, and Web",
    ],
    architecture: [
      "Flutter (Web / iOS / Android)",
      "Supabase",
      "PostgreSQL RLS",
      "Firebase",
      "WhatsApp API",
    ],
    deliverables: [
      "Buyer lead pipeline with status tracking and CSV export",
      "Agent referral and commission payout tracking",
      "Compiled Android (.apk), iOS (.ipa), and Web versions",
    ],
    image: "/work/scalewealth-pipeline.png",
    imageLayout: "landscape",
  },
  {
    slug: "manna-bible",
    index: "04",
    title: "Manna Holy Bible",
    category: "Faith & Personal Study Mobile App",
    filterGroup: "Mobile",
    platforms: "Android · iOS · Web",
    status: "Release Ready",
    year: "2026",
    summary:
      "An offline-first scripture reading and devotional application featuring a 66-book progress heatmap, daily streaks, and personal study notes.",
    problem:
      "Many scripture apps lag on unreliable mobile networks and crowd reading sessions with intrusive popups and heavy payloads.",
    solution:
      "Built an instant offline-first Flutter application backed by Firebase Cloud Functions, featuring rapid book/verse lookup, personal reflection notes, and a calm distraction-free reading surface.",
    capabilities: [
      "66-book interactive Scripture Study Heatmap",
      "Instant offline verse navigation, streaks, and study notes",
      "Signed Google Play App Bundle (.aab) prepared for release",
    ],
    architecture: [
      "Flutter",
      "Dart",
      "Firebase Functions",
      "Firestore",
      "Offline Storage",
    ],
    deliverables: [
      "66-book interactive Scripture Study Heatmap",
      "Daily devotionals, reflection notes, and community feed",
      "Google Play App Bundle (.aab) ready for release",
    ],
    image: "/work/manna-home.png",
    secondaryImage: "/work/manna-mobile.jpg",
    imageLayout: "mobile-pair",
  },
  {
    slug: "healthbase",
    index: "05",
    title: "HealthBase",
    category: "Digital Health Application",
    filterGroup: "Health",
    platforms: "Android · iOS · Web PWA",
    status: "Live",
    year: "2026",
    summary:
      "A privacy-first personal medical record and longitudinal vitals application built for tracking personal baselines, health history, and clinician-ready summaries.",
    problem:
      "Patients rarely have an organized, offline-accessible record of their vitals, medication adherence, and longitudinal health checks when consulting clinicians.",
    solution:
      "Architected an offline-first Flutter application with encrypted local SQLite persistence via Drift, strict zero-trust PostgreSQL Row-Level Security on Supabase, and structured vector PDF clinical exports.",
    capabilities: [
      "Encrypted offline-first Drift SQLite & WASM local storage",
      "Longitudinal vitals charting and medication adherence tracking",
      "One-tap clinician-ready vector PDF summary exports",
    ],
    architecture: [
      "Flutter",
      "Riverpod",
      "GoRouter",
      "Drift SQLite",
      "Supabase RLS",
      "PDF Generation",
    ],
    deliverables: [
      "Offline-first encrypted health baseline & vitals log",
      "Zero-trust Supabase Row-Level Security policies",
      "Clinician-ready vector PDF medical history export",
    ],
    imageLayout: "blueprint",
    blueprintModules: [
      { label: "Local Store", detail: "Encrypted Drift SQLite + Web Worker WASM" },
      { label: "Privacy Layer", detail: "Zero-trust Supabase RLS & redaction" },
      { label: "Vitals Engine", detail: "Baseline tracking & adherence logs" },
      { label: "Clinical Export", detail: "Vector PDF health summary reports" },
    ],
    liveUrl: "https://healthbaseai.web.app",
    liveLabel: "healthbaseai.web.app",
  },
];

export interface OtherSystem {
  name: string;
  scope: string;
  stack: string;
  note: string;
  url?: string;
  urlLabel?: string;
}

export const OTHER_SYSTEMS: OtherSystem[] = [
  {
    name: "Thoram Group",
    scope: "Corporate & Digital Platform",
    stack: "Next.js, Firebase Functions, Flutter",
    note: "Multi-division engineering, product catalog, and client intake platform running live.",
    url: "https://thoramgroup.com",
    urlLabel: "thoramgroup.com",
  },
  {
    name: "D-Wealth CRM",
    scope: "Admissions & Student CRM",
    stack: "Next.js, Supabase, Stripe, Playwright",
    note: "Student visa, document tracking, and university application platform live in production.",
    url: "https://dgncrm.com",
    urlLabel: "dgncrm.com",
  },
  {
    name: "Vyza",
    scope: "Cross-Platform Mobile App",
    stack: "Flutter, Riverpod, GoRouter, Firebase",
    note: "Mobile resource hub with real-time authentication, cloud storage sync, and structured navigation.",
  },
  {
    name: "QYENOS",
    scope: "AgTech Web & Mobile",
    stack: "Flutter, Next.js, Cloud Run, Firebase",
    note: "Marketplace connecting farmers, buyers, logistics providers, and agricultural stakeholders.",
  },
];

export interface ServiceOffer {
  id: string;
  category:
    | "Finance"
    | "Education"
    | "Games"
    | "Software"
    | "E-Commerce"
    | "AI Automation";
  tag: string;
  timeline: string;
  title: string;
  desc: string;
  deliverables: string[];
  fullRange: string;
  price: number;
  unit: string;
  cta: string;
}

export interface TemplateProduct {
  id: string;
  tag: string;
  stack: string;
  title: string;
  desc: string;
  includes: string[];
  price: number;
  unit: string;
  cta: string;
  previewUrl?: string;
  previewLabel?: string;
}

export const SERVICE_CATEGORIES = [
  "All",
  "Finance",
  "Education",
  "Games",
  "Software",
  "E-Commerce",
  "AI Automation",
] as const;

export const SHOP_SERVICES: ServiceOffer[] = [
  {
    id: "finance-platform",
    category: "Finance",
    tag: "FINANCE",
    timeline: "3–5 weeks",
    title: "Finance & Fintech Platform",
    desc: "Customer wallets, virtual bank accounts, BVN/KYC onboarding, automated loan or savings schedules, and instant bank payouts under one system.",
    deliverables: [
      "BVN/NIN & document KYC onboarding with approval workflows",
      "Dedicated virtual accounts (DVA) & instant bank transfer payouts",
      "Double-entry wallet ledger preventing duplicate credits or negative balances",
      "Admin reconciliation desk, transaction reversals & CSV/audit exports",
    ],
    fullRange: "From ₦2,500,000",
    price: 1750000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
  {
    id: "education-portal",
    category: "Education",
    tag: "EDUCATION",
    timeline: "10–14 days",
    title: "Education & School Operating Portal",
    desc: "Replace manual fee ledgers and paper result sheets with online tuition collection, automated report cards, attendance tracking, and parent alerts.",
    deliverables: [
      "Role-based access for Proprietors, Bursars, Teachers, and Parents",
      "Paystack term fee billing, part-payment tracking & PDF bank receipts",
      "One-click CA/exam report cards with QR verification against forgery",
      "Weekly class timetables, attendance logs & WhatsApp/SMS parent notices",
    ],
    fullRange: "From ₦1,200,000",
    price: 840000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
  {
    id: "ecommerce-platform",
    category: "E-Commerce",
    tag: "E-COMMERCE",
    timeline: "2–3 weeks",
    title: "E-Commerce & Multi-Vendor Store",
    desc: "Online stores and multi-vendor marketplaces with live inventory sync, Paystack split payouts, rider dispatch, and WhatsApp order notifications.",
    deliverables: [
      "Mobile-first catalog, product variants, promo codes & cart recovery",
      "Live stock deduction, warehouse updates & automatic order receipts",
      "Paystack subaccount split payouts for marketplace vendors & commissions",
      "Delivery tracking, logistics webhooks & daily vendor settlement reports",
    ],
    fullRange: "From ₦1,500,000",
    price: 1050000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
  {
    id: "custom-software",
    category: "Software",
    tag: "SOFTWARE",
    timeline: "2–4 weeks",
    title: "Custom SaaS & Business Software",
    desc: "Web software and mobile apps (iOS & Android) built for multi-team operations, recurring subscriptions, and customer self-service portals.",
    deliverables: [
      "Web app (Next.js) and native Android/iOS mobile builds (Flutter)",
      "Multi-tenant database isolation, audit trails & staff permission roles",
      "Recurring subscriptions, metered usage & invoice automation",
      "Full Git repository, deployment pipeline & 100% IP handover",
    ],
    fullRange: "From ₦1,800,000",
    price: 1260000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
  {
    id: "mobile-web-game",
    category: "Games",
    tag: "GAMES",
    timeline: "2–4 weeks",
    title: "Mobile & Web Game Build",
    desc: "Branded mobile and browser games with player accounts, real-time leaderboards, reward systems, and full Play Store and App Store release.",
    deliverables: [
      "Custom 2D game physics, level progression & 60fps mobile/desktop input",
      "Server-validated high scores, daily streaks & anti-cheat checks",
      "AdMob/rewarded ads, in-app coin purchases & prize claim hooks",
      "Signed Android (.aab), iOS (.ipa) & instant browser deployment",
    ],
    fullRange: "From ₦1,400,000",
    price: 980000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
  {
    id: "ai-automation",
    category: "AI Automation",
    tag: "AI AUTOMATION",
    timeline: "7–14 days",
    title: "AI Agents & Business Automation",
    desc: "Connect WhatsApp, email, and your CRM to AI agents that qualify leads, book appointments, answer product questions, and trigger invoices automatically.",
    deliverables: [
      "WhatsApp Business & web chat agent trained on your catalog, pricing & SOPs",
      "Automated lead qualification synced straight to your CRM or database",
      "Instant payment link generation, invoice alerts & follow-up queues",
      "Live human takeover alerts when a buyer needs manual closing",
    ],
    fullRange: "From ₦850,000",
    price: 595000,
    unit: "70% kickoff deposit",
    cta: "Book Build Slot",
  },
];

export const SHOP_TEMPLATES: TemplateProduct[] = [
  {
    id: "eduthoram-license",
    tag: "SCHOOL ENGINE",
    stack: "Next.js · Supabase · Paystack",
    title: "EduThoram School Portal License",
    desc: "Complete Next.js + Supabase source code for running a school portal with online tuition, grading, timetables, and parent logins.",
    includes: [
      "Multi-role Next.js codebase (Admin, Bursar, Teacher, Parent dashboards)",
      "Supabase PostgreSQL schema, Row-Level Security & Paystack webhooks",
      "PDF report card generator, QR verification & Firebase/Vercel deploy setup",
    ],
    price: 750000,
    unit: "institution license",
    cta: "Buy License",
    previewUrl: "https://eduthoramos.web.app",
    previewLabel: "Preview Live App",
  },
  {
    id: "marketplace-split-kit",
    tag: "E-COMMERCE KIT",
    stack: "Next.js · Supabase · Paystack Split",
    title: "Multi-Vendor Store & Payout Kit",
    desc: "Full marketplace codebase supporting vendor onboarding, inventory management, customer orders, and automated Paystack commission splits.",
    includes: [
      "Storefront, cart, coupon engine & Paystack subaccount checkout",
      "Vendor portal for SKU uploads, stock levels & payout history",
      "Admin order dispute desk & PostgreSQL security policies",
    ],
    price: 650000,
    unit: "commercial license",
    cta: "Buy License",
  },
  {
    id: "ai-saas-boilerplate",
    tag: "AI APP BASE",
    stack: "Next.js · Gemini API · Paystack",
    title: "AI Creative & Automation App Base",
    desc: "Commercial Next.js SaaS codebase for launching paid AI web tools with user credits, streaming API routes, and Paystack billing.",
    includes: [
      "Pre-wired LLM streaming routes, prompt templates & file output storage",
      "User auth, credit wallet deduction & automated Paystack top-ups",
      "Rate-limiting, usage logs & admin revenue metrics",
    ],
    price: 500000,
    unit: "commercial license",
    cta: "Buy License",
  },
  {
    id: "flutter-offline-base",
    tag: "MOBILE BASE",
    stack: "Flutter · Riverpod · Drift SQLite",
    title: "Offline-First Flutter App Architecture",
    desc: "Production Android and iOS Flutter template built for unreliable mobile networks, combining instant local SQLite storage with cloud sync.",
    includes: [
      "Riverpod state architecture, Drift SQLite tables & conflict-safe sync",
      "Firebase/Supabase auth, push notifications & deep linking",
      "Release configs for signed Google Play (.aab) and App Store (.ipa)",
    ],
    price: 450000,
    unit: "commercial license",
    cta: "Buy License",
  },
  {
    id: "tap-escape-kit",
    tag: "GAME SOURCE",
    stack: "HTML5 · Mobile Web · Ad Hooks",
    title: "Tap Escape Arcade Game Source",
    desc: "Complete playable HTML5 and mobile arcade game codebase structured for fast graphic swaps, brand campaigns, or store publishing.",
    includes: [
      "Full game loop, collision/difficulty curve & audio controller",
      "Swappable sprite/UI assets, leaderboard storage & touch controls",
      "Responsive web build + Android/iOS wrapper instructions",
    ],
    price: 380000,
    unit: "commercial license",
    cta: "Buy License",
  },
];
