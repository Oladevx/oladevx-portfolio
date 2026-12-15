import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Oladevx | Olamide Emmanuel Stephen",
  description:
    "Learn about Olamide Emmanuel Stephen — software developer, product builder, technology consultant, and business automation specialist behind Oladevx.",
};

const FOCUS_PILLARS = [
  {
    num: "01",
    title: "Product Thinking First",
    body: "Technology only matters when it helps real people finish work faster, make better decisions, or serve customers more reliably. Every system begins by clarifying the problem and user experience before picking tools.",
  },
  {
    num: "02",
    title: "Operational Automation",
    body: "Across schools, real estate teams, health tracking, and small businesses, manual spreadsheets and scattered chats drain momentum. I design automated workflows that replace guesswork with clear, verifiable processes.",
  },
  {
    num: "03",
    title: "Practical Advisory & Ownership",
    body: "Whether partnering with a founder from day one or consulting with an established team, every engagement is built for transparency, clean technical architecture, and complete client ownership.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <article className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-28 pb-24 space-y-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5 text-xs font-mono">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] text-ink-muted hover:text-crimson-text transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <span className="text-crimson-text font-semibold uppercase tracking-wider">
            Founder Profile — Oladevx
          </span>
        </div>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              Olamide Emmanuel Stephen
            </div>
            <h1 className="font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-extrabold tracking-[-0.04em] leading-[0.95] text-ink">
              Building With Purpose. Solving With Technology.
            </h1>
            <p className="text-base sm:text-xl text-ink-muted leading-relaxed">
              I&apos;m a software developer, product builder, technology consultant, and
              business automation specialist. I don&apos;t just write code—I build
              digital products, solve practical operational challenges, and turn ideas into
              working solutions.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/#ecosystem"
                className="inline-flex items-center gap-2 min-h-[44px] bg-ink px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
              >
                <span>Explore Ecosystem</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 bg-paper px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-ink bg-stone p-3 shadow-[10px_10px_0px_#D41920]">
              <div className="aspect-[4/5] overflow-hidden bg-pitch">
                <img
                  src="/work/founder.jpg"
                  alt="Olamide Emmanuel Stephen"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover object-top grayscale contrast-[1.06] brightness-[1.03]"
                />
              </div>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[var(--line)] pt-14">
          {FOCUS_PILLARS.map((pillar) => (
            <div key={pillar.num} className="space-y-3 border-t-2 border-ink pt-5">
              <div className="font-mono text-xs font-semibold text-crimson-text">
                {pillar.num}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {pillar.title}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </section>
      </article>

      <Footer />
    </main>
  );
}
