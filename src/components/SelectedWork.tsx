"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Terminal, Layers } from "lucide-react";
import { FLAGSHIP_PROJECTS, OTHER_SYSTEMS, FlagshipProject } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

function ProjectVisual({ project }: { project: FlagshipProject }) {
  if (project.imageLayout === "ide-frame") {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0B0C10] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs font-mono text-bone/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-signal" />
            <span className="ml-2 text-bone">vibecodingcodex.com</span>
          </div>
          <span className="text-signal">LIVE</span>
        </div>

        <div className="grid grid-cols-12 gap-4 my-auto py-4 items-center">
          <div className="col-span-4 flex flex-col items-start gap-3">
            <img
              src={project.image}
              alt={project.title}
              className="w-16 h-16 rounded-xl border border-white/15 object-cover"
            />
            <div className="space-y-1">
              <div className="text-xs font-mono text-signal uppercase">
                Browser Workspace
              </div>
              <div className="text-sm font-semibold text-bone">
                Monaco + WebContainers
              </div>
              <p className="text-xs text-bone/60 leading-relaxed">
                Runs Node projects directly in the browser with Dexie &amp; Firebase sync.
              </p>
            </div>
          </div>

          <div className="col-span-8 rounded-xl border border-white/[0.08] bg-[#050506] p-4 font-mono text-[11px] sm:text-xs text-bone/80 space-y-2 overflow-hidden">
            <div className="flex items-center justify-between text-bone/45 border-b border-white/[0.06] pb-2">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-signal" /> src/runtime/boot.ts
              </span>
              <span>TypeScript</span>
            </div>
            <pre className="leading-relaxed text-bone/75 overflow-x-auto">
{`const container = await WebContainer.boot();
await container.mount(missionFiles);
const dev = await container.spawn("npm", ["run", "dev"]);
dev.output.pipeTo(editorStream);`}
            </pre>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11px] font-mono text-bone/50">
          <span>NEXT.JS · MONACO · FIREBASE · FLUTTER</span>
          <span className="text-bone">WEB + MOBILE</span>
        </div>
      </div>
    );
  }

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
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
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

      {/* Other Builds */}
      <div className="mt-24 pt-12 border-t border-white/[0.1]">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-bone/50 mb-6">
          <Layers className="w-3.5 h-3.5 text-signal" />
          <span>Other Builds</span>
        </div>
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {OTHER_SYSTEMS.map((sys) => (
            <div
              key={sys.name}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-sm"
            >
              <div className="md:col-span-3 font-display font-bold text-lg text-bone">
                {sys.name}
              </div>
              <div className="md:col-span-3 font-mono text-xs text-signal uppercase">
                {sys.scope}
              </div>
              <div className="md:col-span-3 text-xs text-bone/65">{sys.note}</div>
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
