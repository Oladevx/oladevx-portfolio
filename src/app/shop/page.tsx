"use client";

import { useEffect, useState } from "react";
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
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<{
    type: "ok" | "err" | "info";
    msg: string;
    ref?: string;
    buyerEmail?: string;
    buyerNotes?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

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
    const currentNotes = notes.trim();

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
            ...(currentNotes
              ? [{ display_name: "Project Notes", variable_name: "project_notes", value: currentNotes }]
              : []),
          ],
        },
        onSuccess: (transaction) => {
          setStatus({
            type: "ok",
            msg: `Payment confirmed. Reference: ${transaction.reference}`,
            ref: transaction.reference,
            buyerEmail: currentEmail,
            buyerNotes: currentNotes,
          });
          setLoading(false);
          setName("");
          setEmail("");
          setNotes("");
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
    <main id="main-content" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-28 pb-24 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5 text-xs font-mono">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] text-ink-muted hover:text-crimson-text transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <span className="text-crimson-text font-semibold uppercase tracking-wider">
            Direct Booking &amp; Licenses — Paystack Live
          </span>
        </div>

        <header className="max-w-3xl space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
            Services &amp; Store
          </div>
          <h1 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold tracking-[-0.04em] leading-[0.94] text-ink">
            Custom Builds &amp; Ready Code.
          </h1>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            Book a custom web, mobile, game, or AI automation build with a 70% kickoff
            deposit, or license production apps and templates directly into your project.
          </p>
        </header>

        {/* Primary 2-tab switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div
            role="tablist"
            aria-label="Store catalog"
            className="inline-flex border border-black/20 bg-stone p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "services"}
              onClick={() => setActiveTab("services")}
              className={`min-h-[44px] px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "services"
                  ? "bg-ink text-paper font-semibold"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              01 · Industry Builds ({SHOP_SERVICES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "templates"}
              onClick={() => setActiveTab("templates")}
              className={`min-h-[44px] px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "templates"
                  ? "bg-ink text-paper font-semibold"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              02 · Apps &amp; Templates ({SHOP_TEMPLATES.length})
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-crimson-text" aria-hidden="true" />
            <span>All deposits credited 100% toward your project scope</span>
          </div>
        </div>

        {/* TAB 1: INDUSTRY BUILDS */}
        {activeTab === "services" && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] border px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    activeCategory === category
                      ? "border-crimson bg-crimson text-white font-semibold"
                      : "border-black/15 bg-paper text-ink-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleServices.map((item) => (
                <article
                  key={item.id}
                  className="border border-black/15 bg-stone p-6 sm:p-8 flex flex-col justify-between gap-7 hover:border-ink transition-colors"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-black/10 pb-3">
                      <span className="text-crimson-text font-semibold">{item.tag}</span>
                      <span className="text-ink-muted">
                        DELIVERY · {item.timeline.toUpperCase()}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                      {item.title}
                    </h2>

                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>

                    <ul className="space-y-2 border-t border-black/10 pt-4">
                      {item.deliverables.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-ink"
                        >
                          <Check className="w-4 h-4 text-crimson-text shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 border-t border-black/10 pt-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                          Full Build Scope
                        </div>
                        <div className="font-display text-xl font-bold text-ink">
                          {item.fullRange}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono uppercase tracking-wider text-crimson-text font-semibold">
                          70% Kickoff Deposit
                        </div>
                        <div className="font-display text-2xl font-extrabold text-ink tabular-nums">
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
                        className="inline-flex flex-1 min-w-[180px] min-h-[44px] items-center justify-center gap-2 bg-ink px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <a
                        href={openWhatsApp(
                          `Hello Oladevx, I want to scope a ${item.title} (${item.fullRange}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] border border-black/25 bg-paper px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Scope First</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: APPS & TEMPLATES */}
        {activeTab === "templates" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SHOP_TEMPLATES.map((item) => (
                <article
                  key={item.id}
                  className="border border-black/15 bg-stone p-6 sm:p-8 flex flex-col justify-between gap-7 hover:border-ink transition-colors"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-black/10 pb-3">
                      <span className="text-crimson-text font-semibold">{item.tag}</span>
                      <span className="text-ink-muted">{item.stack}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                      {item.title}
                    </h2>

                    <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>

                    <ul className="space-y-2 border-t border-black/10 pt-4">
                      {item.includes.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-ink"
                        >
                          <Check className="w-4 h-4 text-crimson-text shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {item.previewUrl && (
                      <a
                        href={item.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-mono font-semibold text-crimson-text hover:text-ink transition-colors"
                      >
                        <span>{item.previewLabel || "Live Preview"}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="space-y-4 border-t border-black/10 pt-6">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                        {item.unit}
                      </div>
                      <div className="font-display text-3xl font-extrabold text-ink tabular-nums">
                        ₦{item.price.toLocaleString()}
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
                        className="inline-flex flex-1 min-w-[170px] min-h-[44px] items-center justify-center gap-2 bg-ink px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <a
                        href={openWhatsApp(
                          `Hello Oladevx, I have a question about licensing ${item.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] border border-black/25 bg-paper px-4 py-3 text-xs font-mono uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ask First</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="border border-ink bg-paper p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono uppercase tracking-wider text-crimson-text font-semibold">
                  Developer Blueprints
                </div>
                <div className="text-sm sm:text-base text-ink-muted">
                  Looking for prompt packs, solo coding guides, or smaller dev kits? Browse
                  VibeCodingCodex.
                </div>
              </div>
              <a
                href="https://vibecodingcodex.com/shop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors shrink-0"
              >
                <span>Open VCC Shop</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Accessible Checkout Dialog */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-dialog-title"
          className="fixed inset-0 z-[110] bg-black/75 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="w-full max-w-md border border-ink bg-paper p-6 sm:p-7 space-y-5 shadow-[10px_10px_0px_#D41920]">
            <div className="flex items-center justify-between">
              <span
                id="checkout-dialog-title"
                className="text-xs font-mono uppercase tracking-wider text-crimson-text font-semibold"
              >
                {selected.kind === "service" ? "Booking Deposit" : "License Checkout"}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close checkout dialog"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-ink-muted hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border border-black/15 bg-stone p-4 space-y-1">
              <div className="text-sm font-semibold text-ink">{selected.title}</div>
              <div className="font-display text-2xl font-extrabold text-crimson-text tabular-nums">
                ₦{selected.price.toLocaleString()}
              </div>
              {selected.fullRange && (
                <div className="text-xs font-mono text-ink-muted pt-1">
                  Full project range: {selected.fullRange} (deposit credited 100%)
                </div>
              )}
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-mono uppercase text-ink font-semibold"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full min-h-[44px] border border-black/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-mono uppercase text-ink font-semibold"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-h-[44px] border border-black/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-mono uppercase text-ink font-semibold"
                >
                  Project Brief / Notes (Optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Target launch date, platforms, or key requirements"
                  className="w-full border border-black/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                />
              </div>

              <p className="text-xs font-mono text-ink-muted leading-relaxed">
                {selected.kind === "service"
                  ? "After payment, use your Paystack reference to kick off scoping directly on WhatsApp or email."
                  : "After payment, source access and setup instructions are dispatched to your email or claimed instantly via WhatsApp."}
              </p>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-crimson py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-ink transition-colors disabled:opacity-50"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>{loading ? "Connecting..." : "Pay with Paystack"}</span>
              </button>
            </form>

            {status && (
              <div className="space-y-3" aria-live="polite">
                <div
                  className={`border p-3 text-xs font-mono flex items-center gap-2 ${
                    status.type === "ok"
                      ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                      : status.type === "err"
                      ? "border-crimson bg-red-50 text-red-950"
                      : "border-black/20 bg-stone text-ink"
                  }`}
                >
                  {status.type === "ok" && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  <span>{status.msg}</span>
                </div>

                {status.type === "ok" && status.ref && (
                  <a
                    href={openWhatsApp(
                      `Hello Oladevx, I completed payment for ${selected.title}.\nEmail: ${status.buyerEmail}\nPaystack Ref: ${status.ref}${
                        status.buyerNotes ? `\nNotes: ${status.buyerNotes}` : ""
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-ink py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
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
