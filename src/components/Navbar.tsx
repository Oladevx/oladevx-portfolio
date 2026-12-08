"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/2349067914511?text=Hello%20Oladevvx,%20I'd%20like%20to%20discuss%20building%20a%20web%20or%20mobile%20product.";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-obsidian/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-lg font-extrabold tracking-tight text-bone flex items-center gap-1.5"
        >
          <span>OLADEVVX</span>
          <span className="text-signal text-xs font-mono align-top">®</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-bone/70">
          <Link href="/#work" className="hover:text-bone transition-colors">
            Work
          </Link>
          <Link href="/#studio" className="hover:text-bone transition-colors">
            Capabilities
          </Link>
          <Link href="/shop" className="hover:text-bone transition-colors">
            Services &amp; Store
          </Link>
          <Link href="/#contact" className="hover:text-bone transition-colors">
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-bone px-4 py-2 text-xs font-semibold text-obsidian hover:bg-signal hover:text-obsidian transition-colors"
          >
            <span>Start a Build</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 text-bone"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.08] bg-obsidian px-5 py-6 space-y-4 font-mono text-sm">
          <Link
            href="/#work"
            onClick={() => setOpen(false)}
            className="block py-2 border-b border-white/[0.06] text-bone hover:text-signal transition-colors"
          >
            Work
          </Link>
          <Link
            href="/#studio"
            onClick={() => setOpen(false)}
            className="block py-2 border-b border-white/[0.06] text-bone hover:text-signal transition-colors"
          >
            Capabilities
          </Link>
          <Link
            href="/shop"
            onClick={() => setOpen(false)}
            className="block py-2 border-b border-white/[0.06] text-bone hover:text-signal transition-colors"
          >
            Services &amp; Store
          </Link>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="block py-2 border-b border-white/[0.06] text-bone hover:text-signal transition-colors"
          >
            Contact
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-signal py-3 text-xs font-semibold uppercase tracking-wider text-obsidian"
          >
            Start a Build <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
