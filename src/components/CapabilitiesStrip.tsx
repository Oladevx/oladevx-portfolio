import { Cpu, Globe, Layers, Workflow } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    title: "Innovative Applications",
    summary: "Cross-platform mobile and web products engineered for daily reliability.",
    icon: Layers,
  },
  {
    num: "02",
    title: "Modern Websites",
    summary: "Editorial, conversion-focused brand and commercial web experiences.",
    icon: Globe,
  },
  {
    num: "03",
    title: "Business Automation",
    summary: "Streamlined workflows replacing manual spreadsheets and scattered ops.",
    icon: Workflow,
  },
  {
    num: "04",
    title: "Digital Solutions",
    summary: "Practical software systems tailored around real operational constraints.",
    icon: Cpu,
  },
];

export default function CapabilitiesStrip() {
  return (
    <section
      aria-label="Core capabilities"
      className="bg-stone border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.num}
                className="group relative py-7 sm:py-9 sm:px-6 first:sm:pl-0 last:sm:pr-0 transition-colors duration-200 ease-editorial"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[3px] bg-crimson scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-editorial"
                />
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold tracking-widest text-crimson-text">
                    {cap.num}
                  </span>
                  <Icon
                    className="w-4 h-4 text-ink-muted group-hover:text-crimson-text transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-display text-lg font-bold tracking-tight text-ink">
                  {cap.title}
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {cap.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
