"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xoqydwye";
const WHATSAPP_NUMBER = "2349067914511";
const CONTACT_EMAIL = "Techegnr@gmail.com";

const ENQUIRY_TYPES = [
  "Software Development",
  "Website Development",
  "Business Automation",
  "Technology Consulting",
  "Partnership / Other",
];

export default function ContactSection({
  preselectedEnquiry,
}: {
  preselectedEnquiry?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedEnquiry && ENQUIRY_TYPES.includes(preselectedEnquiry)) {
      setEnquiryType(preselectedEnquiry);
    }
  }, [preselectedEnquiry]);

  const validate = (): string | null => {
    if (name.trim().length < 2) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      return "Please share a short summary of your idea or project (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const validationError = validate();
    if (validationError) {
      setFeedback({ kind: "error", text: validationError });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          enquiry_type: enquiryType,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        const detail =
          errData?.errors?.[0]?.message ||
          `Submission could not be completed (HTTP ${res.status}).`;
        throw new Error(detail);
      }

      setFeedback({
        kind: "success",
        text: "Enquiry received. Olamide will respond directly via email.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const errMsg =
        err instanceof Error
          ? err.message
          : "Network error while sending your enquiry.";
      setFeedback({
        kind: "error",
        text: `${errMsg} You can also send your message directly via Email or WhatsApp below without losing what you typed.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fallbackSummary = `Hello Oladevx, my name is ${
    name.trim() || "a prospective client"
  } (${email.trim() || "no email provided"}).\nEnquiry: ${enquiryType}\n\n${message.trim()}`;

  return (
    <section
      id="contact"
      className="bg-paper py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Pitch & Verified Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
                Contact &amp; Conversion
              </div>
              <h2 className="font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
                Have an Idea? Let&apos;s Make It Work.
              </h2>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                Whether you&apos;re looking to build a digital product, develop a website,
                automate your business or explore a technology partnership, let&apos;s talk.
              </p>
            </div>

            <div className="space-y-3 border-t border-[var(--line)] pt-6">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center justify-between min-h-[52px] border border-black/15 bg-stone px-4 py-3 text-sm font-mono text-ink hover:border-crimson transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-crimson-text" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted" aria-hidden="true" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Oladevx, I'd like to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between min-h-[52px] bg-ink px-4 py-3 text-sm font-mono font-semibold text-paper hover:bg-crimson transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-crimson" aria-hidden="true" />
                  <span>WhatsApp · +234 906 791 4511</span>
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-ink-muted pt-2">
              <a
                href="https://x.com/oladevvx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] hover:text-crimson-text transition-colors"
              >
                <span>X / @oladevvx</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 min-h-[44px] text-crimson-text font-semibold hover:text-ink transition-colors"
              >
                <span>Services &amp; License Store</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <div className="lg:col-span-7 border border-ink bg-stone p-6 sm:p-10 shadow-[8px_8px_0px_#0B0B0D]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full min-h-[48px] border border-black/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-h-[48px] border border-black/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-enquiry-type"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Project or Enquiry Type
                </label>
                <select
                  id="contact-enquiry-type"
                  name="enquiry_type"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full min-h-[48px] border border-black/20 bg-paper px-4 py-3 text-sm text-ink focus:border-crimson"
                >
                  {ENQUIRY_TYPES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what you're building, the problem you want solved, or your timeline..."
                  className="w-full border border-black/20 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-crimson px-7 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-ink transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? "Sending Enquiry..." : "Send Enquiry"}</span>
                </button>

                <span className="text-xs font-mono text-ink-muted">
                  Direct reply from Olamide Stephen
                </span>
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border p-4 text-sm space-y-3 ${
                    feedback.kind === "success"
                      ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                      : "border-crimson bg-red-50 text-red-950"
                  }`}
                >
                  <div className="flex items-start gap-2.5 font-medium">
                    {feedback.kind === "success" && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{feedback.text}</span>
                  </div>

                  {feedback.kind === "error" && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                          `Oladevx Enquiry: ${enquiryType}`
                        )}&body=${encodeURIComponent(fallbackSummary)}`}
                        className="inline-flex items-center gap-1.5 min-h-[40px] border border-black/25 bg-paper px-3.5 py-2 text-xs font-mono font-semibold text-ink hover:border-ink"
                      >
                        <span>Send via Email</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          fallbackSummary
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] bg-ink px-3.5 py-2 text-xs font-mono font-semibold text-paper hover:bg-crimson"
                      >
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
