"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers } from "lucide-react";
import { FLAGSHIP_PROJECTS, OTHER_SYSTEMS, FlagshipProject } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

function ProjectVisual({ project }: { project: FlagshipProject }) {
  if (project.imageLayout === "mobile-pair" && project.secondaryImage) {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0B0B0E] p-4 sm:p-6 flex items-center justify-between gap-4 overflow-hidden">
        <div className="w-[64%] h-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#050506] shadow-2xl">
          <img
            src={project.image}
            alt={`${project.title} tablet view`}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="w-[32%] h-full flex items-center justify-center">
          <div className="h-full max-h-[340px] aspect-[9/19] rounded-[24px] border-2 border-white/20 bg-[#050506] p-1.5 shadow-2xl overflow-hidden">
            <img
              src={project.secondaryImage}
              alt={`${project.title} mobile app`}
              className="w-full h-full object-cover object-top rounded-[18px]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0B0B0E] p-3 sm:p-5 overflow-hidden">
      <div className="w-full h-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#050506] shadow-2xl">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        gsap.from(card, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-10 mb-16">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-signal mb-3">
            Selected Work
          </div>
          <h2 className="font-display text-[clamp(2rem,8.5vw,3.75rem)] sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] break-words">
            Recent Builds.
          </h2>
        </div>
        <p className="max-w-md text-sm text-bone/65 leading-relaxed">
          Web applications, mobile apps, and business tools built from the ground up.
        </p>
      </div>

      {/* Flagship 4 Showcase */}
      <div className="space-y-20">
        {FLAGSHIP_PROJECTS.map((project, i) => {
          const reversed = i % 2 === 1;
          return (
            <article
              key={project.slug}
              className="work-card group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-white/[0.08] pb-20 last:border-b-0 last:pb-0"
            >
              {/* Visual Frame */}
              <div
                className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                data-cursor="VIEW PROJECT ↗"
              >
                <Link href={`/work/${project.slug}`} className="block">
                  <ProjectVisual project={project} />
                </Link>
              </div>

              {/* Project Narrative */}
              <div
                className={`lg:col-span-5 space-y-6 ${
                  reversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-bone/50">
                  <span className="text-signal font-semibold">
                    {project.index} / {project.platforms}
                  </span>
                  <span>{project.year}</span>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-bone/50 mb-1.5">
                    {project.category}
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-bone">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-signal transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-bone/75 leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.architecture.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-white/[0.1] bg-carbon text-[11px] font-mono text-bone/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-signal transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-bone/70 hover:text-signal transition-colors"
                    >
                      <span>{project.liveLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Shipped Systems Directory */}
      <div className="mt-24 pt-12 border-t border-white/[0.1]">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-bone/50">
            <Layers className="w-3.5 h-3.5 text-signal" />
            <span>Shipped Systems Directory</span>
          </div>
          <span className="text-xs font-mono text-bone/40 hidden sm:inline">
            LIVE PRODUCTION &amp; MOBILE RELEASES
          </span>
        </div>
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {OTHER_SYSTEMS.map((sys) => (
            <div
              key={sys.name}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-sm"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-display font-bold text-lg text-bone">
                  {sys.name}
                </span>
                {sys.url && (
                  <a
                    href={sys.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-signal hover:border-signal hover:bg-signal hover:text-obsidian transition-colors"
                  >
                    <span>{sys.urlLabel || "Live"}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="md:col-span-2 font-mono text-xs text-signal uppercase">
                {sys.scope}
              </div>
              <div className="md:col-span-4 text-xs text-bone/65 leading-relaxed">
                {sys.note}
              </div>
              <div className="md:col-span-3 md:text-right font-mono text-xs text-bone/50">
                {sys.stack}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
