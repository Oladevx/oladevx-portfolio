"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const redSlabRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-kicker", {
        y: 12,
        opacity: 0,
        duration: 0.45,
        clearProps: "transform,opacity",
      })
        .from(
          ".hero-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        )
        .from(
          ".hero-copy, .hero-cta, .hero-meta",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        )
        .from(
          portraitRef.current,
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform,opacity",
          },
          "-=0.55"
        );

      // Subtle scroll-linked parallax on the red architectural slab
      if (redSlabRef.current && rootRef.current) {
        gsap.to(redSlabRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 border-b border-[var(--line)] bg-paper editorial-grid overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-8">
            <div className="hero-kicker inline-flex items-center gap-3 border border-black/15 bg-stone px-3.5 py-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-ink">
              <span className="inline-block w-2 h-2 bg-crimson" aria-hidden="true" />
              <span>BUILD • AUTOMATE • SCALE</span>
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-[clamp(2.65rem,6.5vw,5.4rem)] text-ink">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">Ideas to Impact.</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">
                  <span className="text-crimson-text">Powered</span> by Tech.
                </span>
              </span>
            </h1>

            <p className="hero-copy max-w-[56ch] text-base sm:text-xl text-ink-muted leading-[1.6]">
              I&apos;m <strong className="font-semibold text-ink">Olamide Emmanuel Stephen</strong>{" "}
              — a software developer building innovative digital products, developing software
              solutions and helping businesses automate and grow with technology.
            </p>

            <div className="hero-cta flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2.5 min-h-[48px] bg-ink px-7 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors duration-200 ease-editorial"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 min-h-[48px] border border-ink/25 bg-paper px-7 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-crimson hover:text-crimson-text transition-colors duration-200 ease-editorial"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-meta pt-4 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-ink-muted max-w-xl">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-crimson-text font-semibold mb-1">
                  Core Discipline
                </span>
                <span className="text-ink font-medium">
                  Product Builder &amp; Software Developer
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-crimson-text font-semibold mb-1">
                  Advisory Focus
                </span>
                <span className="text-ink font-medium">
                  Technology Consultant &amp; Business Automation
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Right Column: Monochromatic Portrait + Architectural Red Shape */}
          <div className="lg:col-span-5">
            <div ref={portraitRef} className="relative mx-auto max-w-[440px] lg:max-w-none pt-4 pl-4 sm:pt-6 sm:pl-6">
              {/* Distinctive red architectural background shape */}
              <div
                ref={redSlabRef}
                aria-hidden="true"
                className="absolute top-0 left-0 w-[78%] h-[82%] bg-crimson"
              />

              {/* Subtle architectural corner index */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -right-3 -bottom-3 w-24 h-24 border-r-2 border-b-2 border-ink"
              />

              {/* Framed monochromatic portrait */}
              <div className="relative z-10 border border-ink bg-pitch overflow-hidden aspect-[4/5]">
                <img
                  src="/work/founder.jpg"
                  alt="Olamide Emmanuel Stephen, Founder of Oladevx"
                  width={900}
                  height={1125}
                  className="w-full h-full object-cover object-top grayscale contrast-[1.08] brightness-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />
              </div>

              {/* Floating professional identity label */}
              <div className="relative sm:absolute sm:bottom-5 sm:-left-6 z-20 mt-3 sm:mt-0 border border-ink bg-paper px-4 py-3 shadow-[6px_6px_0px_#0B0B0D] max-w-[290px]">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-crimson-text font-semibold">
                  <span className="inline-block w-2 h-2 bg-crimson" aria-hidden="true" />
                  <span>Oladevx Studio</span>
                </div>
                <div className="font-display text-sm font-bold text-ink mt-1">
                  Olamide Emmanuel Stephen
                </div>
                <div className="text-xs text-ink-muted">
                  Building digital products that solve practical business problems.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
