import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main id="main-content" className="min-h-screen bg-paper text-ink flex flex-col">
      <Navbar />
      <section className="flex-1 mx-auto w-full max-w-[1400px] px-5 sm:px-8 pt-32 pb-24 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6 border-l-4 border-crimson pl-6 sm:pl-8">
          <div className="font-mono text-xs uppercase tracking-wider text-crimson-text font-semibold">
            404 — Page Not Found
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[0.95] text-ink">
            This route isn&apos;t available.
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            The page you requested could not be found. Return to the main Oladevx
            portfolio or browse services and licenses.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[44px] bg-ink px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 bg-paper px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors"
            >
              <span>Services &amp; Store</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
