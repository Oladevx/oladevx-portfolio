import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-pitch text-paper pt-16 pb-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[var(--line-dark)] pb-12">
          {/* Identity & Statement */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-paper"
            >
              <span className="inline-block w-3 h-3 bg-crimson" aria-hidden="true" />
              <span>OLADEVX</span>
            </Link>
            <p className="text-sm text-pitch-muted leading-relaxed max-w-sm">
              I don&apos;t just write code. I build digital products, solve practical
              problems, and turn ideas into working technology solutions.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-crimson font-semibold">
              Navigation
            </div>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-pitch-muted">
              <Link href="/" className="hover:text-paper transition-colors">
                Home
              </Link>
              <Link href="/#ecosystem" className="hover:text-paper transition-colors">
                Products
              </Link>
              <Link href="/#services" className="hover:text-paper transition-colors">
                Services
              </Link>
              <Link href="/about" className="hover:text-paper transition-colors">
                About
              </Link>
              <Link href="/#founder-os" className="hover:text-paper transition-colors">
                Founder OS
              </Link>
              <Link href="/shop" className="hover:text-paper transition-colors">
                Store &amp; Licenses
              </Link>
              <Link href="/#contact" className="hover:text-paper transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-crimson font-semibold">
              Direct Channels
            </div>
            <div className="space-y-2 text-sm font-mono text-pitch-muted">
              <a
                href="mailto:Techegnr@gmail.com"
                className="block hover:text-paper transition-colors"
              >
                Techegnr@gmail.com
              </a>
              <a
                href="https://wa.me/2349067914511"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-paper transition-colors"
              >
                <span>WhatsApp (+234 906 791 4511)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://x.com/oladevvx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-paper transition-colors"
              >
                <span>X / @oladevvx</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-pitch-muted">
          <span>© 2026 Oladevx — Olamide Emmanuel Stephen</span>
          <span>https://oladevx.web.app</span>
        </div>
      </div>
    </footer>
  );
}
