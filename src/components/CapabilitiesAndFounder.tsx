"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    tag: "WEB, SAAS & 3D",
    title: "Web Apps, SaaS & Interactive Workspaces",
    desc: "Multi-tenant SaaS products, browser IDEs, analytics portals, and 3D interfaces built for speed, strict role isolation, and real team workflows.",
    deliverables: [
      "Next.js 16, React 19, TypeScript & Tailwind CSS",
      "Three.js / WebGL, GSAP, Lenis & Recharts Dashboards",
      "Browser Runtimes (Monaco Editor, WebContainers, Dexie)",
      "Zustand State, Zod Validation & Multi-Tenant Auth",
    ],
  },
  {
    num: "02",
    tag: "MOBILE & DESKTOP",
    title: "iOS, Android & Desktop Applications",
    desc: "Cross-platform mobile and desktop applications running at 60fps with offline-first local databases and clean Play Store / App Store releases.",
    deliverables: [
      "Flutter (iOS, Android & Desktop) & React Native",
      "Riverpod State, GoRouter & Offline Drift / SQFlite Sync",
      "FCM Push Notifications, Biometrics & Background Audio",
      "Capacitor Builds, Play Store (.aab) & App Store (.ipa)",
    ],
  },
  {
    num: "03",
    tag: "AI & AGENTS",
    title: "AI Systems, MCP & Workflow Automation",
    desc: "Production AI agents, tool-calling servers, and WhatsApp/CRM reception pipelines wired directly into your live business databases.",
    deliverables: [
      "Claude, Gemini & OpenAI Streaming & Structured Output",
      "MCP Servers, Autonomous Pipelines & RAG (pgvector)",
      "WhatsApp Business Agents, Lead Scoring & Auto-Routing",
      "Playwright Browser Automation & Scheduled Workers",
    ],
  },
  {
    num: "04",
    tag: "FINTECH & PAYMENTS",
    title: "Wallets, Ledgers & Banking Rails",
    desc: "Financial infrastructure engineered against duplicate credits, webhook race conditions, and manual reconciliation across marketplaces and portals.",
    deliverables: [
      "Paystack, Stripe, Flutterwave & Split Subaccounts",
      "Dedicated Virtual Accounts (DVA) & Instant Transfers",
      "Double-Entry Wallet Ledgers & Idempotent Webhooks",
      "KYC / BVN Onboarding, PDF Receipts & Audit Exports",
    ],
  },
  {
    num: "05",
    tag: "BACKEND & CLOUD",
    title: "Scalable APIs, NestJS & Cloud Infra",
    desc: "Modular REST APIs, real-time sockets, and containerized cloud backends built with strict automated testing and predictable deployments.",
    deliverables: [
      "NestJS 11, Node 24, Express, Python (FastAPI) & Functions",
      "PostgreSQL, Supabase RLS, Firestore, Redis & Prisma",
      "Docker, GitHub Actions CI/CD, Cloud Run & Firebase",
      "Jest, Supertest, Playwright E2E & Rate Limiting",
    ],
  },
  {
    num: "06",
    tag: "GAMES & CUSTOM TOOLS",
    title: "Games, Extensions & Custom Utility Software",
    desc: "Whatever custom product or tool a client wants shipped — from 60fps mobile and browser games to Chrome extensions, bots, and internal CLIs.",
    deliverables: [
      "60fps 2D Canvas Games, Physics & Live Leaderboards",
      "Chrome Extensions, Scrapers & CLI Automation Tools",
      "AdMob, In-App Purchases & Custom Telemetry Events",
      "Maps, Twilio, Resend & Custom Webhook Integrations",
    ],
  },
];

const ARCHITECTURES = [
  {
    id: "fintech",
    label: "01 · Fintech & Wallets",
    summary:
      "Built for payment platforms, digital wallets, and multi-vendor marketplaces that cannot afford race conditions or leaked balances.",
    pipeline: [
      { step: "Client App", detail: "Next.js / Flutter UI + Zod validation" },
      { step: "API & Auth", detail: "NestJS / Supabase + JWT & Role Guards" },
      { step: "Double Ledger", detail: "PostgreSQL atomic lock + RLS audit trail" },
      { step: "Settlement", detail: "Idempotent Paystack/Stripe webhook + PDF receipt" },
    ],
    guarantees: [
      "Idempotency keys prevent double-crediting under retry storms",
      "Row-Level Security (RLS) isolates every tenant & account ledger",
      "Webhook HMAC signature checks before any balance mutation",
    ],
    stack: ["NestJS 11", "PostgreSQL", "Supabase RLS", "Paystack", "Stripe", "Zod"],
  },
  {
    id: "ai",
    label: "02 · AI Agents & MCP",
    summary:
      "Production AI workflows that take action on real business data instead of generic chat wrappers.",
    pipeline: [
      { step: "Intake Channel", detail: "WhatsApp Business, Web UI or Webhook" },
      { step: "Context & RAG", detail: "pgvector retrieval + live CRM lookup" },
      { step: "Agent Runtime", detail: "Claude / Gemini tool-calling & MCP servers" },
      { step: "Execution", detail: "Quote, booking or CRM update + human alert" },
    ],
    guarantees: [
      "Schema-validated JSON outputs with Zod before DB writes",
      "Automatic fallback handoff to WhatsApp or Slack when confidence drops",
      "Usage quotas, latency logging & Playwright verification flows",
    ],
    stack: ["Claude / Gemini", "MCP Servers", "pgvector", "FastAPI", "Playwright", "WhatsApp API"],
  },
  {
    id: "mobile",
    label: "03 · Offline-First Mobile",
    summary:
      "Native iOS and Android apps built to respond instantly offline and sync reliably when connectivity returns.",
    pipeline: [
      { step: "60fps UI", detail: "Flutter + Riverpod state & GoRouter" },
      { step: "Local Store", detail: "Drift SQLite / SQFlite encrypted persistence" },
      { step: "Sync Engine", detail: "Conflict-safe delta sync + FCM push hooks" },
      { step: "Store Release", detail: "Signed Google Play .aab & App Store .ipa" },
    ],
    guarantees: [
      "Zero loading blockers on slow 3G/offline mobile networks",
      "Background audio, local cache invalidation & deep links",
      "Single Dart codebase shipping iOS, Android & Desktop builds",
    ],
    stack: ["Flutter", "Riverpod", "GoRouter", "Drift SQLite", "SQFlite", "FCM Push"],
  },
  {
    id: "web",
    label: "04 · Web & Browser Runtimes",
    summary:
      "High-complexity browser software—from live in-browser coding sandboxes to 3D interactive studios.",
    pipeline: [
      { step: "Studio UI", detail: "Next.js 16 + React 19 + Three.js / GSAP" },
      { step: "Local Runtime", detail: "WebContainers Node boot + Monaco Editor" },
      { step: "Client Cache", detail: "Dexie IndexedDB + Zustand reactive state" },
      { step: "Cloud Edge", detail: "GitHub Actions CI/CD -> Firebase / Cloud Run" },
    ],
    guarantees: [
      "Instant multi-file code execution right inside the browser tab",
      "Automated E2E verification with Playwright & Jest",
      "Static export or containerized Docker Cloud Run scaling",
    ],
    stack: ["Next.js 16", "React 19", "Monaco Editor", "WebContainers", "Dexie", "Three.js"],
  },
];

const TECH_STACK = [
  {
    group: "Frontend, 3D & Workspaces",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Three.js / WebGL",
      "GSAP",
      "Lenis",
      "Zustand",
      "Recharts",
      "Monaco Editor",
      "WebContainers API",
      "Dexie IndexedDB",
    ],
  },
  {
    group: "Mobile, Desktop & Games",
    items: [
      "Flutter (iOS / Android / Desktop)",
      "Dart",
      "React Native",
      "Riverpod",
      "GoRouter",
      "Drift SQLite",
      "SQFlite",
      "Capacitor",
      "FCM Push Notifications",
      "HTML5 Canvas / Audio",
    ],
  },
  {
    group: "Backend, Testing & Cloud",
    items: [
      "Node 24",
      "NestJS 11",
      "Express",
      "Python / FastAPI",
      "PostgreSQL",
      "Supabase RLS",
      "Firebase Functions",
      "Redis",
      "Prisma",
      "Zod",
      "Playwright E2E",
      "Jest / Supertest",
      "Docker",
      "Cloud Run",
    ],
  },
  {
    group: "AI, Automation & Payments",
    items: [
      "Claude / Gemini / OpenAI",
      "MCP Servers",
      "RAG / pgvector",
      "WhatsApp Business API",
      "Paystack & Subaccounts",
      "Stripe Connect",
      "Google Auth Library",
      "GitHub Actions CI/CD",
    ],
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Schema & Architecture",
    desc: "Database tables, API contracts, security rules, and system flow locked before the first line of UI.",
  },
  {
    step: "02",
    title: "Weekly Live Staging",
    desc: "Real preview URLs and installable test builds (.apk / TestFlight) every week — zero black-box delays.",
  },
  {
    step: "03",
    title: "Security, E2E & Store QA",
    desc: "Webhook signature checks, PostgreSQL RLS verification, Playwright/Jest runs, and store submission handling.",
  },
  {
    step: "04",
    title: "Full Repo & IP Handover",
    desc: "Clean Git history, environment documentation, and CI/CD pipelines transferred 100% under your ownership.",
  },
];

const PROOF_POINTS = [
  {
    label: "Live Systems",
    value: "8+ Deployed",
    detail:
      "vibecodingcodex.com, thoramgroup.com, eduthoramos.web.app, dgncrm.com, Vyza, ScaleWealth & Nissie Ideal Shelters",
  },
  {
    label: "Build Targets",
    value: "Web · iOS · Android · AI",
    detail: "Custom SaaS, games, extensions, AI agents plus signed .aab, .ipa & .apk builds",
  },
  {
    label: "Client Handover",
    value: "100% Ownership",
    detail: "Full Git repository, database schema, deployment pipeline & source code",
  },
];

export default function CapabilitiesAndFounder() {
  const [activeArchId, setActiveArchId] = useState(ARCHITECTURES[0].id);
  const activeArch =
    ARCHITECTURES.find((a) => a.id === activeArchId) || ARCHITECTURES[0];

  return (
    <section
      id="studio"
      className="bg-bone text-obsidian border-y border-black/10 py-20 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Capabilities Header & 6 Pillars */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/15 pb-10 mb-12 sm:mb-14">
            <div className="min-w-0">
              <div className="text-xs font-mono uppercase tracking-widest text-signal font-semibold mb-3">
                Engineering &amp; Capabilities
              </div>
              <h2 className="font-display text-[clamp(2rem,8vw,3.75rem)] sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] break-words">
                Built For Any Stack.
              </h2>
            </div>
            <p className="max-w-lg text-sm sm:text-base text-black/75 leading-relaxed">
              Web platforms, mobile apps, AI agents, payment rails, games, or
              internal business tools — architected cleanly from database schema
              straight through to live launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="flex flex-col justify-between rounded-2xl border border-black/10 bg-black/[0.025] p-6 sm:p-7 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs">
                    <span className="font-bold text-signal">{cap.num}</span>
                    <span className="uppercase tracking-wider text-black/50">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-obsidian">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-black/75 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-black/10 pt-4 font-mono text-xs text-black/80">
                  {cap.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-signal font-bold shrink-0">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive System Architecture Explorer */}
        <div className="rounded-3xl bg-obsidian text-bone border border-black/15 p-6 sm:p-10 space-y-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-signal">
                <Layers className="w-3.5 h-3.5" />
                <span>Interactive Architecture Blueprints</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-bone">
                How Systems Are Engineered Under The Hood.
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {ARCHITECTURES.map((arch) => (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => setActiveArchId(arch.id)}
                  className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    activeArch.id === arch.id
                      ? "bg-signal text-obsidian font-semibold"
                      : "border border-white/15 bg-carbon text-bone/70 hover:border-white/35 hover:text-bone"
                  }`}
                >
                  {arch.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm sm:text-base text-bone/75 max-w-3xl leading-relaxed">
            {activeArch.summary}
          </p>

          {/* 4-stage pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeArch.pipeline.map((node, idx) => (
              <div
                key={node.step}
                className="relative rounded-xl border border-white/[0.1] bg-carbon p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-signal">
                  <span>STAGE 0{idx + 1}</span>
                  {idx < activeArch.pipeline.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-bone/35 hidden lg:block" />
                  )}
                </div>
                <div className="font-display text-lg font-bold text-bone">
                  {node.step}
                </div>
                <div className="text-xs text-bone/65 leading-relaxed">
                  {node.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-t border-white/[0.08] pt-6">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-bone/45">
                Production Guarantees
              </div>
              <ul className="space-y-2">
                {activeArch.guarantees.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-bone/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-bone/45">
                Architecture Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {activeArch.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-obsidian px-3 py-1.5 text-xs font-mono text-bone/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Production Technology Directory */}
        <div className="rounded-2xl border border-black/15 bg-black/[0.03] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
            <div className="text-xs font-mono uppercase tracking-widest text-obsidian font-bold">
              Full Production Technology Stack
            </div>
            <div className="text-xs font-mono text-black/55">
              WEB · MOBILE · BACKEND · AI · PAYMENTS
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECH_STACK.map((row) => (
              <div key={row.group} className="space-y-2.5">
                <div className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
                  {row.group}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-black/15 bg-white/80 px-2.5 py-1 text-[11px] font-mono font-medium text-obsidian"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Engineering Delivery Protocol */}
        <div className="space-y-8 border-t border-black/15 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-signal font-semibold mb-2">
                Delivery Protocol
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
                How Engagements Ship.
              </h3>
            </div>
            <p className="text-sm text-black/70 max-w-md">
              Structured weekly milestones with real preview environments and zero agency black-box handoffs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-obsidian pt-5 space-y-2.5"
              >
                <div className="font-mono text-xs font-bold text-signal">
                  {item.step}
                </div>
                <div className="font-display text-lg font-bold text-obsidian">
                  {item.title}
                </div>
                <p className="text-xs text-black/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder & Proof Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-black/15 pt-16 sm:pt-20">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-2xl border border-black/15 bg-black/5">
              <img
                src="/work/founder.jpg"
                alt="Olamide Stephen"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-7 min-w-0">
            <div className="text-xs font-mono uppercase tracking-widest text-signal font-semibold">
              Founder &amp; Lead Engineer
            </div>
            <h3 className="font-display text-[clamp(1.85rem,7vw,3rem)] sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
              Olamide Stephen.
            </h3>
            <p className="text-base text-black/75 leading-relaxed max-w-2xl">
              I work directly with founders, startups, and enterprises to turn ambitious
              ideas into custom software — whether that means a full SaaS platform, a
              native iOS and Android app, an AI automation agent, a fintech ledger, or a
              bespoke internal tool. Every layer from architecture and UI craft to store
              launch is shipped cleanly with 100% source ownership.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-black/15 py-5">
              {PROOF_POINTS.map((point) => (
                <div key={point.label} className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-black/50">
                    {point.label}
                  </div>
                  <div className="font-display text-lg font-extrabold text-obsidian">
                    {point.value}
                  </div>
                  <div className="text-xs text-black/65 leading-relaxed">
                    {point.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-bone hover:bg-signal hover:text-obsidian transition-colors"
              >
                <span>Services &amp; Store</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/2349067914511?text=Hello%20Olamide,%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-obsidian px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-bone transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
