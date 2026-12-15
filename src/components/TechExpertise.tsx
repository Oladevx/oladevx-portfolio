const TECH_CATEGORIES = [
  {
    index: "01",
    category: "Frontend Development",
    focus: "Fast, accessible web interfaces and interactive browser workspaces.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Monaco Editor"],
    appliedIn: "VibeCodingCodex, EduThoram OS, Thoram Group",
  },
  {
    index: "02",
    category: "Mobile Application Development",
    focus: "Offline-capable cross-platform apps built for iOS and Android.",
    technologies: ["Flutter", "Dart", "React Native", "Riverpod", "GoRouter", "Drift SQLite", "Capacitor"],
    appliedIn: "HealthBase, Manna Holy Bible, ScaleWealth & Nissie",
  },
  {
    index: "03",
    category: "Backend & Databases",
    focus: "Multi-tenant APIs, row-level data isolation, and payment ledgers.",
    technologies: ["Node.js", "NestJS", "Express", "Python / FastAPI", "PostgreSQL", "Supabase RLS", "Firestore", "Redis"],
    appliedIn: "EduThoram OS, ScaleWealth & Nissie, HealthBase, D-Wealth CRM",
  },
  {
    index: "04",
    category: "Cloud & Deployment",
    focus: "Predictable static edge hosting, containerized services, and mobile store releases.",
    technologies: ["Firebase Hosting & Functions", "Google Cloud Run", "Docker", "GitHub Actions CI/CD", "Google Play (.aab) / App Store (.ipa)"],
    appliedIn: "Oladevx, HealthBase, QYENOS, EduThoram OS",
  },
  {
    index: "05",
    category: "AI Integration & Automation",
    focus: "Structured AI workflows, automated intake, and verifiable browser testing.",
    technologies: ["Claude, Gemini & OpenAI APIs", "MCP Servers", "pgvector RAG", "WhatsApp Business API", "Playwright"],
    appliedIn: "D-Wealth CRM, Vyza, Automated Client Intake",
  },
  {
    index: "06",
    category: "Product Development",
    focus: "End-to-end delivery from problem framing through billing and IP handover.",
    technologies: ["System Architecture", "Paystack & Stripe Billing", "Double-Entry Ledgers", "Role-Based Access Control", "Vitest / Jest QA"],
    appliedIn: "All Oladevx Ecosystem Platforms",
  },
];

export default function TechExpertise() {
  return (
    <section
      id="expertise"
      className="bg-paper py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--line)] pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-text font-semibold">
              Technology &amp; Expertise
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
              Verified Stack Across Web, Mobile &amp; Automation.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-ink-muted leading-relaxed">
            Every technology listed here is actively used across the live products and
            client platforms in this portfolio.
          </p>
        </div>

        {/* Clean editorial specification matrix (replaces wall of logo cards) */}
        <div className="divide-y divide-black/15 border-y border-black/15">
          {TECH_CATEGORIES.map((row) => (
            <div
              key={row.index}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-mono text-xs font-semibold text-crimson-text">
                  {row.index}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  {row.category}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">{row.focus}</p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap gap-2 content-start">
                {row.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-black/15 bg-stone px-3 py-1.5 font-mono text-xs font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="lg:col-span-3 lg:text-right space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Applied In
                </div>
                <div className="text-xs sm:text-sm font-medium text-ink leading-relaxed">
                  {row.appliedIn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
