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
    <main className="min-h-screen bg-obsidian text-bone">
      <Navbar />

      <article className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-28 pb-24 space-y-16">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-6 text-xs font-mono">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-bone/70 hover:text-signal transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Work</span>
          </Link>
          <span className="text-signal">
            {project.index} · {project.year}
          </span>
        </div>

        <header className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-widest text-bone/50">
            {project.category} · {project.platforms}
          </div>
          <h1 className="font-display text-[clamp(2rem,8.5vw,4.5rem)] sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.04em] leading-[0.92] break-words">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg sm:text-xl text-bone/75 leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-bone transition-colors"
              >
                <span>Open {project.liveLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={`https://wa.me/2349067914511?text=Hello%20Oladevvx,%20I%20saw%20${encodeURIComponent(
                project.title
              )}%20and%20want%20to%20build%20something%20similar.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider text-bone hover:border-bone transition-colors"
            >
              <span>Request Similar Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Visual Showcase */}
        <div className="rounded-2xl border border-white/[0.1] bg-carbon p-4 sm:p-6 overflow-hidden">
          {project.imageLayout === "mobile-pair" && project.secondaryImage ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 rounded-xl overflow-hidden border border-white/[0.08]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="md:col-span-4 flex justify-center">
                <div className="w-56 rounded-[28px] border-2 border-white/20 bg-obsidian p-2 overflow-hidden">
                  <img
                    src={project.secondaryImage}
                    alt={`${project.title} mobile`}
                    className="w-full h-auto rounded-[20px]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-obsidian">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-[560px] object-contain mx-auto"
              />
            </div>
          )}
        </div>

        {/* Problem / Solution / Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-white/[0.08] pt-12">
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-signal">
              The Problem
            </div>
            <p className="text-sm text-bone/75 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-signal">
              What I Built
            </div>
            <p className="text-sm text-bone/75 leading-relaxed">
              {project.solution}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-mono uppercase tracking-widest text-signal">
              Key Features
            </div>
            <ul className="space-y-2.5 text-sm text-bone/80">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="border-t border-white/[0.08] pt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.architecture.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full border border-white/[0.1] bg-carbon text-xs font-mono text-bone/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-bone hover:text-signal transition-colors"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
