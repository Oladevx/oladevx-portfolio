import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = FLAGSHIP_PROJECTS.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const currentIndex = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === params.slug);
  const nextProject =
    FLAGSHIP_PROJECTS[(currentIndex + 1) % FLAGSHIP_PROJECTS.length];

  return (
    <main id="main-content" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <article className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-28 pb-24 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5 text-xs font-mono">
          <Link
            href="/#ecosystem"
            className="inline-flex items-center gap-2 min-h-[44px] text-ink-muted hover:text-crimson-text transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Digital Ecosystem</span>
          </Link>
          <span className="text-crimson-text font-semibold uppercase tracking-wider">
            {project.index} · {project.platforms} · {project.status}
          </span>
        </div>

        <header className="space-y-6">
          <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
            {project.category}
          </p>
          <h1 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold tracking-[-0.04em] leading-[0.94] text-ink">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg sm:text-xl text-ink-muted leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] bg-crimson px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-white hover:bg-ink transition-colors"
              >
                <span>Open {project.liveLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={`https://wa.me/2349067914511?text=Hello%20Oladevx,%20I%20saw%20${encodeURIComponent(
                project.title
              )}%20and%20want%20to%20discuss%20a%20similar%20solution.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] border border-black/25 bg-paper px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:border-ink transition-colors"
            >
              <span>Request Similar Solution</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Visual Showcase */}
        {project.imageLayout === "blueprint" && project.blueprintModules ? (
          <div className="border border-ink bg-pitch text-paper p-6 sm:p-10 space-y-6 editorial-grid-dark">
            <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs">
              <span className="text-crimson font-semibold uppercase tracking-wider">
                Product Architecture Overview
              </span>
              <span className="text-pitch-muted">{project.status}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.blueprintModules.map((mod, idx) => (
                <div
                  key={mod.label}
                  className="border border-white/15 bg-pitch-surface p-5 space-y-2"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-crimson">
                    Module 0{idx + 1}
                  </div>
                  <div className="font-display text-lg font-bold text-paper">
                    {mod.label}
                  </div>
                  <div className="text-xs sm:text-sm text-pitch-muted leading-relaxed">
                    {mod.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="border border-black/15 bg-stone p-4 sm:p-6 overflow-hidden">
            {project.imageLayout === "mobile-pair" &&
            project.image &&
            project.secondaryImage ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 overflow-hidden border border-black/15 bg-pitch">
                  <img
                    src={project.image}
                    alt={`${project.title} tablet view`}
                    width={1200}
                    height={750}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="md:col-span-4 flex justify-center">
                  <div className="w-56 border-2 border-ink bg-pitch p-2 overflow-hidden shadow-[8px_8px_0px_#D41920]">
                    <img
                      src={project.secondaryImage}
                      alt={`${project.title} mobile`}
                      width={450}
                      height={950}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            ) : (
              project.image && (
                <div className="overflow-hidden border border-black/15 bg-pitch">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={750}
                    className="w-full max-h-[560px] object-contain mx-auto"
                  />
                </div>
              )
            )}
          </div>
        )}

        {/* Problem / Solution / Deliverables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-[var(--line)] pt-12">
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-crimson-text font-semibold">
              The Problem
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-crimson-text font-semibold">
              What Was Built
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-crimson-text font-semibold">
              Key Capabilities
            </h2>
            <ul className="space-y-2.5 text-sm text-ink">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-crimson-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stack + Next Case Study */}
        <div className="border-t border-[var(--line)] pt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.architecture.map((tech) => (
              <span
                key={tech}
                className="border border-black/15 bg-stone px-3 py-1 text-xs font-mono text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono font-semibold uppercase tracking-wider text-ink hover:text-crimson-text transition-colors"
          >
            <span>Next Case Study: {nextProject.title}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
