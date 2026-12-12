"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollCounterProps {
  value: number;
  suffix?: string;
  label: string;
  eyebrow?: string;
  durationMs?: number;
}

/**
 * A single big "We Stock Over 950+ Products"-style stat. Two layered
 * animations:
 *  1. The whole block rises up + fades in, scrubbed to scroll position via
 *     the nearest ScrollRevealStats ancestor's --reveal custom property
 *     (same mechanism as BotanicalSketch, so both move together).
 *  2. The number itself counts up from 0 once, triggered the first time
 *     --reveal crosses ~0.5 (read via IntersectionObserver as a simple
 *     one-shot trigger — counting continuously from a scrubbed value would
 *     jitter back and forth on scroll wobble, which reads badly).
 * Respects prefers-reduced-motion by skipping straight to the final value
 * and full visibility.
 */
export function ScrollCounter({ value, suffix = "", label, eyebrow, durationMs = 1400 }: ScrollCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value, durationMs]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center gap-2"
      style={{
        transform: "translateY(calc((1 - var(--reveal, 0)) * 36px))",
        opacity: "var(--reveal, 0)",
      }}
    >
      <svg width="24" height="48" viewBox="0 0 24 48" aria-hidden="true" className="overflow-visible">
        <line
          x1="12" y1="0" x2="12" y2="18"
          stroke="var(--color-border-warm)" strokeWidth="2" strokeDasharray="2 4"
          style={{ opacity: started ? 1 : 0, transition: "opacity 300ms ease" }}
        />
        <path
          d="M12 14 C 18 24, 20 30, 12 36 C 4 30, 6 24, 12 14 Z"
          fill="var(--color-crimson-light)"
          style={{
            opacity: started ? 1 : 0,
            transform: started ? "translateY(0)" : "translateY(-16px)",
            transition: "opacity 500ms ease 400ms, transform 600ms cubic-bezier(.34,1.3,.64,1) 400ms",
          }}
        />
      </svg>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-crimson)]">{eyebrow}</p>
      )}
      <p className="text-[56px] sm:text-[72px] font-bold leading-none text-[var(--color-crimson)]">
        {display}
        {suffix}
      </p>
      <p className="text-sm uppercase tracking-wider text-[var(--color-stone-muted)]">{label}</p>
    </div>
  );
}
