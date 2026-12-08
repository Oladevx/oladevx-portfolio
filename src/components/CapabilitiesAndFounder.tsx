"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    tag: "WEB & SAAS SYSTEMS",
    title: "Production Web Platforms & Collaborative Tools",
    desc: "Multi-tenant portals, browser IDEs, and executive operations software architected for speed, strict role isolation, and zero-downtime releases.",
    deliverables: [
      "Next.js App Router, React 19 & TypeScript",
      "PostgreSQL Schema Design & Row-Level Security (RLS)",
      "Browser Runtimes (Monaco Editor & WebContainers)",
      "Multi-Role Staff, Admin & Client Portals",
    ],
  },
  {
    num: "02",
    tag: "MOBILE ENGINEERING",
    title: "Native iOS & Android Apps (Flutter)",
    desc: "Cross-platform mobile apps running at 60fps with offline-first local storage so users keep working smoothly on unreliable mobile connections.",
    deliverables: [
      "Flutter + Riverpod Feature Architecture",
      "Offline Drift SQLite Storage & Background Sync",
      "Push Notifications, Deep Links & Audio/Media",
      "Signed Play Store (.aab) & App Store (.ipa) Publishing",
    ],
  },
  {
    num: "03",
    tag: "FINTECH & PAYMENTS",
    title: "Ledgers, Wallets & Automated Settlement",
    desc: "Financial infrastructure engineered against duplicate credits, webhook race conditions, and manual reconciliation across marketplaces and client portals.",
    deliverables: [
      "Paystack & Stripe Checkout, Splits & Subaccounts",
      "Dedicated Virtual Accounts (DVA) & Bank Payouts",
      "Double-Entry Wallet Ledgers & Webhook Verification",
      "Automated PDF Receipts, QR Verification & Exports",
    ],
  },
  {
    num: "04",
    tag: "AI & AUTOMATION",
    title: "LLM Pipelines, WhatsApp Agents & Cloud APIs",
    desc: "Production AI assistants and event-driven backend workflows wired directly into WhatsApp Business, CRMs, and live transaction databases.",
    deliverables: [
      "Gemini & Claude API Streaming & Structured Output",
      "WhatsApp Business Agents & CRM Lead Routing",
      "Firebase Cloud Functions, Cron & Webhook Pipelines",
      "Human Handoff Alerts & Operational Telemetry",
    ],
  },
];

const PROOF_POINTS = [
  {
    label: "Live Systems",
    value: "4+ Deployed",
    detail: "vibecodingcodex.com, eduthoramos.web.app, dgncrm.com, ScaleWealth",
  },
  {
    label: "Build Targets",
    value: "Web · iOS · Android",
    detail: "Production Next.js apps plus signed .aab, .ipa & .apk releases",
  },
  {
    label: "Client Handover",
    value: "100% Ownership",
    detail: "Full Git repository, database schema, deployment pipeline & IP",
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
                Production Systems.
              </h2>
            </div>
            <p className="max-w-lg text-sm sm:text-base text-black/75 leading-relaxed">
              From database architecture and payment ledgers to native mobile apps
              and AI automation, every layer is designed and shipped in-house for
              real production traffic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="flex flex-col justify-between rounded-2xl border border-black/10 bg-black/[0.025] p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs">
                    <span className="font-bold text-signal">{cap.num}</span>
                    <span className="uppercase tracking-wider text-black/50">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-obsidian">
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
              I work directly with founders, startups, and companies to turn complex
              product specs into deployed web platforms, iOS and Android apps, and
              automated financial systems. You work straight with the engineer writing
              the architecture, shipping releases, and handing over clean repositories
              with 100% source ownership.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-black/15 py-5">
              {PROOF_POINTS.map((point) => (
                <div key={point.label} className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-black/50">
                    {point.label}
                  </div>
                  <div className="font-display text-lg font-extrabold text-obsidian">
                    {point.value}
                  </div>
                  <div className="text-xs text-black/65 leading-snug">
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
