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

export const SHOP_ITEMS = [
  {
    id: "saas-core",
    tag: "STARTER CODE",
    title: "Next.js & Supabase SaaS Starter",
    price: 85000,
    unit: "one-time license",
    desc: "Clean starter codebase with user authentication, team roles, Supabase Row-Level Security, and dashboard layout ready for customization.",
    cta: "Buy Starter",
  },
  {
    id: "arch-audit",
    tag: "REVIEW",
    title: "App & Codebase Audit",
    price: 150000,
    unit: "per review",
    desc: "Thorough review of your existing web or mobile app covering database queries, security rules, speed bottlenecks, and a clear fix list.",
    cta: "Book Audit",
  },
  {
    id: "paystack-setup",
    tag: "INTEGRATION",
    title: "Paystack & Subaccount Setup",
    price: 120000,
    unit: "setup fee",
    desc: "Complete Paystack checkout integration with webhook verification, automatic receipts, and split payouts for marketplaces or multi-vendor apps.",
    cta: "Order Setup",
  },
  {
    id: "cto-retainer",
    tag: "RETAINER",
    title: "Monthly Developer Retainer",
    price: 450000,
    unit: "monthly (10 hrs)",
    desc: "Ongoing development support, new feature builds, code reviews, and technical guidance directly with Olamide each month.",
    cta: "Subscribe",
  },
];
