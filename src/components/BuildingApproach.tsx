"use client";

import { useEffect, useRef, useState } from "react";

const STAGES = [
  {
    num: "01",
    title: "Understand the problem.",
    detail:
      "Every engagement starts by examining how the business actually works today—where revenue leaks, where manual work piles up, and what users genuinely need to finish.",
  },
  {
    num: "02",
    title: "Define the right solution.",
    detail:
      "Instead of overbuilding features nobody asked for, we lock down clear scope, user roles, data boundaries, and the simplest architecture that solves the real bottleneck.",
  },
  {
    num: "03",
    title: "Design the experience.",
    detail:
      "Interfaces are structured around clarity, fast task completion, and visual restraint so users and operators feel confident from their very first interaction.",
  },
  {
    num: "04",
    title: "Build the product.",
    detail:
      "Web platforms, mobile apps, payment rails, and automation pipelines are engineered incrementally with weekly staging builds you can open and test yourself.",
  },
  {
    num: "05",
    title: "Test, refine and deploy.",
    detail:
      "Security rules, payment webhooks, responsive viewports, and edge cases are verified before production rollout—ensuring clean handover with full repository ownership.",
  },
  {
    num: "06",
    title: "Improve and scale.",
    detail:
      "Once live in front of real users, we refine workflows based on observed usage, tighten performance, and extend capabilities as operations grow.",
  },
];

export default function BuildingApproach() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage-idx"));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="approach"
      className="bg-paper py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              How I Approach Building
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
              From Problem to Working Product.
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-[46ch]">
              Great software isn&apos;t measured by lines of code—it&apos;s measured by
              how cleanly it solves a problem and holds up under real daily use.
            </p>

            {/* Active stage indicator */}
            <div className="border border-black/15 bg-stone p-5 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-crimson-text font-semibold uppercase tracking-wider">
                  Active Stage {STAGES[activeIndex].num} / 06
                </span>
                <span className="text-ink-muted">Editorial Progression</span>
              </div>
              <div className="h-1.5 w-full bg-stone-deep overflow-hidden">
                <div
                  className="h-full bg-crimson transition-all duration-300 ease-editorial"
                  style={{ width: `${((activeIndex + 1) / STAGES.length) * 100}%` }}
                />
              </div>
              <div className="font-display text-lg font-bold text-ink">
                {STAGES[activeIndex].title}
              </div>
            </div>
          </div>

          {/* Numbered Editorial Progression */}
          <ol className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li
                  key={stage.num}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-stage-idx={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer py-7 sm:py-8 px-4 sm:px-6 transition-colors duration-300 ease-editorial border-l-4 ${
                    isActive
                      ? "border-l-crimson bg-stone"
                      : "border-l-transparent bg-paper hover:bg-stone/50"
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                    <div
                      className={`sm:col-span-2 font-mono text-2xl sm:text-3xl font-bold transition-colors ${
                        isActive ? "text-crimson-text" : "text-ink-muted/60"
                      }`}
                    >
                      {stage.num}
                    </div>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                        {stage.title}
                      </h3>
                      <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
