"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const SERVICES = [
  {
    num: "01",
    id: "software",
    title: "Software Development",
    headline:
      "Building web applications, mobile applications and custom software solutions that solve real problems.",
    idealFor:
      "Founders launching new digital products, teams replacing disconnected spreadsheets, and businesses needing Android, iOS, or multi-tenant SaaS platforms.",
    outcomes: [
      "Custom web software (Next.js, React, TypeScript) built around your exact operations",
      "Cross-platform iOS and Android apps (Flutter) with offline-first local storage",
      "Role-isolated databases, audit trails, and integrated Paystack or Stripe billing",
    ],
    ecosystemProof: "EduThoram OS, HealthBase, ScaleWealth & Nissie",
    enquiryValue: "Software Development",
  },
  {
    num: "02",
    id: "websites",
    title: "Website Development",
    headline:
      "Creating modern, responsive and high-performance websites for businesses, brands and individuals.",
    idealFor:
      "Companies and professionals outgrowing generic templates who need authority, clear storytelling, fast load speed, and measurable client enquiries.",
    outcomes: [
      "Distinctive editorial layouts engineered from your brand identity and audience",
      "Mobile-first responsiveness, accessible navigation, and search-ready structure",
      "Clean static or dynamic deployment with direct booking, store, or enquiry flows",
    ],
    ecosystemProof: "Thoram Group, VibeCodingCodex, Oladevx",
    enquiryValue: "Website Development",
  },
  {
    num: "03",
    id: "automation",
    title: "Business Automation",
    headline:
      "Helping businesses streamline repetitive processes, improve workflows and operate more efficiently through technology.",
    idealFor:
      "Growing operations losing hours to manual WhatsApp follow-ups, fee/commission tracking, PDF document generation, or fragmented lead routing.",
    outcomes: [
      "AI-assisted customer intake and WhatsApp/CRM lead qualification pipelines",
      "Automated invoicing, payment reconciliation, and structured PDF/CSV reporting",
      "Scheduled background workers and reliable webhook integrations with human handoff",
    ],
    ecosystemProof: "D-Wealth CRM, ScaleWealth Lead Routing, EduThoram Billing",
    enquiryValue: "Business Automation",
  },
  {
    num: "04",
    id: "consulting",
    title: "Technology Consulting",
    headline:
      "Helping founders and businesses understand their technology options, structure digital products and make better technical decisions.",
    idealFor:
      "Non-technical founders scoping an MVP, organizations evaluating build-vs-buy trade-offs, or teams stabilizing existing software before scaling.",
    outcomes: [
      "Clear product scoping, system architecture blueprints, and milestone roadmaps",
      "Pragmatic stack, database security, and payment infrastructure recommendations",
      "Codebase audits, release readiness reviews, and technical risk reduction",
    ],
    ecosystemProof: "Thoram Group Advisory & Studio Architecture Audits",
    enquiryValue: "Technology Consulting",
  },
];

export default function ServicesSection({
  onSelectEnquiry,
}: {
  onSelectEnquiry?: (serviceName: string) => void;
}) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const active = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  const handleDiscuss = () => {
    if (onSelectEnquiry) {
      onSelectEnquiry(active.enquiryValue);
    }
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="bg-stone py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-black/15 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              What I Do
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
              Technology That Moves Ideas Forward.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-ink-muted leading-relaxed">
            Select a practice area below to inspect how we scope, structure, and deliver
            practical outcomes.
          </p>
        </div>

        {/* Differentiated interactive split view */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left selector list */}
          <div
            role="tablist"
            aria-label="Oladevx service offerings"
            className="lg:col-span-5 divide-y divide-black/15 border-y border-black/15"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === active.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left py-5 px-4 flex items-center justify-between gap-4 transition-colors duration-200 ease-editorial ${
                    isSelected
                      ? "bg-ink text-paper"
                      : "bg-transparent text-ink hover:bg-stone-deep"
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold shrink-0 ${
                        isSelected ? "text-crimson" : "text-crimson-text"
                      }`}
                    >
                      {service.num}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold tracking-tight truncate">
                      {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? "text-crimson translate-x-0.5 -translate-y-0.5" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right live detail panel */}
          <div
            role="tabpanel"
            aria-label={active.title}
            className="lg:col-span-7 border border-black/15 bg-paper p-6 sm:p-10 space-y-7 shadow-[8px_8px_0px_#0B0B0D]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-crimson-text">
                {active.num} — {active.title}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                Applied across: {active.ecosystemProof}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-snug">
              {active.headline}
            </h3>

            <div className="space-y-1.5 border-l-2 border-crimson pl-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold">
                Best Suited For
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {active.idealFor}
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
                What This Delivers
              </div>
              <ul className="space-y-2.5">
                {active.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-ink"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-crimson-text shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={handleDiscuss}
                className="inline-flex items-center gap-2 min-h-[44px] bg-crimson px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-ink transition-colors"
              >
                <span>Discuss {active.title}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 bg-paper px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-ink transition-colors"
              >
                <span>View Build Packages</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
