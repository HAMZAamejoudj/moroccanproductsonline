"use client";

import { useEffect, useRef } from "react";

interface ScrollRevealStatsProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Drives a `--reveal` CSS custom property (0 → 1) on this wrapper as it
 * scrolls through the viewport, scrubbed directly to scroll position (not a
 * fixed-duration animation) — so children can slide/fade in "little by
 * little" exactly as the user scrolls, and reverse just as smoothly on
 * scroll-up. Children read it via `calc()` in their own inline styles
 * (CSS custom properties inherit down the DOM automatically).
 *
 * Implemented with a throttled scroll listener rather than
 * IntersectionObserver because IO only reports a handful of discrete
 * threshold crossings — not smooth enough for a scrubbed slide.
 */
export function ScrollRevealStats({ children, className = "" }: ScrollRevealStatsProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.setProperty("--reveal", "1");
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Starts revealing once the section's top crosses ~90% down the
      // viewport, finishes by the time it's ~35% up — i.e. fully revealed
      // well before it reaches the middle of the screen.
      const start = vh * 0.9;
      const end = vh * 0.35;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--reveal", progress.toFixed(3));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ ["--reveal" as string]: 0 }}>
      {children}
    </div>
  );
}
