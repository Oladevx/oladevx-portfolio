export interface FlagshipProject {
  slug: string;
  index: string;
  title: string;
  category: string;
  platforms: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  deliverables: string[];
  image: string;
  secondaryImage?: string;
  imageLayout: "landscape" | "mobile-pair" | "ide-frame";
  liveUrl?: string;
  liveLabel?: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "vibe-coding-codex",
    index: "01",
    title: "Vibe Coding Codex",
    category: "Web App & Coding Platform",
    platforms: "Web App · Mobile App",
    year: "2026",
    summary:
      "An online coding workspace where users write, preview, and deploy real software directly in the browser using Monaco Editor and WebContainers.",
    problem:
      "Beginners and solo builders often give up trying to set up Node, local servers, and deployment tools before they even build their first feature.",
    solution:
      "Built a full browser code editor powered by WebContainers, local IndexedDB storage via Dexie, Firebase accounts, and a companion Flutter mobile app.",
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
    image: "/work/vcc-logo.png",
    imageLayout: "ide-frame",
    liveUrl: "https://vibecodingcodex.com",
    liveLabel: "vibecodingcodex.com",
  },
  {
    slug: "eduthoram-os",
    index: "02",
    title: "EduThoram OS",
    category: "School Management Web & Mobile App",
    platforms: "Web App · Android App",
    year: "2026",
    summary:
      "A complete school software platform for managing student fees, class timetables, transport routes, and report cards from one dashboard.",
    problem:
      "Many schools still rely on paper registers and spreadsheets to track fee payments, build weekly schedules, and compile end-of-term results.",
    solution:
      "Created a Next.js web portal and a Flutter mobile app backed by Supabase, giving school owners, teachers, and parents separate role-based access with Paystack fee payments.",
    architecture: [
      "Next.js 16",
      "React 19",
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
    imageLayout: "landscape",
    liveUrl: "https://eduthoramos.web.app",
    liveLabel: "eduthoramos.web.app",
  },
  {
    slug: "scalewealth-nissie",
    index: "03",
    title: "ScaleWealth & Nissie",
    category: "Real Estate Web & Mobile Platform",
    platforms: "Web · Android · iOS",
    year: "2026",
    summary:
      "A property sales, lead tracking, and agent commission platform built for real estate companies running teams across web and mobile.",
    problem:
      "Real estate agencies regularly lose buyer inquiries in WhatsApp chats and struggle to track inspection visits and partner commissions accurately.",
    solution:
      "Built cross-platform Flutter apps for Android, iOS, and Web connected to Supabase security rules, inspection scheduling, and automated WhatsApp lead handoff.",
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
    title: "Manna Bible",
    category: "Mobile Bible & Devotional App",
    platforms: "Android · iOS · Web",
    year: "2026",
    summary:
      "A clean, offline-ready Bible reading and devotional app featuring a 66-book progress heatmap, daily streaks, and personal study notes.",
    problem:
      "Most scripture apps are slow on poor mobile connections and cluttered with popups that interrupt reading.",
    solution:
      "Built a fast offline-first Flutter app supported by Firebase Cloud Functions, instant book lookup, daily devotional streaks, and a dark reading interface.",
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
];

export const OTHER_SYSTEMS = [
  {
    name: "QYENOS",
    scope: "AgTech Web & Mobile",
    stack: "Flutter · Next.js · Cloud Run · Firebase",
    note: "Platform connecting farmers, buyers, logistics providers, and agricultural stakeholders.",
  },
  {
    name: "HealthBase",
    scope: "Health Records App",
    stack: "Flutter · Riverpod · Drift SQLite · Supabase",
    note: "Offline-capable mobile app for tracking personal health history and records.",
  },
  {
    name: "D-Wealth CRM",
    scope: "Admissions CRM",
    stack: "Next.js · Supabase · Claude API · Capacitor",
    note: "Student visa and university application tracker running live at dgncrm.com.",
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
  proof: string;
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
    proof: "ScaleWealth & D-Wealth Architecture",
    desc: "Wallet systems, savings/investment portals, client onboarding, and verified payment ledgers engineered for clean financial tracking.",
    deliverables: [
      "User accounts, KYC verification & role permissions",
      "Paystack & bank transfer webhook reconciliation",
      "Transaction ledger, statements & exportable audit logs",
      "Executive admin dashboard for payouts & compliance",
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
    proof: "EduThoram OS Engine",
    desc: "A full web and mobile school system for tuition billing, timetable management, grading, and instant parent updates under your own domain.",
    deliverables: [
      "Separate portals for Owners, Staff, Teachers & Parents",
      "Paystack tuition collection with instant bank receipts",
      "Automated CA report cards & QR result verification",
      "Class timetable builder & WhatsApp/SMS parent alerts",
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
    proof: "Next.js · Supabase · Paystack Split",
    desc: "Fast, custom online storefronts and multi-seller marketplaces without monthly Shopify fees or slow third-party templates.",
    deliverables: [
      "Custom storefront optimized for mobile checkout",
      "Inventory, order tracking & automated customer receipts",
      "Paystack subaccounts for instant multi-vendor splits",
      "Seller/admin dashboard for dispatch & sales analytics",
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
    proof: "Vibe Coding Codex & HealthBase",
    desc: "Bespoke web platforms and cross-platform iOS/Android mobile apps built from scratch around your exact business workflow.",
    deliverables: [
      "Next.js web app and/or Flutter mobile apps (iOS + Android)",
      "PostgreSQL / Supabase schema with Row-Level Security",
      "Subscriptions, billing webhooks & customer dashboards",
      "100% client source-code & repository ownership",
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
    proof: "Tap Escape Engine",
    desc: "Responsive 2D arcade, trivia, and interactive games built to run smoothly at 60fps across browsers, Android, and iOS.",
    deliverables: [
      "Custom core game loop, physics & touch/desktop controls",
      "Player profiles, leaderboards & score persistence",
      "Optional rewarded ads, in-app purchases or prize drops",
      "Packaged for Web, Google Play (.aab) & App Store",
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
    proof: "WhatsApp API · Gemini & Claude",
    desc: "Automated customer support, lead qualification, and internal workflows wired directly into your CRM, WhatsApp, and database.",
    deliverables: [
      "24/7 AI WhatsApp & web reception agent trained on your business",
      "Automatic CRM lead capture, scoring & team routing",
      "Custom API pipelines, invoice triggers & follow-up reminders",
      "Human handoff alerts & monitoring dashboard",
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
    desc: "Production school management codebase with multi-role portals, fee billing, timetables, and grading sheets ready to brand and host.",
    includes: [
      "Full Next.js frontend + Supabase SQL schema & RLS policies",
      "Paystack tuition payment & automated receipt webhooks",
      "Deployment guide for Firebase Hosting or Vercel",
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
    desc: "Commercial marketplace source code supporting multiple sellers, product management, order tracking, and Paystack subaccount splits.",
    includes: [
      "Buyer storefront, cart & verified Paystack split checkout",
      "Seller dashboard for inventory, payouts & order updates",
      "Admin moderation panel & PostgreSQL security rules",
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
    desc: "Ready-to-ship Next.js App Router codebase for launching paid AI tools with streaming responses, usage quotas, and Paystack billing.",
    includes: [
      "Streaming LLM API routes + structured prompt pipelines",
      "User authentication, credit/usage tracking & Paystack modal",
      "Dark studio UI ready to customize for your niche",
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
    desc: "Clean Android and iOS app foundation extracted from production builds, designed for fast local storage and reliable cloud sync.",
    includes: [
      "Feature-first Flutter folder structure with Riverpod state",
      "Local Drift SQLite caching + Supabase/Firebase auth hooks",
      "Push notifications & Play Store / App Store build setup",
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
    desc: "Complete playable arcade game kit with responsive touch and desktop controls, level progression, sound hooks, and high-score storage.",
    includes: [
      "Full 60fps game loop & responsive canvas scaling",
      "Clean asset folder for quick sprite/theme reskinning",
      "Leaderboard state & mobile wrapper build notes",
    ],
    price: 380000,
    unit: "commercial license",
    cta: "Buy License",
  },
];
