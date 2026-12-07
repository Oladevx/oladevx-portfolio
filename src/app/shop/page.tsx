"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CreditCard,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SERVICE_CATEGORIES,
  SHOP_SERVICES,
  SHOP_TEMPLATES,
} from "@/data/projects";

const PAYSTACK_PUBLIC_KEY = "pk_live_05c3f6c24b453816614c11e1a3d61e3c6842e8eb";
const WHATSAPP_NUMBER = "2349067914511";

interface CheckoutItem {
  id: string;
  kind: "service" | "template";
  title: string;
  price: number;
  unit: string;
  fullRange?: string;
}

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState<"services" | "templates">("services");
  const [activeCategory, setActiveCategory] =
    useState<(typeof SERVICE_CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<CheckoutItem | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "ok" | "err" | "info";
    msg: string;
    ref?: string;
    buyerEmail?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const visibleServices =
    activeCategory === "All"
      ? SHOP_SERVICES
      : SHOP_SERVICES.filter((item) => item.category === activeCategory);

  const openWhatsApp = (message: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    setLoading(true);
    setStatus(null);
    const currentEmail = email.trim();
    const currentName = name.trim();

    try {
      const { default: PaystackPop } = await import("@paystack/inline-js");
      const paystack = new PaystackPop();
      const [firstName, ...rest] = currentName.split(/\s+/);

      paystack.newTransaction({
        key: PAYSTACK_PUBLIC_KEY,
        email: currentEmail,
        amount: selected.price * 100,
        currency: "NGN",
        firstName: firstName || undefined,
        lastName: rest.join(" ") || undefined,
        reference: `OLX_${Math.floor(Math.random() * 1000000000 + 1)}`,
        metadata: {
          custom_fields: [
            { display_name: "Customer Name", variable_name: "customer_name", value: currentName },
            { display_name: "Order Type", variable_name: "order_type", value: selected.kind },
            { display_name: "Product", variable_name: "product_name", value: selected.title },
          ],
        },
        onSuccess: (transaction) => {
          setStatus({
            type: "ok",
            msg: `Payment confirmed. Reference: ${transaction.reference}`,
            ref: transaction.reference,
            buyerEmail: currentEmail,
          });
          setLoading(false);
          setName("");
          setEmail("");
        },
        onCancel: () => {
          setStatus({ type: "info", msg: "Checkout window closed." });
          setLoading(false);
        },
        onError: (err) => {
          setStatus({
            type: "err",
            msg: err?.message || "Payment session failed to initialize.",
          });
          setLoading(false);
        },
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Could not open Paystack checkout.",
      });
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navbar />

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-28 pb-24 space-y-12">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-6 text-xs font-mono">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-bone/70 hover:text-signal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </Link>
          <span className="text-signal">DIRECT BOOKING &amp; LICENSES · PAYSTACK LIVE</span>
        </div>

        <header className="max-w-3xl space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-signal">
            Services &amp; Store
          </div>
          <h1 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-[-0.04em] leading-[0.92]">
            Custom Builds &amp; Ready Code.
          </h1>
          <p className="text-base sm:text-lg text-bone/70 leading-relaxed">
            Book a custom web, mobile, game, or AI automation build with a 70% kickoff deposit,
            or license production apps and templates directly into your project.
          </p>
        </header>

        {/* Primary 2-tab switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="inline-flex rounded-full border border-white/15 bg-carbon p-1">
            <button
              type="button"
              onClick={() => setActiveTab("services")}
              className={`rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "services"
                  ? "bg-signal text-obsidian font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              01 / Industry Builds ({SHOP_SERVICES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("templates")}
              className={`rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "templates"
                  ? "bg-signal text-obsidian font-semibold"
                  : "text-bone/70 hover:text-bone"
              }`}
            >
              02 / Apps &amp; Templates ({SHOP_TEMPLATES.length})
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-bone/55">
            <ShieldCheck className="w-4 h-4 text-signal" />
            <span>All deposits credited 100% toward your project scope</span>
          </div>
        </div>

        {/* TAB 1: INDUSTRY BUILDS */}
        {activeTab === "services" && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    activeCategory === category
                      ? "border-signal bg-signal/15 text-signal"
                      : "border-white/10 bg-carbon text-bone/65 hover:border-white/25 hover:text-bone"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleServices.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/[0.1] bg-carbon p-7 sm:p-9 flex flex-col justify-between gap-7 hover:border-white/25 transition-colors"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-signal">{item.tag}</span>
                      <span className="text-bone/50">DELIVERY · {item.timeline.toUpperCase()}</span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-bone">
                        {item.title}
                      </h2>
                      <div className="text-xs font-mono text-bone/50">
                        Proven on: <span className="text-bone/80">{item.proof}</span>
                      </div>
                    </div>

                    <p className="text-sm text-bone/70 leading-relaxed">{item.desc}</p>

                    <ul className="space-y-2 border-t border-white/[0.08] pt-4">
                      {item.deliverables.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-xs text-bone/80">
                          <Check className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 border-t border-white/[0.08] pt-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-bone/45">
                          Full Build Scope
                        </div>
                        <div className="font-display text-xl font-bold text-bone">
                          {item.fullRange}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-signal">
                          70% Kickoff Deposit
                        </div>
                        <div className="font-display text-2xl font-extrabold text-bone">
                          ₦{item.price.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected({
                            id: item.id,
                            kind: "service",
                            title: `${item.title} (70% Kickoff Deposit)`,
                            price: item.price,
                            unit: item.unit,
                            fullRange: item.fullRange,
                          });
                          setStatus(null);
                        }}
                        className="inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <a
                        href={openWhatsApp(
                          `Hello Oladevvx, I want to scope a ${item.title} (${item.fullRange}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-mono uppercase tracking-wider text-bone/80 hover:border-signal hover:text-signal transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Scope First</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: APPS & TEMPLATES */}
        {activeTab === "templates" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SHOP_TEMPLATES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/[0.1] bg-carbon p-7 sm:p-9 flex flex-col justify-between gap-7 hover:border-white/25 transition-colors"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-signal">{item.tag}</span>
                      <span className="text-bone/50">{item.stack}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-bone">
                      {item.title}
                    </h2>

                    <p className="text-sm text-bone/70 leading-relaxed">{item.desc}</p>

                    <ul className="space-y-2 border-t border-white/[0.08] pt-4">
                      {item.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-xs text-bone/80">
                          <Check className="w-3.5 h-3.5 text-signal shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {item.previewUrl && (
                      <a
                        href={item.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-signal hover:text-bone transition-colors"
                      >
                        <span>{item.previewLabel || "Live Preview"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-4 border-t border-white/[0.08] pt-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-bone/45">
                          {item.unit}
                        </div>
                        <div className="font-display text-3xl font-extrabold text-bone">
                          ₦{item.price.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected({
                            id: item.id,
                            kind: "template",
                            title: item.title,
                            price: item.price,
                            unit: item.unit,
                          });
                          setStatus(null);
                        }}
                        className="inline-flex flex-1 min-w-[170px] items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <a
                        href={openWhatsApp(
                          `Hello Oladevvx, I have a question about licensing ${item.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-mono uppercase tracking-wider text-bone/80 hover:border-signal hover:text-signal transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Ask First</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-carbon p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-signal">
                  Developer Blueprints
                </div>
                <div className="text-sm sm:text-base text-bone/80">
                  Looking for prompt packs, solo coding guides, or smaller dev kits? Browse Vibe Coding Codex.
                </div>
              </div>
              <a
                href="https://vibecodingcodex.com/shop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-bone hover:border-signal hover:text-signal transition-colors shrink-0"
              >
                <span>Open VCC Shop</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Checkout Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-carbon p-7 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-signal">
                {selected.kind === "service" ? "Booking Deposit" : "License Checkout"}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="text-bone/60 hover:text-bone"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-obsidian p-4 space-y-1">
              <div className="text-sm font-semibold text-bone">{selected.title}</div>
              <div className="font-display text-2xl font-extrabold text-signal">
                ₦{selected.price.toLocaleString()}
              </div>
              {selected.fullRange && (
                <div className="text-xs font-mono text-bone/55 pt-1">
                  Full project range: {selected.fullRange} (deposit credited 100%)
                </div>
              )}
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase text-bone/60">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-bone focus:border-signal focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase text-bone/60">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-bone focus:border-signal focus:outline-none"
                />
              </div>

              <p className="text-[11px] font-mono text-bone/50 leading-relaxed">
                {selected.kind === "service"
                  ? "After payment, use your Paystack reference to kick off scoping directly on WhatsApp or email."
                  : "After payment, source access & setup instructions are dispatched to your email or claimed instantly via WhatsApp."}
              </p>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-signal py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors disabled:opacity-50"
              >
                <CreditCard className="w-4 h-4" />
                <span>{loading ? "Connecting..." : "Pay with Paystack"}</span>
              </button>
            </form>

            {status && (
              <div className="space-y-3">
                <div
                  className={`rounded-lg border p-3 text-xs font-mono flex items-center gap-2 ${
                    status.type === "ok"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : status.type === "err"
                      ? "border-red-500/40 bg-red-500/10 text-red-300"
                      : "border-white/15 bg-white/5 text-bone/75"
                  }`}
                >
                  {status.type === "ok" && <Check className="w-4 h-4 shrink-0" />}
                  <span>{status.msg}</span>
                </div>

                {status.type === "ok" && status.ref && (
                  <a
                    href={openWhatsApp(
                      `Hello Oladevvx, I completed payment for ${selected.title}.\nEmail: ${status.buyerEmail}\nPaystack Ref: ${status.ref}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/15 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-200 hover:bg-emerald-500/25 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {selected.kind === "service"
                        ? "Start Scoping on WhatsApp"
                        : "Claim Codebase Access on WhatsApp"}
                    </span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
