import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type FormEvent,
} from "react";
import {
  APPS,
  DISCIPLINES,
  PLATFORMS,
  PROCESS_STEPS,
  PRODUCTS,
  STACK_AREAS,
  TONE_HEX,
  type AppId,
  type Tone,
} from "../data";
import { usePrefersReducedMotion } from "../hooks";
import { AppTile } from "./icons";

/* ---------------- OS context ---------------- */

export const OSContext = createContext<{
  openApp: (id: AppId) => void;
  closeApp: (id?: AppId) => void;
}>({ openApp: () => {}, closeApp: () => {} });

export const useOS = () => useContext(OSContext);

/* ---------------- shared bits ---------------- */

function StatusLED({ label, tone }: { label: string; tone: Tone }) {
  const hex = TONE_HEX[tone];
  return (
    <span
      className="inline-flex shrink-0 items-center gap-2 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em]"
      style={{ borderColor: `${hex}77`, color: hex }}
    >
      <span
        className="pulse-dot inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: hex, color: hex }}
      />
      {label}
    </span>
  );
}

function AppIntro({ sys, title, sub }: { sys: string; title: string; sub: string }) {
  return (
    <div className="mb-6 border-b border-ink/15 pb-5">
      <p className="mb-2 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-ink/50">
        <span className="inline-block h-2 w-2 bg-flame" aria-hidden="true" />
        {sys}
      </p>
      <h2 className="font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight @xl:text-4xl">
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/60">{sub}</p>
    </div>
  );
}

/* ---------------- ReadMe ---------------- */

function ReadMeApp() {
  const { openApp } = useOS();
  const quick: AppId[] = ["ecosystem", "process", "stack", "contact"];
  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="OLX-OS / WELCOME"
        title="Welcome to Oladevx OS."
        sub="The operating system behind Olamide Emmanuel Stephen — software developer, product builder and automation consultant."
      />
      <p className="max-w-2xl leading-relaxed text-ink/80">
        Everything here runs as an app. The products I've shipped live in{" "}
        <strong className="font-semibold">Ecosystem Explorer</strong>, the way I work compiles in{" "}
        <strong className="font-semibold">Task Manager</strong>, and the tools I trust are listed
        under <strong className="font-semibold">System Specs</strong>. Open a window, take a look
        around — and when you're ready, send a brief through{" "}
        <strong className="font-semibold">Mail</strong>.
      </p>

      <p className="mb-3 mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-ink/50">
        Quick launch
      </p>
      <div className="grid gap-3 @2xl:grid-cols-2">
        {quick.map((id) => {
          const app = APPS.find((a) => a.id === id)!;
          return (
            <button
              key={id}
              type="button"
              onClick={() => openApp(id)}
              className="group flex items-center gap-4 border border-ink/30 bg-paper p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-[6px_6px_0_0_rgba(23,26,18,0.2)]"
            >
              <AppTile id={id} className="h-11 w-11" />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-base font-bold uppercase tracking-tight">
                    {app.name}
                  </span>
                  <span className="font-mono text-[9px] text-flame opacity-0 transition-opacity group-hover:opacity-100">
                    OPEN →
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-ink/55">{app.desc}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-dashed border-ink/25 pt-5">
        {["Build", "Automate", "Scale"].map((t, i) => (
          <span key={t} className="flex items-center gap-2">
            <span className="chip text-ink/70">{t}</span>
            {i < 2 && <span className="text-flame">✳</span>}
          </span>
        ))}
        <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40 @xl:inline">
          Drag windows · double-click icons · try the Terminal
        </span>
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */

const ABOUT_IMG =
  "https://images.pexels.com/photos/25437427/pexels-photo-25437427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";

function AboutApp() {
  const { openApp } = useOS();
  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="SYS / IDENTITY"
        title="Olamide Emmanuel Stephen"
        sub="Founder, Oladevx — independent software developer & technology consultant."
      />
      <div className="grid gap-8 @4xl:grid-cols-[250px_1fr]">
        <div>
          <div className="relative mr-3 mt-3">
            <div className="absolute inset-0 -translate-x-3 translate-y-3 border-2 border-flame" aria-hidden="true" />
            <img
              src={ABOUT_IMG}
              alt="The Oladevx workspace — monitor and laptop running code"
              loading="lazy"
              className="relative aspect-[3/4] w-full border border-ink object-cover grayscale"
            />
          </div>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-ink/45">
            Fig.01 — The workspace
          </p>
          <div className="mt-4 space-y-3 border-t border-ink/15 pt-4">
            {[
              ["Location", "Lagos, NG · Worldwide"],
              ["Focus", "Products · Automation"],
              ["Model", "Independent studio"],
              ["Handover", "100% ownership"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">{k}</p>
                <p className="text-[13px] font-medium text-ink">{v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 leading-relaxed text-ink/80">
          <p>
            I'm an independent software developer, product builder, and technology consultant
            focused on turning practical ideas into dependable digital products.
          </p>
          <p>
            Across education, real estate, personal health, faith, and small-business operations,
            the same pattern repeats: teams get slowed down by manual processes and disconnected
            tools. My work focuses on removing that friction — giving founders and businesses clear
            systems that help them operate faster, serve customers cleanly, and grow with
            confidence.
          </p>
          <p>
            Whether I'm advising a founder on product direction or shipping a full platform from
            scratch, the goal stays simple: build software people can actually rely on, with
            complete clarity and ownership.
          </p>
          <div className="flex flex-wrap gap-3 border-t border-dashed border-ink/25 pt-5">
            <a href="mailto:hello@oladevx.com" className="btn-solid">
              hello@oladevx.com
            </a>
            <button type="button" onClick={() => openApp("ecosystem")} className="btn-ghost">
              See the work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Ecosystem explorer ---------------- */

function EcosystemApp() {
  const [open, setOpen] = useState(0);
  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="C:\ECOSYSTEM\"
        title="My Digital Ecosystem"
        sub="From real estate and education to faith, health and community — products designed to solve practical problems and create meaningful impact."
      />

      <div className="space-y-4">
        {PRODUCTS.map((p, i) => {
          const isOpen = open === i;
          return (
            <div
              key={p.name}
              className="border border-ink/30 bg-paper transition-shadow duration-300 hover:shadow-[8px_8px_0_0_rgba(23,26,18,0.15)]"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="w-full text-left"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink/10 px-4 py-3">
                  <span className="font-mono text-[10px] text-flame">{p.index}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                    {p.sector}
                  </span>
                  <span className="ml-auto">
                    <StatusLED label={p.status.label} tone={p.status.tone} />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-4">
                  <h3 className="font-display text-xl font-extrabold uppercase leading-none tracking-tight @xl:text-3xl">
                    {p.name}
                  </h3>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center border border-ink/30 transition-transform duration-500 ${
                      isOpen ? "rotate-45 border-flame bg-flame text-paper" : ""
                    }`}
                  >
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                    </svg>
                  </span>
                </div>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-dashed border-ink/20 px-4 pb-5 pt-4">
                    <p className="text-sm leading-relaxed text-ink/75">{p.tagline}</p>
                    <div className="mt-4 grid gap-4 @3xl:grid-cols-2">
                      <div
                        className="border-l-2 bg-ink/5 p-4 text-[13px] leading-relaxed text-ink/80"
                        style={{ borderColor: p.accent }}
                      >
                        <p
                          className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.22em]"
                          style={{ color: p.accent }}
                        >
                          Problem addressed
                        </p>
                        {p.problem}
                      </div>
                      <ul className="space-y-2">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/85">
                            <svg viewBox="0 0 12 12" className="mt-1 h-2.5 w-2.5 shrink-0" style={{ color: p.accent }} aria-hidden="true">
                              <path d="M2 1.5L10.5 6L2 10.5V1.5Z" fill="currentColor" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span key={s} className="chip text-ink/60">{s}</span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-dashed border-ink/20 pt-4">
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="u-sweep inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink"
                        >
                          Visit {p.liveLabel}
                          <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
                            <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                          </svg>
                        </a>
                      ) : (
                        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                          Private deployment — details on request
                        </span>
                      )}
                      <span className="ml-auto flex flex-wrap gap-1.5">
                        {p.specs.map((s) => (
                          <span key={s} className="chip bg-ink/5 text-ink/55">{s}</span>
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 border-t border-ink/20 pt-6">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-ink/50">
          Additional live & client platforms — 4 verified deployments
        </p>
        <div className="grid gap-px border border-ink/25 bg-ink/25 @2xl:grid-cols-2">
          {PLATFORMS.map((pl) => (
            <div key={pl.name} className="group bg-paper p-4 transition-colors duration-300 hover:bg-ink hover:text-paper">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50 group-hover:text-paper/50">
                  {pl.category}
                </p>
                <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-moss text-moss" />
              </div>
              <p className="mt-2 font-display text-lg font-bold uppercase tracking-tight">{pl.name}</p>
              <p className="mt-1 text-xs leading-relaxed opacity-70">{pl.description}</p>
              <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] opacity-55">
                {pl.stack.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Practice ---------------- */

function PracticeApp() {
  const [open, setOpen] = useState(0);
  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="SERVICES.CFG"
        title="What I Do"
        sub="Four disciplines, one standard: reliability. Select a discipline to inspect focus and representative builds."
      />
      <div className="border-t border-ink/25">
        {DISCIPLINES.map((d, i) => {
          const isOpen = open === i;
          return (
            <div key={d.index} className="border-b border-ink/25">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-4 py-4 text-left"
              >
                <span className="font-mono text-xs text-flame">{d.index}</span>
                <span className="flex-1 font-display text-lg font-bold uppercase tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 @2xl:text-2xl">
                  {d.title}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center border transition-all duration-500 ${
                    isOpen ? "rotate-45 border-flame bg-flame text-paper" : "border-ink/30"
                  }`}
                >
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-5 pb-6 @3xl:grid-cols-2">
                    <p className="text-sm leading-relaxed text-ink/75">{d.description}</p>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {d.builds.map((b) => (
                          <span key={b} className="chip text-ink/65">{b}</span>
                        ))}
                      </div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-flame">
                        ↳ {d.products}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Task Manager (process) ---------------- */

const CPU_LOAD = [34, 22, 18, 62, 41, 12];
const MEM_LOAD = ["96M", "48M", "64M", "128M", "80M", "32M"];

function ProcessApp() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(3);
  const [expanded, setExpanded] = useState<number | null>(3);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % PROCESS_STEPS.length), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="PROCESS.EXE — DELIVERY KERNEL"
        title="Task Manager"
        sub="The six processes Oladevx runs on every engagement, from problem framing to scale."
      />

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
        <span>{PROCESS_STEPS.length} running · 0 stopped</span>
        <span className="flex items-center gap-1.5">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-moss text-moss" /> running
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink/25" /> idle
        </span>
        <span className="ml-auto hidden @xl:inline">click a row to inspect</span>
      </div>

      <div className="border border-ink/30">
        {/* column headers */}
        <div className="hidden grid-cols-[3rem_1fr_7rem_3.5rem_5.5rem] gap-3 border-b border-ink/25 bg-ink px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-paper/70 @2xl:grid">
          <span>PID</span>
          <span>Process</span>
          <span>CPU</span>
          <span>Mem</span>
          <span className="text-right">Status</span>
        </div>

        {PROCESS_STEPS.map((s, i) => {
          const isActive = active === i;
          const isExpanded = expanded === i;
          return (
            <div key={s.title} className={i > 0 ? "border-t border-ink/15" : ""}>
              <button
                type="button"
                onClick={() => {
                  setActive(i);
                  setExpanded(isExpanded ? null : i);
                }}
                className={`grid w-full grid-cols-[3rem_1fr_5.5rem] items-center gap-3 px-3 py-3 text-left transition-colors duration-300 @2xl:grid-cols-[3rem_1fr_7rem_3.5rem_5.5rem] ${
                  isActive ? "bg-ink text-paper" : "hover:bg-ink/5"
                }`}
              >
                <span className={`font-mono text-[10px] ${isActive ? "text-flame" : "text-ink/45"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-sm font-bold uppercase tracking-tight @xl:text-base">
                    {s.title}
                  </span>
                  <span className={`hidden font-mono text-[9px] @2xl:block ${isActive ? "text-paper/50" : "text-ink/40"}`}>
                    oladevx/kernel · stage-{i + 1}
                  </span>
                </span>
                <span className="hidden items-center gap-2 @2xl:flex">
                  <span className={`h-2 flex-1 overflow-hidden ${isActive ? "bg-paper/20" : "bg-ink/10"}`}>
                    <span
                      className={`block h-full transition-all duration-700 ease-out ${isActive ? "cpu-stripes bg-moss" : "bg-ink/30"}`}
                      style={{ width: `${isActive ? CPU_LOAD[i] : 4}%` }}
                    />
                  </span>
                  <span className="w-8 text-right font-mono text-[9px] opacity-70">
                    {isActive ? CPU_LOAD[i] : 1}%
                  </span>
                </span>
                <span className={`hidden font-mono text-[9px] @2xl:block ${isActive ? "text-paper/60" : "text-ink/40"}`}>
                  {MEM_LOAD[i]}
                </span>
                <span
                  className={`justify-self-end font-mono text-[9px] uppercase tracking-[0.14em] ${
                    isActive ? "text-moss" : "text-ink/35"
                  }`}
                >
                  {isActive ? "● running" : "idle"}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-dashed border-ink/20 bg-ink/5 px-4 py-4 text-[13px] leading-relaxed text-ink/75">
                    <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.2em] text-flame">
                      stdout ▸
                    </span>
                    {s.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 border-l-2 border-flame pl-4 text-[13px] italic leading-relaxed text-ink/60">
        "Great software isn't measured by lines of code — it's measured by how cleanly it solves a
        problem and holds up under real daily use."
      </p>
    </div>
  );
}

/* ---------------- System Specs (stack) ---------------- */

function StackApp() {
  const [active, setActive] = useState(0);
  const area = STACK_AREAS[active];
  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="DRIVERS.SYS — INSTALLED TECHNOLOGY"
        title="System Specs"
        sub="Every technology listed is actively used across the live products and client platforms in this portfolio."
      />

      <div className="@4xl:grid @4xl:grid-cols-[240px_1fr] @4xl:gap-8">
        {/* tabs */}
        <div className="mb-5 flex gap-1 overflow-x-auto pb-1 @4xl:mb-0 @4xl:flex-col @4xl:overflow-visible">
          {STACK_AREAS.map((a, i) => (
            <button
              key={a.index}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`flex shrink-0 items-baseline gap-2.5 border px-3 py-2.5 text-left transition-all duration-300 @4xl:w-full @4xl:border-0 @4xl:border-b @4xl:px-2 ${
                active === i
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/25 text-ink/70 hover:border-ink/60 @4xl:hover:pl-3.5"
              }`}
            >
              <span className={`font-mono text-[10px] ${active === i ? "text-flame" : "text-ink/40"}`}>
                {a.index}
              </span>
              <span className="whitespace-nowrap font-display text-[13px] font-bold uppercase tracking-tight @4xl:text-sm @4xl:whitespace-normal">
                {a.name}
              </span>
            </button>
          ))}
        </div>

        {/* detail */}
        <div key={area.index} className="app-in relative border border-ink/30 bg-paper p-5 @xl:p-7">
          <span className="pointer-events-none absolute -top-5 right-2 select-none font-display text-[5.5rem] font-extrabold leading-none text-ink/5" aria-hidden="true">
            {area.index}
          </span>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">
            Driver {area.index} / 06 — loaded
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight @xl:text-3xl">
            {area.name}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/70">{area.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {area.tags.map((t) => (
              <span key={t} className="chip text-ink/70 transition-colors hover:border-flame hover:text-flame">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-6 border-t border-dashed border-ink/25 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
            Applied in — <span className="text-flame">{area.applied}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Mail (contact) ---------------- */

function ContactApp() {
  const [form, setForm] = useState({ name: "", email: "", type: "New digital product", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [refCode, setRefCode] = useState<string | null>(null);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "Name required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Valid email required";
    if (form.message.trim().length < 10) next.message = "A little more detail (min. 10 chars)";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setRefCode(`OLX-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  };

  return (
    <div className="p-5 @xl:p-8">
      <AppIntro
        sys="MAIL — NEW MESSAGE"
        title="Send a project brief"
        sub="Have a product idea, a spreadsheet-driven operation, or a platform that needs to ship? Tell me what's slowing you down."
      />

      {refCode ? (
        <div className="app-in flex flex-col items-start border border-ink/30 bg-paper p-6 @xl:p-8">
          <span className="grid h-12 w-12 place-items-center bg-moss text-paper">
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
              <path d="M3 10.5L8 15.5L17 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight @xl:text-3xl">
            Delivered to queue<span className="text-flame">.</span>
          </h3>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">
            Ref: <span className="text-flame">{refCode}</span>
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
            Thanks, {form.name.split(" ")[0] || "friend"} — your brief is in the queue. Expect a
            reply at <strong className="font-semibold">{form.email}</strong> within 24–48 hours.
          </p>
          <button
            type="button"
            className="btn-ghost mt-6"
            onClick={() => {
              setRefCode(null);
              setForm({ name: "", email: "", type: "New digital product", message: "" });
            }}
          >
            Compose another
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="border border-ink/30">
          <div className="grid gap-x-6 gap-y-4 p-5 @2xl:grid-cols-[4.5rem_1fr] @2xl:items-start @xl:p-6">
            <span className="pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">From</span>
            <div className="grid gap-4 @3xl:grid-cols-2">
              <div>
                <input className="field" placeholder="Your name" value={form.name} onChange={set("name")} aria-label="Your name" />
                {errors.name && <p className="mt-1 font-mono text-[9px] uppercase text-flame">{errors.name}</p>}
              </div>
              <div>
                <input className="field" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} aria-label="Your email" />
                {errors.email && <p className="mt-1 font-mono text-[9px] uppercase text-flame">{errors.email}</p>}
              </div>
            </div>

            <span className="pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">To</span>
            <p className="border border-dashed border-ink/30 bg-ink/5 px-3 py-2 font-mono text-[12px] text-ink/70">
              Olamide Emmanuel Stephen &lt;hello@oladevx.com&gt;
            </p>

            <span className="pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Subject</span>
            <select className="field" value={form.type} onChange={set("type")} aria-label="Project type">
              {[
                "New digital product",
                "Web platform / website",
                "Mobile application",
                "Business automation",
                "Technology advisory",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>

            <span className="pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Body</span>
            <div>
              <textarea
                className="field resize-none"
                rows={6}
                placeholder="The problem, who it affects, and where things stand today…"
                value={form.message}
                onChange={set("message")}
                aria-label="Message"
              />
              {errors.message && <p className="mt-1 font-mono text-[9px] uppercase text-flame">{errors.message}</p>}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 px-5 py-4 @xl:px-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
              Replies within 24–48h · full ownership handover
            </p>
            <button type="submit" className="btn-solid">
              Send brief
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M2 8h11M9 3.5L13.5 8L9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              </svg>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ---------------- Terminal ---------------- */

type TermLine = { kind: "in" | "out" | "err" | "ok"; text: string };

const HELP_TEXT = [
  "help              list available commands",
  "whoami            who's behind the keyboard",
  "ls                list installed apps",
  "open <app>        launch an app — e.g. open ecosystem",
  "status            ecosystem status report",
  "date              current time in Lagos (WAT)",
  "echo <text>       print text back",
  "clear             clear the screen",
  "exit              close the terminal",
];

const STATUS_TEXT = [
  "VibeCodingCodex ........ LIVE",
  "EduThoram OS ........... LIVE",
  "ScaleWealth & Nissie ... PRODUCTION",
  "Manna Holy Bible ....... RELEASE READY",
  "HealthBase ............. RELEASE READY",
  "LUXE LAGOS ............. LIVE",
  "10 platforms tracked · ownership 100% · uptime nominal",
];

function TerminalApp() {
  const { openApp, closeApp } = useOS();
  const [lines, setLines] = useState<TermLine[]>([
    { kind: "out", text: "OladevxOS [Version 2.6.2026] — ideas to impact" },
    { kind: "out", text: "(c) Olamide Emmanuel Stephen. Type `help` to list commands." },
    { kind: "out", text: "" },
  ]);
  const [cmd, setCmd] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (e: FormEvent) => {
    e.preventDefault();
    const raw = cmd.trim();
    setCmd("");
    if (!raw) return;
    const out: TermLine[] = [{ kind: "in", text: raw }];
    const [name, ...rest] = raw.split(/\s+/);
    const arg = rest.join(" ");
    switch (name.toLowerCase()) {
      case "help":
        HELP_TEXT.forEach((t) => out.push({ kind: "out", text: "  " + t }));
        break;
      case "whoami":
        out.push({ kind: "out", text: "Olamide Emmanuel Stephen — software developer & product builder." });
        out.push({ kind: "out", text: "Founder, Oladevx · Lagos, Nigeria · working worldwide" });
        break;
      case "ls":
        out.push({ kind: "out", text: APPS.map((a) => a.id).join("   ") });
        break;
      case "status":
        STATUS_TEXT.forEach((t) => out.push({ kind: "ok", text: "  " + t }));
        break;
      case "date":
        out.push({
          kind: "out",
          text: new Date().toLocaleString("en-GB", { timeZone: "Africa/Lagos", hour12: false }) + " WAT (Africa/Lagos)",
        });
        break;
      case "echo":
        out.push({ kind: "out", text: arg });
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        out.push({ kind: "out", text: "closing terminal…" });
        setLines((l) => [...l, ...out]);
        window.setTimeout(() => closeApp("terminal"), 400);
        return;
      case "sudo":
        out.push({ kind: "err", text: "nice try. access granted to nothing." });
        break;
      case "open": {
        const target = APPS.find((a) => a.id === arg.toLowerCase());
        if (target) {
          out.push({ kind: "ok", text: `launching ${target.id} (${target.file})…` });
          setLines((l) => [...l, ...out]);
          window.setTimeout(() => openApp(target.id), 250);
          return;
        }
        out.push({ kind: "err", text: `open: app not found: ${arg || "<app>"} — try \`ls\`` });
        break;
      }
      case "ecosystem":
      case "practice":
      case "process":
      case "stack":
      case "contact":
      case "about":
      case "readme": {
        const id = name.toLowerCase() as AppId;
        out.push({ kind: "ok", text: `launching ${id}…` });
        setLines((l) => [...l, ...out]);
        window.setTimeout(() => openApp(id), 250);
        return;
      }
      default:
        out.push({ kind: "err", text: `command not found: ${name} — type \`help\`` });
    }
    setLines((l) => [...l, ...out]);
  };

  const color = (k: TermLine["kind"]) =>
    k === "err" ? "text-flame" : k === "ok" ? "text-moss" : k === "in" ? "text-paper" : "text-paper/75";

  return (
    <div
      className="flex h-full flex-col bg-ink-deep font-mono text-[12px] leading-relaxed"
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={scrollRef} className="flex-1 space-y-1 overflow-y-auto p-4 @xl:p-5">
        {lines.map((l, i) =>
          l.kind === "in" ? (
            <p key={i} className="text-paper">
              <span className="text-moss">olamide@oladevx</span>
              <span className="text-paper/40">:~$ </span>
              {l.text}
            </p>
          ) : (
            <p key={i} className={`whitespace-pre-wrap ${color(l.kind)}`}>
              {l.text}
            </p>
          ),
        )}
        <form onSubmit={run} className="flex items-center gap-0">
          <span className="shrink-0 text-moss">olamide@oladevx</span>
          <span className="shrink-0 text-paper/40">:~$&nbsp;</span>
          <input
            ref={inputRef}
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            className="w-full bg-transparent text-paper caret-flame outline-none"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Terminal command input"
          />
        </form>
      </div>
      <div className="flex items-center justify-between border-t border-paper/10 px-4 py-1.5 text-[9px] uppercase tracking-[0.18em] text-paper/35">
        <span>sh · oladevxwm</span>
        <span className="flex items-center gap-2">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-moss text-moss" />
          connected
        </span>
      </div>
    </div>
  );
}

/* ---------------- registry ---------------- */

export const APP_VIEWS: Record<AppId, ComponentType> = {
  readme: ReadMeApp,
  about: AboutApp,
  ecosystem: EcosystemApp,
  practice: PracticeApp,
  process: ProcessApp,
  stack: StackApp,
  contact: ContactApp,
  terminal: TerminalApp,
};
