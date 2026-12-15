"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers } from "lucide-react";
import {
  FLAGSHIP_PROJECTS,
  OTHER_SYSTEMS,
  FlagshipProject,
} from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  "All",
  "Web & SaaS",
  "Mobile",
  "Education & AI",
  "Health",
] as const;

function ProjectPreview({ project }: { project: FlagshipProject }) {
  if (project.imageLayout === "mobile-pair" && project.image && project.secondaryImage) {
    return (
      <div className="relative w-full aspect-[16/10] border border-black/15 bg-stone p-4 sm:p-6 flex items-center justify-between gap-4 overflow-hidden">
        <div className="w-[64%] h-full overflow-hidden border border-black/15 bg-pitch">
          <img
            src={project.image}
            alt={`${project.title} web and tablet view`}
            width={1200}
            height={750}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="w-[32%] h-full flex items-center justify-center">
          <div className="h-full max-h-[320px] aspect-[9/19] border-2 border-ink bg-pitch p-1.5 overflow-hidden shadow-[8px_8px_0px_#D41920]">
            <img
              src={project.secondaryImage}
              alt={`${project.title} mobile app screen`}
              width={450}
              height={950}
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.imageLayout === "blueprint" && project.blueprintModules) {
    return (
      <div className="relative w-full aspect-[16/10] border border-ink bg-pitch text-paper p-5 sm:p-7 flex flex-col justify-between editorial-grid-dark">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 text-xs font-mono">
          <span className="text-crimson font-semibold uppercase tracking-wider">
            System Architecture Blueprint
          </span>
          <span className="text-pitch-muted">{project.status}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto py-3">
          {project.blueprintModules.map((mod, idx) => (
            <div
              key={mod.label}
              className="border border-white/15 bg-pitch-surface p-3.5 space-y-1"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-crimson">
                Module 0{idx + 1}
              </div>
              <div className="font-display text-sm sm:text-base font-bold text-paper">
                {mod.label}
              </div>
              <div className="text-xs text-pitch-muted leading-snug">
                {mod.detail}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-pitch-muted">
          <span>{project.platforms}</span>
          <span>{project.architecture.slice(0, 3).join(" / ")}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/10] border border-black/15 bg-stone p-3 sm:p-5 overflow-hidden">
      <div className="w-full h-full overflow-hidden border border-black/15 bg-pitch">
        <img
          src={project.image}
          alt={`${project.title} interface`}
          width={1200}
          height={750}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

export default function DigitalEcosystem() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProjects =
    activeFilter === "All"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.filterGroup === activeFilter);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".ecosystem-item").forEach((item) => {
        gsap.from(item, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="bg-paper py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-14 sm:space-y-16">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--line)] pb-10">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              My Digital Ecosystem
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
              Building a Growing Digital Ecosystem.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-ink-muted leading-relaxed">
            From real estate and education to faith, health and community, I&apos;m
            building digital solutions designed to solve practical problems and create
            meaningful impact.
          </p>
        </div>

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter ecosystem products"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[44px] px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 ${
                  active
                    ? "bg-ink text-paper border-ink font-semibold"
                    : "bg-paper text-ink-muted border-black/15 hover:border-ink hover:text-ink"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Showcases */}
        <div className="space-y-20">
          {visibleProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={project.slug}
                className="ecosystem-item group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[var(--line)] pb-16 sm:pb-20 last:border-b-0 last:pb-0"
              >
                {/* Visual Frame */}
                <div
                  className={`lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Inspect ${project.title}`}
                    className="block"
                  >
                    <ProjectPreview project={project} />
                  </Link>
                </div>

                {/* Narrative Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3 text-xs font-mono">
                    <span className="text-crimson-text font-semibold uppercase tracking-wider">
                      {project.index} — {project.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[11px] uppercase border ${
                        project.status === "In Active Build"
                          ? "border-black/25 bg-stone text-ink"
                          : "border-crimson/30 bg-crimson/10 text-crimson-text font-semibold"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-crimson-text transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-base text-ink-muted leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="border-l-2 border-crimson pl-4 space-y-1">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold">
                      Problem Addressed
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-sm text-ink">
                    {project.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-crimson-text font-bold"
                        >
                          +
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 min-h-[44px] bg-ink px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-paper hover:bg-crimson transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs font-mono font-semibold text-crimson-text hover:text-ink transition-colors"
                      >
                        <span>{project.liveLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Production Platforms Ledger */}
        <div className="pt-10 border-t border-black/15">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink font-semibold">
              <Layers className="w-4 h-4 text-crimson-text" aria-hidden="true" />
              <span>Additional Live &amp; Client Platforms</span>
            </div>
            <span className="text-xs font-mono text-ink-muted">
              Verified ecosystem &amp; enterprise deployments
            </span>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10 bg-stone/60">
            {OTHER_SYSTEMS.map((sys) => (
              <div
                key={sys.name}
                className="px-4 py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-sm"
              >
                <div className="md:col-span-3 flex flex-wrap items-center gap-3">
                  <span className="font-display font-bold text-lg text-ink">
                    {sys.name}
                  </span>
                  {sys.url && (
                    <a
                      href={sys.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[36px] border border-crimson/35 bg-paper px-2.5 py-1 text-xs font-mono font-semibold text-crimson-text hover:bg-crimson hover:text-white transition-colors"
                    >
                      <span>{sys.urlLabel || "Live"}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="md:col-span-2 font-mono text-xs text-crimson-text uppercase font-semibold">
                  {sys.scope}
                </div>
                <div className="md:col-span-4 text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {sys.note}
                </div>
                <div className="md:col-span-3 md:text-right font-mono text-xs text-ink-muted">
                  {sys.stack}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
