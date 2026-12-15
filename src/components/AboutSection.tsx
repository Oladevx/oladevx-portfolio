import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-stone py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait / Visual Anchor */}
          <div className="lg:col-span-5">
            <div className="relative border border-ink bg-paper p-3 shadow-[10px_10px_0px_#0B0B0D]">
              <div className="aspect-[4/5] overflow-hidden bg-pitch">
                <img
                  src="/work/founder.jpg"
                  alt="Olamide Emmanuel Stephen"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover object-top grayscale contrast-[1.06] brightness-[1.03]"
                />
              </div>
              <div className="pt-3 flex items-center justify-between text-xs font-mono text-ink-muted">
                <span>Olamide Emmanuel Stephen</span>
                <span className="text-crimson-text font-semibold">Founder, Oladevx</span>
              </div>
            </div>
          </div>

          {/* Authentic Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              About Me
            </div>

            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[1.0] text-ink">
              Building With Purpose. Solving With Technology.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-ink-muted leading-[1.65] max-w-[60ch]">
              <p>
                I&apos;m <strong className="font-semibold text-ink">Olamide Emmanuel Stephen</strong>
                , an independent software developer, product builder, and technology
                consultant focused on turning practical ideas into dependable digital
                products.
              </p>
              <p>
                Across education, real estate, personal health, faith, and small-business
                operations, the same pattern repeats: teams get slowed down by manual
                processes and disconnected tools. My work focuses on removing that
                friction—giving founders and businesses clear systems that help them
                operate faster, serve customers cleanly, and grow with confidence.
              </p>
              <p>
                Whether I&apos;m advising a founder on product direction or shipping a full
                platform from scratch, the goal stays simple: build software people can
                actually rely on, with complete clarity and ownership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 min-h-[44px] bg-ink px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 bg-paper px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-ink transition-colors"
              >
                <span>Work Together</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
