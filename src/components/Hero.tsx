"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[88vh] flex flex-col justify-between pt-20 pb-8 border-b border-white/[0.08] studio-grid overflow-hidden"
    >
      <HeroCanvas />

      {/* Top Line */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-3.5 text-xs font-mono uppercase tracking-wider text-bone/60">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse" />
            <span>Olamide Stephen — Software Developer</span>
          </div>
          <div>Web Apps · Mobile Apps · Backend</div>
        </div>
      </div>

      {/* Main Headline */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 my-auto py-8">
        <div className="max-w-5xl">
          <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.35rem,6vw,5.4rem)] text-bone">
            <span className="hero-reveal block sm:whitespace-nowrap">Web Apps,</span>
            <span className="hero-reveal block sm:whitespace-nowrap text-bone/90">Mobile Apps &amp;</span>
            <span className="hero-reveal block sm:whitespace-nowrap text-signal">Software.</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-base sm:text-lg text-bone/75 leading-relaxed">
            I design and build custom web platforms, iOS and Android apps, and
            payment-ready business software from scratch.
          </p>

          <div className="hero-reveal mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-signal px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors"
            >
              <span>View Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-carbon/80 px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-bone hover:border-bone transition-colors backdrop-blur"
            >
              <span>Services &amp; Shop</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Clean Bottom Scroll Line */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 text-xs font-mono text-bone/55">
          <span>Next.js · Flutter · Supabase · Paystack</span>
          <a href="#work" className="text-signal hover:text-bone transition-colors">
            Scroll ↓
          </a>
        </div>
      </div>
    </section>
  );
}
