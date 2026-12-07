"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : null);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      setPos({ x: cx, y: cy });
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible || !label) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:flex items-center gap-1.5 rounded-full bg-signal px-3.5 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-obsidian shadow-xl"
      style={{
        transform: `translate3d(${pos.x + 14}px, ${pos.y + 14}px, 0)`,
      }}
    >
      {label}
    </div>
  );
}
