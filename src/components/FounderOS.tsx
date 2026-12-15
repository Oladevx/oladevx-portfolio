"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";

const VENTURE_TRACKS = [
  {
    name: "VibeCodingCodex",
    domain: "Education & Browser IDE",
    state: "Live",
    role: "Founder & Product Builder",
    summary: "Interactive browser coding studio & AI engineering curriculum.",
    slug: "vibe-coding-codex",
  },
  {
    name: "EduThoram OS",
    domain: "Education Operations",
    state: "Live",
    role: "Founder & Systems Architect",
    summary: "Role-based school ops, grading, timetables, and Paystack billing.",
    slug: "eduthoram-os",
  },
  {
    name: "ScaleWealth & Nissie",
    domain: "Real Estate Tech",
    state: "Production",
    role: "Product & Mobile Architect",
    summary: "Cross-platform property pipeline, inspections, and commission engine.",
    slug: "scalewealth-nissie",
  },
  {
    name: "HealthBase",
    domain: "Digital Health",
    state: "Release Ready",
    role: "Creator & Mobile Engineer",
    summary: "Offline-first personal medical records, vitals, and clinician PDFs.",
    slug: "healthbase",
  },
  {
    name: "Manna Holy Bible",
    domain: "Faith & Study",
    state: "Release Ready",
    role: "Creator & Flutter Engineer",
    summary: "Offline scripture reading, 66-book study heatmap, and daily notes.",
    slug: "manna-bible",
  },
];

const ARCHITECTURES = [
  {
    id: "fintech",
    label: "Fintech & Wallets",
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
      "Row-Level Security (RLS) isolates every tenant and account ledger",
      "Webhook HMAC signature checks before any balance mutation",
    ],
  },
  {
    id: "ai",
    label: "AI Agents & Automation",
    summary:
      "Production AI workflows that take structured action on real business data instead of acting as generic chat wrappers.",
    pipeline: [
      { step: "Intake Channel", detail: "WhatsApp Business, Web UI or Webhook" },
      { step: "Context & RAG", detail: "pgvector retrieval + live CRM lookup" },
      { step: "Agent Runtime", detail: "Claude / Gemini tool-calling & MCP servers" },
      { step: "Execution", detail: "Quote, booking or CRM update + human alert" },
    ],
    guarantees: [
      "Schema-validated JSON outputs with Zod before DB writes",
      "Automatic fallback handoff to WhatsApp or team inbox when needed",
      "Usage quotas, latency logging & Playwright verification flows",
    ],
  },
  {
    id: "mobile",
    label: "Offline-First Mobile",
    summary:
      "Native iOS and Android apps built to respond instantly offline and sync reliably when connectivity returns.",
    pipeline: [
      { step: "60fps UI", detail: "Flutter + Riverpod state & GoRouter" },
      { step: "Local Store", detail: "Drift SQLite / SQFlite encrypted persistence" },
      { step: "Sync Engine", detail: "Conflict-safe delta sync + FCM push hooks" },
      { step: "Store Release", detail: "Signed Google Play .aab & App Store .ipa" },
    ],
    guarantees: [
      "Zero loading blockers on slow 3G or offline mobile networks",
      "Background audio, local cache invalidation & deep links",
      "Single Dart codebase shipping iOS, Android & Desktop builds",
    ],
  },
  {
    id: "web",
    label: "Web & Browser Runtimes",
    summary:
      "High-complexity browser software—from live in-browser coding sandboxes to multi-tenant commercial platforms.",
    pipeline: [
      { step: "Studio UI", detail: "Next.js + React + TypeScript" },
      { step: "Local Runtime", detail: "WebContainers Node boot + Monaco Editor" },
      { step: "Client Cache", detail: "Dexie IndexedDB + Zustand reactive state" },
      { step: "Cloud Edge", detail: "GitHub Actions CI/CD to Firebase / Cloud Run" },
    ],
    guarantees: [
      "Instant multi-file code execution right inside the browser tab",
      "Automated E2E verification with Playwright & Jest",
      "Static export or containerized Docker Cloud Run scaling",
    ],
  },
];

const OPERATING_RULES = [
  {
    code: "OS-01",
    title: "Problem Before Stack",
    note: "Every product in the ecosystem starts as an operational bottleneck—never as a random template chasing a trend.",
  },
  {
    code: "OS-02",
    title: "Zero-Trust Data Boundaries",
    note: "Multi-tenant Row-Level Security, idempotent billing webhooks, and encrypted local storage are baseline defaults.",
  },
  {
    code: "OS-03",
    title: "Weekly Verifiable Staging",
    note: "Working preview URLs and installable mobile builds replace vague status updates throughout delivery.",
  },
  {
    code: "OS-04",
    title: "100% Ownership Handover",
    note: "Clients receive full source repositories, schema documentation, and deployment pipelines with zero lock-in.",
  },
];

export default function FounderOS() {
  const [view, setView] = useState<"ecosystem" | "blueprints" | "principles">("ecosystem");
  const [activeArchId, setActiveArchId] = useState(ARCHITECTURES[0].id);

  const activeArch =
    ARCHITECTURES.find((a) => a.id === activeArchId) || ARCHITECTURES[0];

  return (
    <section
      id="founder-os"
      className="bg-pitch text-paper py-20 sm:py-28 border-b border-[var(--line-dark)] editorial-grid-dark"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--line-dark)] pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-crimson font-semibold">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Founder OS — Oladevx Operating System</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-paper">
              How the Ecosystem Is Built &amp; Governed.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-pitch-muted leading-relaxed">
            Founder OS is the internal operating framework behind Oladevx—connecting
            active products, reusable system architectures, and client delivery rules.
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Founder OS views"
          className="inline-flex flex-wrap border border-white/15 bg-pitch-surface p-1"
        >
          {[
            { id: "ecosystem" as const, label: "01 · Venture Matrix" },
            { id: "blueprints" as const, label: "02 · System Blueprints" },
            { id: "principles" as const, label: "03 · Operating Rules" },
          ].map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setView(tab.id)}
                className={`min-h-[44px] px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-crimson text-white font-semibold"
                    : "text-pitch-muted hover:text-paper"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* VIEW 1: Venture Matrix */}
        {view === "ecosystem" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VENTURE_TRACKS.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group border border-white/15 bg-pitch-surface p-6 flex flex-col justify-between gap-6 hover:border-crimson transition-colors duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-crimson font-semibold uppercase tracking-wider">
                      {item.domain}
                    </span>
                    <span className="px-2 py-0.5 border border-white/15 text-pitch-muted">
                      {item.state}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-paper group-hover:text-crimson transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-pitch-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-pitch-muted">
                  <span>{item.role}</span>
                  <span className="inline-flex items-center gap-1 text-paper group-hover:text-crimson transition-colors">
                    Inspect <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* VIEW 2: Interactive System Blueprints */}
        {view === "blueprints" && (
          <div className="border border-white/15 bg-pitch-surface p-6 sm:p-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="font-mono text-xs uppercase tracking-wider text-pitch-muted">
                Select Domain Architecture
              </div>
              <div className="flex flex-wrap gap-2">
                {ARCHITECTURES.map((arch) => (
                  <button
                    key={arch.id}
                    type="button"
                    onClick={() => setActiveArchId(arch.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                      activeArch.id === arch.id
                        ? "border-crimson bg-crimson text-white font-semibold"
                        : "border-white/15 bg-pitch text-pitch-muted hover:text-paper"
                    }`}
                  >
                    {arch.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-base text-pitch-muted max-w-3xl leading-relaxed">
              {activeArch.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeArch.pipeline.map((node, idx) => (
                <div
                  key={node.step}
                  className="border border-white/15 bg-pitch p-5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-crimson">
                    <span>STAGE 0{idx + 1}</span>
                    {idx < activeArch.pipeline.length - 1 && (
                      <ArrowRight
                        className="w-3.5 h-3.5 text-pitch-muted hidden lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="font-display text-lg font-bold text-paper">
                    {node.step}
                  </div>
                  <div className="text-xs sm:text-sm text-pitch-muted leading-relaxed">
                    {node.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-5 space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-wider text-pitch-muted">
                Engineering Guarantees
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeArch.guarantees.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-2.5 text-sm text-paper/90"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-crimson shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* VIEW 3: Operating Rules */}
        {view === "principles" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {OPERATING_RULES.map((rule) => (
              <div
                key={rule.code}
                className="border border-white/15 bg-pitch-surface p-6 sm:p-8 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-crimson tracking-wider">
                  {rule.code}
                </div>
                <h3 className="font-display text-2xl font-bold text-paper">
                  {rule.title}
                </h3>
                <p className="text-sm sm:text-base text-pitch-muted leading-relaxed">
                  {rule.note}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
