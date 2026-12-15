"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navItems = [
    { href: "/", label: "Home", active: pathname === "/" },
    { href: "/#ecosystem", label: "Products", active: pathname.startsWith("/work") },
    { href: "/#services", label: "Services", active: false },
    { href: "/about", label: "About", active: pathname === "/about" },
    { href: "/#founder-os", label: "Founder OS", active: false },
    { href: "/shop", label: "Store", active: pathname === "/shop" },
    { href: "/#contact", label: "Contact", active: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-editorial border-b ${
        scrolled
          ? "bg-paper border-black/15"
          : "bg-paper/95 border-[var(--line)]"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex items-center gap-2.5 min-h-[44px] font-display text-lg sm:text-xl font-extrabold tracking-tight text-ink"
        >
          <span
            aria-hidden="true"
            className="inline-block w-3 h-3 bg-crimson shrink-0"
          />
          <span>OLADEVX</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-mono uppercase tracking-[0.12em]"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`relative min-h-[44px] inline-flex items-center transition-colors duration-200 ${
                item.active
                  ? "text-crimson-text font-semibold"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <span>{item.label}</span>
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 left-0 right-0 h-[2px] bg-crimson"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 min-h-[44px] bg-ink px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors duration-200 ease-editorial"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-black/15 bg-stone text-ink hover:border-crimson transition-colors"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-black/15 bg-paper px-5 py-6 space-y-1">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between min-h-[48px] border-b border-black/10 font-mono text-sm uppercase tracking-wider transition-colors ${
                  item.active
                    ? "text-crimson-text font-semibold"
                    : "text-ink hover:text-crimson-text"
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="pt-5">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] bg-crimson px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-ink transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
