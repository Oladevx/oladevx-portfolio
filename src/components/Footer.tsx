"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-obsidian text-bone pt-20 pb-12 overflow-hidden">
      {/* Marquee Divider */}
      <div className="border-y border-white/[0.08] py-4 mb-20 overflow-hidden">
        <div className="animate-marquee font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-bone/25">
          <span className="mx-8">WEB APPS</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">MOBILE APPS</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">CUSTOM SOFTWARE</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">PAYSTACK INTEGRATIONS</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">WEB APPS</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">MOBILE APPS</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">CUSTOM SOFTWARE</span>
          <span className="mx-8 text-signal">·</span>
          <span className="mx-8">PAYSTACK INTEGRATIONS</span>
          <span className="mx-8 text-signal">·</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-signal">
              Get in Touch
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-[-0.04em] leading-[0.9]">
              Let&apos;s Work<br />Together.
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <a
              href="mailto:Techegnr@gmail.com"
              className="flex items-center justify-between rounded-xl border border-white/[0.12] bg-carbon px-5 py-4 text-sm font-mono hover:border-signal transition-colors"
            >
              <span>Techegnr@gmail.com</span>
              <ArrowUpRight className="w-4 h-4 text-signal" />
            </a>
            <a
              href="https://wa.me/2349067914511?text=Hello%20Oladevvx,%20I'm%20interested%20in%20working%20with%20you!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl bg-signal px-5 py-4 text-sm font-mono font-semibold text-obsidian hover:bg-bone transition-colors"
            >
              <span>WhatsApp · +234 906 791 4511</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.08] pt-8 text-xs font-mono text-bone/50">
          <span>© 2026 OLADEVVX — OLAMIDE STEPHEN</span>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/shop" className="hover:text-bone transition-colors">
              Tech Shop
            </Link>
            <a
              href="https://github.com/pastrola1-cmd"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/oladevvx"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/oladevvx"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              X / Twitter
            </a>
            <a
              href="https://wa.me/2349067914511"
              target="_blank"
              rel="noopener noreferrer"
              className="text-signal hover:text-bone transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
