import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { APPS, BOOT_LINES, type AppDef, type AppId } from "../data";
import { useClock, usePrefersReducedMotion } from "../hooks";
import { APP_VIEWS, OSContext } from "./apps";
import { AppTile, BatteryIcon, PowerIcon, RestartIcon, WifiIcon } from "./icons";

const TASKBAR_H = 48;

/* ================= wallpaper ================= */

export function Wallpaper() {
  return (
    <div className="bg-blueprint absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(239,77,28,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(30,92,66,0.07),transparent_50%)]" />
      <span className="pointer-events-none absolute bottom-24 right-3 select-none font-display text-[4.2rem] font-extrabold leading-none tracking-tight text-ink/5 lg:bottom-16 lg:right-6 lg:text-[13rem]">
        OLX·OS
      </span>
    </div>
  );
}

/* ================= boot & power ================= */

export function Boot({ onDone }: { onDone: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(() => (reduced ? BOOT_LINES.length : 0));

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    if (n >= BOOT_LINES.length) {
      const t = window.setTimeout(onDone, 700);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 400 : 250);
    return () => window.clearTimeout(t);
  }, [n, reduced, onDone]);

  const pct = Math.round((n / BOOT_LINES.length) * 100);

  return (
    <div
      className="scanlines absolute inset-0 z-[70] flex cursor-pointer flex-col bg-ink-deep p-6 text-moss md:p-10"
      onClick={reduced ? undefined : onDone}
      role="button"
      aria-label="Skip boot sequence"
    >
      <div>
        <p className="font-display text-4xl font-extrabold tracking-tight text-paper md:text-6xl">
          OLX<span className="text-flame">OS</span>
          <span className="caret-blink text-flame">_</span>
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-moss/70 md:text-xs">
          Ideas to impact — powered by tech
        </p>
      </div>

      <div className="mt-8 flex-1 space-y-1.5 font-mono text-[11px] leading-relaxed md:mt-12 md:text-xs">
        {BOOT_LINES.slice(0, n).map((l) => (
          <p key={l} className="text-moss/90">
            <span className="text-moss/50">&gt;</span> {l}
          </p>
        ))}
        {n < BOOT_LINES.length && <span className="caret-blink inline-block h-3.5 w-2 bg-moss" />}
      </div>

      <div className="max-w-sm">
        <div className="flex justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-moss/60">
          <span>Loading oladevxwm</span>
          <span>{pct}%</span>
        </div>
        <div className="mt-1.5 h-3 border border-moss/50 p-[2px]">
          <div
            className="h-full bg-moss transition-all duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-moss/40">
          Click anywhere to skip
        </p>
      </div>
    </div>
  );
}

export function OffScreen({ onPower }: { onPower: () => void }) {
  return (
    <div className="scanlines absolute inset-0 z-[70] flex flex-col items-center justify-center gap-8 bg-ink-deep p-8 text-center">
      <button
        type="button"
        onClick={onPower}
        className="group grid h-24 w-24 place-items-center rounded-full border-2 border-paper/30 text-paper/60 transition-all duration-300 hover:border-flame hover:text-flame hover:shadow-[0_0_40px_rgba(239,77,28,0.25)]"
        aria-label="Power on"
      >
        <PowerIcon className="h-10 w-10 transition-transform duration-300 group-hover:scale-110" />
      </button>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-paper/50">
          It's now safe to close this tab.
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/30">
          — or tap the button to power back on
        </p>
      </div>
      <p className="absolute bottom-6 font-mono text-[9px] uppercase tracking-[0.26em] text-paper/25">
        Oladevx OS v2.6 · (c) Olamide Emmanuel Stephen
      </p>
    </div>
  );
}

/* ================= window frame ================= */

interface WinState {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
}

function WindowFrame({
  win,
  def,
  focused,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
}: {
  win: WinState;
  def: AppDef;
  focused: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (x: number, y: number) => void;
}) {
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const View = APP_VIEWS[win.id];

  const onTitleDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (win.maximized) return;
    drag.current = { px: e.clientX, py: e.clientY, x: win.x, y: win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onTitleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.px;
    const dy = e.clientY - drag.current.py;
    const nx = Math.min(Math.max(drag.current.x + dx, -win.w + 120), window.innerWidth - 120);
    const ny = Math.min(Math.max(drag.current.y + dy, 0), window.innerHeight - TASKBAR_H - 44);
    onMove(nx, ny);
  };
  const onTitleUp = () => {
    drag.current = null;
  };

  const style = win.maximized
    ? {
        left: 10,
        top: 10,
        width: window.innerWidth - 20,
        height: window.innerHeight - TASKBAR_H - 20,
        zIndex: win.z,
      }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };

  return (
    <section
      className="win-in absolute flex flex-col border border-ink bg-paper"
      style={{
        ...style,
        boxShadow: focused
          ? "14px 14px 0 0 rgba(15,18,10,0.3)"
          : "8px 8px 0 0 rgba(15,18,10,0.16)",
      }}
      onPointerDown={onFocus}
      aria-label={`${def.name} window`}
    >
      {/* title bar */}
      <div
        className={`flex h-9 shrink-0 touch-none select-none items-center gap-2.5 border-b border-ink px-2.5 ${
          focused ? "bg-ink text-paper" : "bg-ink/75 text-paper/70"
        } ${win.maximized ? "" : "cursor-grab active:cursor-grabbing"}`}
        onPointerDown={onTitleDown}
        onPointerMove={onTitleMove}
        onPointerUp={onTitleUp}
        onDoubleClick={onMaximize}
      >
        <AppTile id={win.id} className="h-5 w-5" />
        <span className="min-w-0 flex-1 truncate font-mono text-[10.5px] tracking-[0.08em]">
          {def.file} — {def.name}
        </span>
        <div className="flex items-center" onPointerDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={onMinimize}
            className="grid h-7 w-8 place-items-center transition-colors hover:bg-paper/15"
            aria-label="Minimize window"
          >
            <span className="h-[2px] w-3 bg-current" />
          </button>
          <button
            type="button"
            onClick={onMaximize}
            className="grid h-7 w-8 place-items-center transition-colors hover:bg-paper/15"
            aria-label={win.maximized ? "Restore window" : "Maximize window"}
          >
            <span className={`h-2.5 w-2.5 border-[1.5px] border-current ${win.maximized ? "border-double" : ""}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="grid h-7 w-8 place-items-center font-mono text-[11px] transition-colors hover:bg-flame hover:text-ink"
            aria-label="Close window"
          >
            ✕
          </button>
        </div>
      </div>

      {/* body */}
      <div className="@container relative min-h-0 flex-1 overflow-y-auto">
        <View />
      </div>
    </section>
  );
}

/* ================= desktop widgets ================= */

function Widgets() {
  const clock = useClock("Africa/Lagos");
  const date = new Date().toLocaleDateString("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="pointer-events-none absolute right-5 top-5 z-[4] hidden w-60 select-none flex-col gap-4 lg:flex">
      <div className="border border-ink/30 bg-paper/90 p-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">
          System clock — WAT
        </p>
        <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink">{clock}</p>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
          {date} · Lagos, NG
        </p>
      </div>
      <div className="border border-ink/30 bg-paper/90 p-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/45">
          Ecosystem.sys
        </p>
        <div className="mt-2.5 space-y-2">
          {[
            ["5 products", "bg-moss"],
            ["4 client platforms", "bg-amber"],
            ["6 practice areas", "bg-cobalt"],
          ].map(([label, dot]) => (
            <p key={label} className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65">
              <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
              {label}
            </p>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-ink/25 pt-2.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
            Uptime 99.9%
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-moss text-moss" />
            Nominal
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================= taskbar ================= */

function Taskbar({
  wins,
  focusedId,
  startOpen,
  onStart,
  onAppClick,
}: {
  wins: WinState[];
  focusedId: AppId | null;
  startOpen: boolean;
  onStart: () => void;
  onAppClick: (id: AppId) => void;
}) {
  const clock = useClock("Africa/Lagos");
  const date = new Date().toLocaleDateString("en-GB", {
    timeZone: "Africa/Lagos",
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });
  const ids = APPS.filter((a) => a.pinned || wins.some((w) => w.id === a.id)).map((a) => a.id);

  return (
    <div
      className="absolute inset-x-0 bottom-0 z-40 flex items-stretch border-t border-flame/50 bg-ink text-paper"
      style={{ height: TASKBAR_H }}
    >
      <button
        type="button"
        onClick={onStart}
        className={`flex items-center gap-2.5 px-3.5 transition-colors md:px-4 ${
          startOpen ? "bg-flame text-ink" : "hover:bg-paper/10"
        }`}
        aria-label="Start menu"
        aria-expanded={startOpen}
      >
        <span className={`grid h-6 w-6 place-items-center font-display text-sm font-extrabold ${startOpen ? "bg-ink text-flame" : "bg-flame text-ink"}`}>
          ✳
        </span>
        <span className="hidden font-mono text-[11px] tracking-[0.24em] md:inline">START</span>
      </button>

      <span className="my-2 w-px bg-paper/15" aria-hidden="true" />

      <div className="flex min-w-0 flex-1 items-stretch gap-1 overflow-x-auto px-1.5">
        {ids.map((id) => {
          const win = wins.find((w) => w.id === id);
          const open = Boolean(win);
          const focused = focusedId === id && open && !win?.minimized;
          const def = APPS.find((a) => a.id === id)!;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onAppClick(id)}
              className={`group flex min-w-0 items-center gap-2 border-b-2 px-2.5 transition-colors ${
                focused
                  ? "border-flame bg-paper/15"
                  : open
                    ? "border-flame/50 hover:bg-paper/10"
                    : "border-transparent opacity-55 hover:opacity-100 hover:bg-paper/10"
              }`}
              aria-label={`${open ? "Focus" : "Open"} ${def.name}`}
              title={def.name}
            >
              <AppTile id={id} className="h-6 w-6" />
              <span className="hidden max-w-[90px] truncate font-mono text-[10.5px] lg:inline">
                {def.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 px-3.5 md:gap-4 md:px-5">
        <WifiIcon className="h-4 w-4 opacity-70" />
        <BatteryIcon className="hidden h-4 w-4 opacity-70 sm:block" />
        <div className="text-right leading-tight">
          <p className="font-mono text-[11px]">{clock}</p>
          <p className="font-mono text-[9px] text-paper/50">{date} · WAT</p>
        </div>
      </div>
    </div>
  );
}

/* ================= start menu ================= */

function StartMenu({
  onOpen,
  onRestart,
  onShutdown,
}: {
  onOpen: (id: AppId) => void;
  onRestart: () => void;
  onShutdown: () => void;
}) {
  return (
    <div className="start-in absolute bottom-14 left-2 z-50 w-[19.5rem] border border-ink bg-paper text-ink shadow-[12px_12px_0_0_rgba(15,18,10,0.45)] md:w-80">
      <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-paper">
        <span className="grid h-10 w-10 shrink-0 place-items-center bg-flame font-display text-sm font-extrabold text-ink">
          OE
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold uppercase tracking-tight">
            Olamide Emmanuel Stephen
          </p>
          <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-paper/55">
            olamide@oladevx — founder
          </p>
        </div>
      </div>

      <div className="max-h-[46vh] overflow-y-auto p-1.5">
        {APPS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onOpen(a.id)}
            className="group flex w-full items-center gap-3 px-2.5 py-2 text-left transition-colors hover:bg-ink hover:text-paper"
          >
            <AppTile id={a.id} className="h-8 w-8" />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold leading-tight">{a.name}</span>
              <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] opacity-55">
                {a.file} · {a.desc}
              </span>
            </span>
            <span className="font-mono text-[10px] text-flame opacity-0 transition-opacity group-hover:opacity-100">
              →
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1 border-t border-ink/15 p-1.5">
        <button
          type="button"
          onClick={onRestart}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-paper"
        >
          <RestartIcon /> Restart
        </button>
        <button
          type="button"
          onClick={onShutdown}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] transition-colors hover:bg-flame hover:text-ink"
        >
          <PowerIcon className="h-3.5 w-3.5" /> Shut down
        </button>
        <span className="ml-auto pr-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/35">
          v2.6
        </span>
      </div>
    </div>
  );
}

/* ================= desktop shell ================= */

export function Desktop({
  onRestart,
  onShutdown,
}: {
  onRestart: () => void;
  onShutdown: () => void;
}) {
  const [wins, setWins] = useState<WinState[]>([]);
  const [startOpen, setStartOpen] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const zRef = useRef(10);

  const bump = () => {
    zRef.current = zRef.current >= 34 ? 11 : zRef.current + 1;
    return zRef.current;
  };

  const openApp = useCallback((id: AppId) => {
    setWins((prev) => {
      const z = bump();
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, z } : w));
      }
      const def = APPS.find((a) => a.id === id)!;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(def.w, vw - 90);
      const h = Math.min(def.h, vh - TASKBAR_H - 90);
      const n = prev.length;
      const x = Math.max(12, Math.min(150 + n * 46, vw - w - 24));
      const y = Math.max(10, Math.min(56 + n * 36, vh - h - TASKBAR_H - 24));
      return [...prev, { id, x, y, w, h, z, minimized: false, maximized: false }];
    });
    setStartOpen(false);
  }, []);

  const closeApp = useCallback((id?: AppId) => {
    if (id) setWins((prev) => prev.filter((w) => w.id !== id));
  }, []);

  /* boot straight into the welcome file so the desktop never opens empty */
  useEffect(() => {
    const t = window.setTimeout(() => openApp("readme"), 700);
    return () => window.clearTimeout(t);
  }, [openApp]);

  const focus = (id: AppId) => {
    const z = bump();
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, z } : w)));
  };

  const minimize = (id: AppId) =>
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));

  const toggleMax = (id: AppId) =>
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)));

  const move = (id: AppId, x: number, y: number) =>
    setWins((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));

  const onTaskbarClick = (id: AppId) => {
    const win = wins.find((w) => w.id === id);
    const top = visibleTop();
    if (!win) {
      openApp(id);
      return;
    }
    if (win.minimized || top !== id) {
      const z = bump();
      setWins((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: false, z } : w)));
    } else {
      minimize(id);
    }
  };

  const visibleTop = (): AppId | null => {
    const visible = wins.filter((w) => !w.minimized);
    if (visible.length === 0) return null;
    return visible.reduce((a, b) => (a.z > b.z ? a : b)).id;
  };

  const focusedId = visibleTop();

  return (
    <OSContext.Provider value={{ openApp, closeApp }}>
      <div className="absolute inset-0 select-none">
        <Wallpaper />
        <Widgets />

        {/* desktop icons */}
        <div className="absolute left-4 top-4 z-[5] grid grid-flow-col grid-rows-4 gap-x-1 gap-y-2">
          {APPS.map((a) => {
            const selected = selectedIcon === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedIcon(a.id)}
                onDoubleClick={() => openApp(a.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openApp(a.id);
                  }
                }}
                className="group flex w-[4.7rem] flex-col items-center gap-1.5 py-1.5"
                aria-label={`Open ${a.name}`}
                title={`${a.name} — double-click to open`}
              >
                <span
                  className={`transition-transform duration-200 group-hover:-translate-y-0.5 ${
                    selected ? "ring-2 ring-flame ring-offset-2 ring-offset-paper" : ""
                  }`}
                >
                  <AppTile id={a.id} className="h-12 w-12 shadow-[3px_3px_0_0_rgba(23,26,18,0.2)]" />
                </span>
                <span
                  className={`px-1 font-mono text-[9.5px] leading-tight ${
                    selected ? "bg-ink text-paper" : "text-ink/80"
                  }`}
                >
                  {a.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* windows */}
        {wins
          .filter((w) => !w.minimized)
          .map((win) => {
            const def = APPS.find((a) => a.id === win.id)!;
            return (
              <WindowFrame
                key={win.id}
                win={win}
                def={def}
                focused={focusedId === win.id}
                onFocus={() => focus(win.id)}
                onClose={() => closeApp(win.id)}
                onMinimize={() => minimize(win.id)}
                onMaximize={() => toggleMax(win.id)}
                onMove={(x, y) => move(win.id, x, y)}
              />
            );
          })}

        {/* start menu */}
        {startOpen && (
          <>
            <div className="fixed inset-0 z-[45]" onClick={() => setStartOpen(false)} aria-hidden="true" />
            <StartMenu
              onOpen={openApp}
              onRestart={onRestart}
              onShutdown={onShutdown}
            />
          </>
        )}

        <Taskbar
          wins={wins}
          focusedId={focusedId}
          startOpen={startOpen}
          onStart={() => setStartOpen((v) => !v)}
          onAppClick={onTaskbarClick}
        />
      </div>
    </OSContext.Provider>
  );
}
