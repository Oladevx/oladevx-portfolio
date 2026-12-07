"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, CreditCard, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SHOP_ITEMS } from "@/data/projects";

const PAYSTACK_PUBLIC_KEY = "pk_live_05c3f6c24b453816614c11e1a3d61e3c6842e8eb";

export default function ShopPage() {
  const [selected, setSelected] = useState<(typeof SHOP_ITEMS)[number] | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err" | "info"; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    setLoading(true);
    setStatus(null);

    try {
      const { default: PaystackPop } = await import("@paystack/inline-js");
      const paystack = new PaystackPop();
      const [firstName, ...rest] = name.trim().split(/\s+/);

      paystack.newTransaction({
        key: PAYSTACK_PUBLIC_KEY,
        email,
        amount: selected.price * 100,
        currency: "NGN",
        firstName: firstName || undefined,
        lastName: rest.join(" ") || undefined,
        reference: `OLX_${Math.floor(Math.random() * 1000000000 + 1)}`,
        metadata: {
          custom_fields: [
            { display_name: "Customer Name", variable_name: "customer_name", value: name },
            { display_name: "Product", variable_name: "product_name", value: selected.title },
          ],
        },
        onSuccess: (transaction) => {
          setStatus({
            type: "ok",
            msg: `Payment confirmed. Reference: ${transaction.reference}`,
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

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-28 pb-24 space-y-14">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-6 text-xs font-mono">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-bone/70 hover:text-signal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Studio</span>
          </Link>
          <span className="text-signal">DIRECT CHECKOUT · PAYSTACK LIVE</span>
        </div>

        <header className="max-w-3xl space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-signal">
            Services &amp; Shop
          </div>
          <h1 className="font-display text-4xl sm:text-7xl font-extrabold uppercase tracking-[-0.04em] leading-[0.92]">
            Packages &amp; Starter Code.
          </h1>
          <p className="text-base sm:text-lg text-bone/70 leading-relaxed">
            Book an app audit, order a custom Paystack integration, or get a
            ready-to-customize Next.js and Supabase starter codebase.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHOP_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/[0.1] bg-carbon p-7 sm:p-9 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-signal">{item.tag}</span>
                  <span className="text-bone/45">{item.unit}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-bone">
                  {item.title}
                </h2>
                <p className="text-sm text-bone/70 leading-relaxed">{item.desc}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <div className="font-display text-3xl font-extrabold text-bone">
                  ₦{item.price.toLocaleString()}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    setStatus(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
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
                Checkout Summary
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
              <div
                className={`rounded-lg border p-3 text-xs font-mono flex items-center gap-2 ${
                  status.type === "ok"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : status.type === "err"
                    ? "border-red-500/40 bg-red-500/10 text-red-300"
                    : "border-white/15 bg-white/5 text-bone/75"
                }`}
              >
                {status.type === "ok" && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{status.msg}</span>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
