"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollThemeZoneProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wraps a homepage region (Collaboration + Accreditation + Global Reach) that
 * should flip from the light #F5EEE6 background to the deep burgundy dark
 * surface as the visitor scrolls through it, and flip back on the way out —
 * reproducing O&3's own mechanism (confirmed by reading its live stylesheet:
 * a single `body.bg--dark` class toggle, with the color change handled by a
 * plain CSS transition, not a per-frame scroll-interpolated animation).
 *
 * Only a class is toggled here; every color inside is driven by the
 * `--zone-*` CSS custom properties defined on `.theme-zone` / `.theme-zone--dark`
 * in globals.css, so children stay ordinary server-rendered markup.
 */
export function ScrollThemeZone({ children, className = "" }: ScrollThemeZoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setDark(entry.isIntersecting),
      {
        // A small inset band so the flip happens once a meaningful part of
        // the zone is actually on screen, not at the very first/last pixel.
        rootMargin: "-15% 0px -15% 0px",
        threshold: 0,
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`theme-zone ${dark ? "theme-zone--dark" : ""} ${className}`}>
      {children}
    </div>
  );
}
