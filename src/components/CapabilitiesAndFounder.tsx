"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    tag: "WEB, SAAS & 3D",
    title: "Web Apps, SaaS & Interactive Platforms",
    desc: "Customer portals, multi-tenant SaaS products, browser workspaces, and custom internal dashboards engineered to handle real business logic.",
    deliverables: [
      "Next.js 16, React 19, TypeScript & Tailwind CSS",
      "Three.js / WebGL, GSAP & Interactive Canvas Interfaces",
      "In-Browser Runtimes (Monaco Editor, WebContainers, PWAs)",
      "Multi-Tenant Isolation, SSO Auth & Role Permissions",
    ],
  },
  {
    num: "02",
    tag: "MOBILE & DESKTOP",
    title: "iOS, Android & Cross-Platform Apps",
    desc: "High-framerate mobile and desktop apps built with offline-first local storage so users stay productive even on slow or unstable networks.",
    deliverables: [
      "Flutter (iOS, Android, Web & Desktop) & React Native",
      "Offline SQLite / Drift Caching & Conflict-Safe Sync",
      "Push Notifications, Biometrics, Maps & Media Playback",
      "Capacitor Builds, Play Store (.aab) & App Store (.ipa)",
    ],
  },
  {
    num: "03",
    tag: "AI & AGENTS",
    title: "AI Systems, RAG & Business Automation",
    desc: "Production AI agents, document intelligence, and WhatsApp/CRM pipelines wired straight into your live customer and database workflows.",
    deliverables: [
      "Claude, Gemini & OpenAI Tool-Calling & Streaming APIs",
      "MCP Servers, Autonomous Workflows & RAG (pgvector)",
      "WhatsApp Business Agents, Lead Scoring & Auto-Routing",
      "Scheduled Jobs, Queue Workers & Human Handoff Alerts",
    ],
  },
  {
    num: "04",
    tag: "FINTECH & PAYMENTS",
    title: "Wallets, Ledgers & Payment Infrastructure",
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
    title: "APIs, Databases & Cloud Architecture",
    desc: "Clean backend services, real-time sockets, and containerized cloud deployments designed for security, reliability, and team handoff.",
    deliverables: [
      "Node.js, NestJS, Python (FastAPI) & Serverless Functions",
      "PostgreSQL, Supabase RLS, Firestore, Redis & Prisma",
      "Docker, GitHub Actions CI/CD, Cloud Run & Firebase",
      "Real-Time WebSockets, Rate Limiting & Data Exports",
    ],
  },
  {
    num: "06",
    tag: "GAMES & CUSTOM TOOLS",
    title: "Games, Extensions & Custom Utility Software",
    desc: "Whatever custom product or tool your business needs — from 60fps browser and mobile games to Chrome extensions, scrapers, and internal CLIs.",
    deliverables: [
      "60fps 2D Canvas Games, Physics & Live Leaderboards",
      "Chrome Extensions, Automation Bots & CLI Utilities",
      "AdMob, In-App Purchases & Custom Event Analytics",
      "Third-Party Integrations (Google Maps, Twilio, Resend)",
    ],
  },
];

const TECH_STACK = [
  {
    group: "Frontend & UI",
    items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Three.js / WebGL", "GSAP", "Monaco Editor"],
  },
  {
    group: "Mobile & Games",
    items: ["Flutter", "Dart", "React Native", "Riverpod", "Drift SQLite", "Capacitor", "HTML5 Canvas"],
  },
  {
    group: "Backend & Cloud",
    items: ["Node.js", "NestJS", "Python / FastAPI", "PostgreSQL", "Supabase RLS", "Firebase", "Redis", "Docker", "Cloud Run"],
  },
  {
    group: "AI & Payments",
    items: ["Claude / Gemini / OpenAI", "MCP Servers", "RAG / pgvector", "WhatsApp API", "Paystack", "Stripe", "GitHub Actions"],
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
  return (
    <section
      id="studio"
      className="bg-bone text-obsidian border-y border-black/10 py-20 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Capabilities */}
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

          {/* Full Technology Matrix */}
          <div className="mt-12 rounded-2xl border border-black/10 bg-black/[0.025] p-6 sm:p-8 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-black/55 font-semibold">
              Core &amp; Modern Technologies
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {TECH_STACK.map((row) => (
                <div key={row.group} className="space-y-2.5">
                  <div className="text-xs font-mono font-semibold text-signal uppercase tracking-wider">
                    {row.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {row.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/15 bg-white/70 px-3 py-1 text-[11px] font-mono text-obsidian"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
