import { useEffect, useRef, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

export function useInView<T extends HTMLElement>(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const { threshold = 0.18, rootMargin = "0px 0px -6% 0px", once = true } = options ?? {};
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);
  return { ref, inView };
}

const GLYPHS = "▓▒░#</>*+=~$";

export function useScramble(text: string, delay = 0, active = true): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(() => (reduced ? text : "\u00A0"));
  useEffect(() => {
    if (reduced || !active) {
      setOut(text);
      return;
    }
    let raf = 0;
    let frame = 0;
    const totalFrames = Math.max(26, text.length * 3);
    const timeout = window.setTimeout(() => {
      const tick = () => {
        frame += 1;
        const solved = Math.floor((frame / totalFrames) * text.length);
        let s = text.slice(0, solved);
        for (let i = solved; i < text.length; i += 1) {
          s += text[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOut(s);
        if (solved < text.length) {
          raf = requestAnimationFrame(tick);
        } else {
          setOut(text);
        }
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [text, delay, active, reduced]);
  return out;
}

export interface TypeLine {
  prompt?: boolean;
  text: string;
  tag?: { label: string; tone: "moss" | "amber" | "cobalt" };
  caret?: boolean;
}

export function useTypewriter(lines: TypeLine[], startDelay = 700, cps = 34) {
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState<{ doneCount: number; current: string }>({
    doneCount: 0,
    current: "",
  });
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    if (reduced) {
      setState({ doneCount: lines.length, current: "" });
      setFinished(true);
      return;
    }
    let li = 0;
    let ci = 0;
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        const line = lines[li];
        if (!line) {
          window.clearInterval(interval);
          setFinished(true);
          return;
        }
        ci += 1;
        if (ci >= line.text.length) {
          li += 1;
          ci = 0;
          setState({ doneCount: li, current: "" });
          if (li >= lines.length) {
            window.clearInterval(interval);
            setFinished(true);
          }
        } else {
          setState({ doneCount: li, current: line.text.slice(0, ci) });
        }
      }, 1000 / cps);
    }, startDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines, reduced]);
  return { doneCount: state.doneCount, current: state.current, finished };
}

export function useCountUp(target: number, active: boolean, duration = 1500): number {
  const reduced = usePrefersReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration, reduced]);
  return val;
}

export function useClock(timeZone = "Africa/Lagos"): string {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return time;
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}
