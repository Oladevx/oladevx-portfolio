import type { AppId } from "../data";

/* Custom hand-drawn glyphs — one per app */

function Glyph({ id, className = "h-6 w-6" }: { id: AppId; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "square" as const,
    className,
    "aria-hidden": true as const,
  };
  switch (id) {
    case "readme":
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M15 3v4h4" />
          <path d="M9 12h7M9 16h5" />
        </svg>
      );
    case "about":
      return (
        <svg {...common}>
          <circle cx="12" cy="8.4" r="3.4" />
          <path d="M5.2 20c.9-4 3.6-6 6.8-6s5.9 2 6.8 6" />
        </svg>
      );
    case "ecosystem":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" />
          <rect x="13" y="4" width="7" height="7" />
          <rect x="4" y="13" width="7" height="7" />
          <rect x="13" y="13" width="7" height="7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "practice":
      return (
        <svg {...common}>
          <path d="M4 6.5h16M4 12h16M4 17.5h16" strokeWidth="1.4" />
          <circle cx="9.5" cy="6.5" r="2" fill="currentColor" stroke="none" />
          <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
          <circle cx="7.5" cy="17.5" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "process":
      return (
        <svg {...common} strokeWidth={2.4}>
          <path d="M6.5 20v-8M12 20V4.5M17.5 20v-5.5" />
        </svg>
      );
    case "stack":
      return (
        <svg {...common} strokeWidth={1.5}>
          <rect x="7" y="7" width="10" height="10" />
          <rect x="10.6" y="10.6" width="2.8" height="2.8" fill="currentColor" stroke="none" />
          <path d="M9.5 7V4M14.5 7V4M9.5 20v-3M14.5 20v-3M7 9.5H4M7 14.5H4M20 9.5h-3M20 14.5h-3" />
        </svg>
      );
    case "contact":
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" />
          <path d="M4 6.5l8 6.5 8-6.5" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...common}>
          <path d="M5 6l6 6-6 6" />
          <path d="M13.5 18h6" />
        </svg>
      );
  }
}

const TILE_TONES: Record<AppId, string> = {
  readme: "bg-paper text-ink border border-ink/40",
  about: "bg-pine text-paper",
  ecosystem: "bg-cobalt text-paper",
  practice: "bg-amber text-ink",
  process: "bg-moss text-paper",
  stack: "bg-flame text-paper",
  contact: "bg-ink text-flame",
  terminal: "bg-ink-deep text-moss border border-moss/40",
};

export function AppTile({ id, className = "h-10 w-10" }: { id: AppId; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center ${TILE_TONES[id]} ${className}`}>
      <Glyph id={id} className="h-[58%] w-[58%]" />
    </span>
  );
}

/* tray / system glyphs */

export function WifiIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M3 9.5C8 4.5 16 4.5 21 9.5M6.5 13c3-3 8-3 11 0M10 16.5c1.2-1.2 2.8-1.2 4 0" strokeLinecap="round" />
      <circle cx="12" cy="19.4" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BatteryIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="8" width="17" height="8" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4.5" y="10" width="11" height="4" fill="currentColor" />
      <path d="M21.5 11v2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PowerIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      <path d="M12 3v8" strokeLinecap="square" />
      <path d="M7 6.3a8 8 0 1 0 10 0" strokeLinecap="round" />
    </svg>
  );
}

export function RestartIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.7-6" strokeLinecap="round" />
      <path d="M20 3v5h-5" strokeLinecap="square" />
    </svg>
  );
}
