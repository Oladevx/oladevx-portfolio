import { useMemo, useState } from "react";
import { APPS, STATS, type AppId } from "../data";
import { useClock } from "../hooks";
import { APP_VIEWS, OSContext } from "./apps";
import { AppTile, BatteryIcon, WifiIcon } from "./icons";
import { Wallpaper } from "./Desktop";

const DOCK_APPS: AppId[] = ["terminal", "ecosystem", "stack", "contact"];

export function MobileShell() {
  const [appId, setAppId] = useState<AppId | null>(null);
  const clock = useClock("Africa/Lagos");

  const openApp = (id: AppId) => setAppId(id);
  const closeApp = () => setAppId(null);

  const greeting = useMemo(() => {
    const h = Number(
      new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "numeric", hour12: false }).format(
        new Date(),
      ),
    );
    if (h < 5) return "Working late";
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  const date = new Date().toLocaleDateString("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    day: "2-digit",
    month: "short",
  });

  const ActiveView = appId ? APP_VIEWS[appId] : null;
  const activeDef = appId ? APPS.find((a) => a.id === appId)! : null;

  return (
    <OSContext.Provider value={{ openApp, closeApp }}>
      <div className="absolute inset-0 flex flex-col">
        {/* status bar */}
        <div className="z-50 flex h-9 shrink-0 items-center justify-between bg-ink px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-paper">
          <span>
            OLX·OS <span className="text-flame">2.6</span>
          </span>
          <span className="flex items-center gap-2.5">
            <WifiIcon className="h-3.5 w-3.5 opacity-75" />
            <BatteryIcon className="h-3.5 w-3.5 opacity-75" />
            <span>{clock}</span>
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <Wallpaper />

          {appId === null ? (
            /* ---------- home screen ---------- */
            <div className="app-in absolute inset-0 overflow-y-auto px-5 pb-24 pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink/50">{date}</p>
              <h1 className="mt-1 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight">
                {greeting}
                <span className="text-flame">.</span>
              </h1>
              <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-ink/60">
                Tap an app to explore the Oladevx ecosystem — products, process and stack.
              </p>

              {/* widget */}
              <div className="mt-5 border border-ink/30 bg-paper/90 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-4xl font-extrabold tracking-tight">{clock}</p>
                  <div className="text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/50">
                      WAT — Lagos, NG
                    </p>
                    <p className="mt-1 flex items-center justify-end gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
                      <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-moss text-moss" />
                      All systems nominal
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-dashed border-ink/25 pt-3">
                  {STATS.slice(0, 3).map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-xl font-extrabold">
                        {String(s.value).padStart(2, "0")}
                        <span className="text-flame">{s.suffix}</span>
                      </p>
                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* app grid */}
              <div className="mt-6 grid grid-cols-4 gap-x-2 gap-y-5">
                {APPS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => openApp(a.id)}
                    className="flex flex-col items-center gap-1.5 transition-transform duration-200 active:scale-90"
                    aria-label={`Open ${a.name}`}
                  >
                    <AppTile id={a.id} className="h-14 w-14 shadow-[3px_3px_0_0_rgba(23,26,18,0.22)]" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink/75">
                      {a.name}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-8 text-center font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink/40">
                Oladevx OS — ideas to impact. Powered by tech.
              </p>
            </div>
          ) : (
            /* ---------- app view ---------- */
            <div key={appId} className="app-in absolute inset-0 flex flex-col">
              <div className="flex h-12 shrink-0 items-center gap-3 bg-ink px-3 text-paper">
                <button
                  type="button"
                  onClick={closeApp}
                  className="grid h-8 w-8 shrink-0 place-items-center border border-paper/30 transition-colors active:bg-paper/15"
                  aria-label="Back to home screen"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
                  </svg>
                </button>
                <AppTile id={appId} className="h-7 w-7" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold uppercase leading-tight tracking-tight">
                    {activeDef?.name}
                  </p>
                  <p className="truncate font-mono text-[8.5px] uppercase tracking-[0.16em] text-paper/50">
                    {activeDef?.file}
                  </p>
                </div>
                <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/40">
                  olx·os
                </span>
              </div>
              <div className="@container min-h-0 flex-1 overflow-y-auto bg-paper pb-20">
                {ActiveView && <ActiveView />}
              </div>
            </div>
          )}

          {/* dock */}
          <div className="absolute inset-x-0 bottom-0 z-40 grid h-[4.2rem] grid-cols-4 border-t border-paper/15 bg-ink/95 backdrop-blur-sm">
            {DOCK_APPS.map((id) => {
              const def = APPS.find((a) => a.id === id)!;
              const isActive = appId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openApp(id)}
                  className="flex flex-col items-center justify-center gap-1 transition-transform duration-200 active:scale-90"
                  aria-label={`Open ${def.name}`}
                >
                  <AppTile id={id} className="h-9 w-9" />
                  <span
                    className={`font-mono text-[8px] uppercase tracking-[0.1em] ${
                      isActive ? "text-flame" : "text-paper/60"
                    }`}
                  >
                    {def.name}
                  </span>
                  <span className={`h-1 w-1 rounded-full ${isActive ? "bg-flame" : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </OSContext.Provider>
  );
}
